import {
  buildCatalogPayloads,
  buildEnvelope,
  buildJsonl,
  tokenize,
} from "./github-dist.ts";
import type { CategoryDefinition, MergedRepository } from "./agentic-repos-live.ts";

function sampleRepo(overrides: Partial<MergedRepository> = {}): MergedRepository {
  return {
    full_name: "acme/alpha",
    url: "https://github.com/acme/alpha",
    description: "Fast agent runtime",
    category: ["agent-harness"],
    stars: 42,
    language: "TypeScript",
    license: "MIT",
    date_found: "2026-12-01",
    source_post_url: null,
    source_note: "",
    summary: "Runs deterministic agent loops.",
    novel: "Zero external dependencies.",
    strength: "Small footprint.",
    issue_url: null,
    issue_note: "",
    repo_creation_date: "2026-11-15",
    labels: ["repository"],
    stars_at_found: 10,
    forks: 5,
    last_push_date: "2026-12-18",
    archived: false,
    is_fork: false,
    homepage: null,
    topics: ["agents", "deno"],
    github_full_name: "acme/alpha",
    github_status: "ok",
    metadata_checked_on: "2026-12-19",
    ...overrides,
  };
}

const CATEGORIES: CategoryDefinition[] = [
  { id: "agent-harness", description: "Agent execution loops." },
  { id: "security", description: "Security tools." },
];

Deno.test("tokenize lowercases, strips punctuation and drops stop words", () => {
  const tokens = tokenize("The Fast AI-Agent Runtime, for Go!");
  const joined = tokens.join(",");
  if (joined !== "fast,ai,agent,runtime,go") {
    throw new Error(`Unexpected tokens: ${joined}`);
  }
});

Deno.test("buildJsonl emits one valid JSON object per line", () => {
  const repos = [sampleRepo(), sampleRepo({ full_name: "acme/beta", stars: 100 })];
  const lines = buildJsonl(repos).trimEnd().split("\n");
  if (lines.length !== 2) throw new Error(`Expected 2 lines, got ${lines.length}`);
  const parsed = lines.map((line) => JSON.parse(line));
  if (parsed[0].full_name !== "acme/alpha" || parsed[1].full_name !== "acme/beta") {
    throw new Error("JSONL order or content mismatch");
  }
});

Deno.test("buildEnvelope wraps entries with schema_version, source_sha256, checked_on, count", () => {
  const repos = [sampleRepo()];
  const parsed = JSON.parse(buildEnvelope(repos, "deadbeef", "2026-12-19"));
  if (parsed.schema_version !== "1.0" || parsed.source_sha256 !== "deadbeef" || parsed.count !== 1) {
    throw new Error(`Unexpected envelope metadata: ${JSON.stringify(parsed)}`);
  }
  if (!Array.isArray(parsed.entries) || parsed.entries.length !== 1) {
    throw new Error("Envelope entries missing");
  }
});

Deno.test("buildCatalogPayloads sorts by stars, places missing repos last, and builds inverted index", () => {
  const repos = [
    sampleRepo({ full_name: "acme/missing", stars: 9999, github_status: "missing", category: ["security"] }),
    sampleRepo({ full_name: "acme/low", stars: 5, summary: "Unique xylophone harness." }),
    sampleRepo({ full_name: "acme/high", stars: 500, category: ["agent-harness", "security"] }),
  ];
  const { catalog, search } = buildCatalogPayloads(repos, CATEGORIES, "abc123", "2026-12-19");

  const order = catalog.entries.map((e) => e.full_name).join(",");
  if (order !== "acme/high,acme/low,acme/missing") {
    throw new Error(`Unexpected catalog order: ${order}`);
  }

  // Missing repo is excluded from category counts.
  const secCount = catalog.categories.find((c) => c.id === "security")?.count;
  if (secCount !== 1) {
    throw new Error(`Expected security count 1 (excluding missing), got ${secCount}`);
  }

  // Prose aligns by index with catalog.entries, and inverted index finds "xylophone" at index 1.
  if (search.prose.length !== 3 || !search.prose[1].summary.includes("xylophone")) {
    throw new Error("Prose array misaligned with catalog entries");
  }
  const hits = search.index["xylophone"];
  if (!hits || hits.join(",") !== "1") {
    throw new Error(`Expected inverted index hit [1] for xylophone, got ${JSON.stringify(hits)}`);
  }
});
