import {
  type LiveEntry,
  type LiveFile,
  LIVE_FIELDS,
  livePath,
  mergeRepositories,
  normalizeLive,
  pickLicense,
  validateLive,
} from "./agentic-repos-live.ts";
import {
  buildQuery,
  buildReport,
  graphqlFetcher,
  refreshLive,
  type RepoNode,
  toLiveEntry,
  toMissingEntry,
} from "./agentic-repos-refresh.ts";
import type { Entry } from "./agentic-repos-validate.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function entry(overrides: Entry = {}): Entry {
  return {
    full_name: "owner/repo",
    url: "https://github.com/owner/repo",
    description: "Old description",
    category: ["agent-tools"],
    stars: 10,
    language: "TypeScript",
    license: "MIT",
    date_found: "2026-12-01",
    source_post_url: null,
    source_note: "",
    summary: "Summary.",
    novel: "Novel.",
    strength: "Strength.",
    issue_url: null,
    issue_note: "",
    repo_creation_date: "2026-01-01",
    labels: [],
    ...overrides,
  };
}

function liveEntry(overrides: Partial<LiveEntry> = {}): LiveEntry {
  return {
    full_name: "owner/repo",
    status: "ok",
    missing_since: null,
    description: "Current description",
    stars: 25,
    forks: 4,
    language: "Rust",
    license: "Apache-2.0",
    repo_creation_date: "2026-01-02",
    last_push_date: "2026-12-19",
    archived: false,
    is_fork: false,
    homepage: "https://example.com",
    topics: ["agent", "ai"],
    ...overrides,
  };
}

function node(overrides: Partial<RepoNode> = {}): RepoNode {
  return {
    nameWithOwner: "owner/repo",
    description: "  From GitHub  ",
    stargazerCount: 30,
    forkCount: 5,
    primaryLanguage: { name: "Python" },
    licenseInfo: { spdxId: "MIT" },
    createdAt: "2026-01-02T12:00:00Z",
    pushedAt: "2026-12-19T08:00:00Z",
    isArchived: false,
    isFork: false,
    homepageUrl: "",
    repositoryTopics: { nodes: [{ topic: { name: "z" } }, { topic: { name: "a" } }, { topic: { name: "a" } }] },
    ...overrides,
  };
}

const today = new Date("2026-12-20T12:00:00Z");

Deno.test("live validation accepts a well-formed file and catches drift", () => {
  const file: LiveFile = { checked_on: "2026-12-20", repositories: { "owner/repo": liveEntry() } };
  assert(validateLive(file, [entry()], today).errors.length === 0, "valid file");

  const orphan = validateLive(file, [], today).errors;
  assert(orphan.some((e) => /not in/.test(e)), "orphan flagged");

  const movedBad = validateLive(
    { checked_on: "2026-12-20", repositories: { "owner/repo": liveEntry({ status: "moved" }) } },
    [entry()],
    today,
  ).errors;
  assert(movedBad.some((e) => /new full_name/.test(e)), "moved needs a different name");

  const missingBad = validateLive(
    { checked_on: "2026-12-20", repositories: { "owner/repo": liveEntry({ status: "missing" }) } },
    [entry()],
    today,
  ).errors;
  assert(missingBad.some((e) => /missing_since/.test(e)), "missing needs a date");

  const unsorted = validateLive(
    { checked_on: "2026-12-20", repositories: { "owner/repo": liveEntry({ topics: ["z", "a"] }) } },
    [entry()],
    today,
  ).errors;
  assert(unsorted.some((e) => /unique and sorted/.test(e)), "topics must be sorted");
});

Deno.test("normalizeLive drops orphans and sorts names, fields and topics", () => {
  const raw = {
    checked_on: "2026-12-20",
    repositories: {
      "z/last": Object.fromEntries(Object.entries(liveEntry({ full_name: "z/last", topics: ["b", "a", "b"] })).reverse()),
      "a/first": liveEntry({ full_name: "a/first" }),
      "gone/repo": liveEntry({ full_name: "gone/repo" }),
    },
  };
  const fixed = normalizeLive(raw as unknown as LiveFile, [entry({ full_name: "a/first" }), entry({ full_name: "z/last" })]);
  assert(Object.keys(fixed.repositories).join() === "a/first,z/last", "sorted and orphan dropped");
  assert(Object.keys(fixed.repositories["z/last"]).join() === LIVE_FIELDS.join(), "canonical field order");
  assert(JSON.stringify(fixed.repositories["z/last"].topics) === '["a","b"]', "topics deduped and sorted");
});

Deno.test("pickLicense prefers a specific licence over NOASSERTION or null", () => {
  assert(pickLicense("CC0-1.0 OR LicenseRef-OWFa-1.0", "NOASSERTION") === "CC0-1.0 OR LicenseRef-OWFa-1.0", "keep curated");
  assert(pickLicense("MIT", "Apache-2.0") === "Apache-2.0", "GitHub wins when specific");
  assert(pickLicense(null, "NOASSERTION") === "NOASSERTION", "NOASSERTION beats null");
});

Deno.test("mergeRepositories applies GitHub values and handles unfetched and missing entries", () => {
  const live: LiveFile = {
    checked_on: "2026-12-20",
    repositories: {
      "owner/fetched": liveEntry({ full_name: "new/name", status: "moved", stars: 99, license: "NOASSERTION" }),
      "owner/never": toMissingEntry(undefined, "2026-12-20"),
    },
  };
  const [fetched, never, pending] = mergeRepositories([
    entry({ full_name: "owner/fetched", stars: 10, license: "CC0-1.0 OR LicenseRef-OWFa-1.0" }),
    entry({ full_name: "owner/never", stars: 7 }),
    entry({ full_name: "owner/pending", stars: 3 }),
  ], live);

  assert(fetched.stars === 99 && fetched.stars_at_found === 10, "live stars and snapshot kept");
  assert(fetched.license === "CC0-1.0 OR LicenseRef-OWFa-1.0", "specific curated licence preserved");
  assert(fetched.github_status === "moved" && fetched.github_full_name === "new/name", "move recorded");
  assert(never.stars === 7 && never.github_status === "missing" && never.forks === null, "never-found keeps curated");
  assert(pending.stars === 3 && pending.github_status === null && pending.metadata_checked_on === null, "pending untouched");
});

Deno.test("toLiveEntry and toMissingEntry handle renames, licences, empty strings and repeats", () => {
  const renamed = toLiveEntry("old/name", node({ licenseInfo: { spdxId: null } }));
  assert(renamed.status === "moved" && renamed.full_name === "owner/repo", "rename detected");
  assert(renamed.license === "NOASSERTION", "unidentified licence");
  assert(renamed.description === "From GitHub" && renamed.homepage === null, "trimmed and empty->null");
  assert(JSON.stringify(renamed.topics) === '["a","z"]', "topics sorted and deduped");
  assert(toLiveEntry("owner/repo", node({ licenseInfo: null })).license === null, "no licence");

  const first = toMissingEntry(renamed, "2026-12-20");
  assert(first.status === "missing" && first.missing_since === "2026-12-20" && first.stars === 30, "keeps last values");
  const again = toMissingEntry(first, "2026-12-27");
  assert(again.missing_since === "2026-12-20", "keeps original missing_since");
});

Deno.test("refreshLive respects --missing-only and keeps checked_on", async () => {
  const previous: LiveFile = {
    checked_on: "2026-12-13",
    repositories: { "a/old": liveEntry({ full_name: "a/old", stars: 1 }) },
  };
  const requested: string[] = [];
  const next = await refreshLive(
    [entry({ full_name: "a/old" }), entry({ full_name: "b/new" })],
    previous,
    async (names) => {
      requested.push(...names);
      return names.map((name) => node({ nameWithOwner: name }));
    },
    { today: "2026-12-20", missingOnly: true },
  );
  assert(JSON.stringify(requested) === '["b/new"]', "only fetched the new entry");
  assert(next.checked_on === "2026-12-13", "checked_on stays the last full check");
  assert(next.repositories["a/old"].stars === 1 && next.repositories["b/new"].stars === 30, "both present");
});

Deno.test("graphqlFetcher handles per-repo NOT_FOUND and rejects fatal errors", async () => {
  assert(buildQuery(2).includes("r1: repository"), "builds aliased query");
  const notFound = graphqlFetcher("tok", async () =>
    new Response(JSON.stringify({
      data: { r0: node(), r1: null },
      errors: [{ type: "NOT_FOUND", path: ["r1"], message: "nope" }],
    })), 0);
  const [found, missing] = await notFound(["owner/repo", "gone/repo"]);
  assert(found?.stargazerCount === 30 && missing === null, "per-repo error yields null");

  const fatal = graphqlFetcher("tok", async () =>
    new Response(JSON.stringify({ data: null, errors: [{ message: "bad credentials" }] })), 0);
  let threw = false;
  try {
    await fatal(["owner/repo"]);
  } catch {
    threw = true;
  }
  assert(threw, "fatal GraphQL error throws");
});

Deno.test("buildReport lists moved, missing, newly archived and star changes", () => {
  const previous: LiveFile = {
    checked_on: "2026-12-13",
    repositories: { "owner/a": liveEntry({ full_name: "owner/a", stars: 100 }) },
  };
  const next: LiveFile = {
    checked_on: "2026-12-20",
    repositories: {
      "owner/a": liveEntry({ full_name: "owner/a", stars: 150, archived: true }),
      "old/b": liveEntry({ full_name: "new/b", status: "moved" }),
      "gone/c": toMissingEntry(undefined, "2026-12-20"),
    },
  };
  const report = buildReport(previous, next, "2026-12-20");
  assert(report.includes("old/b") && report.includes("new/b"), "lists moved");
  assert(report.includes("gone/c") && report.includes("2026-12-20"), "lists missing");
  assert(report.includes("### Newly archived") && report.includes("owner/a"), "lists newly archived");
  assert(report.includes("+50"), "lists star delta");
});

Deno.test("repository data: GitHub metadata file is valid", () => {
  const entries = JSON.parse(Deno.readTextFileSync("sources/github/agentic-repos-index.json")) as Entry[];
  const live = JSON.parse(Deno.readTextFileSync(livePath)) as LiveFile;
  const errors = validateLive(live, entries).errors;
  assert(errors.length === 0, errors.slice(0, 20).join("\n"));
});
