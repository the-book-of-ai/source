// Refresh sources/github/agentic-repos-github.json from the GitHub GraphQL API.
//
//   GITHUB_TOKEN=$(gh auth token) deno run --allow-read --allow-write \
//     --allow-net=api.github.com --allow-env=GITHUB_TOKEN,GH_TOKEN \
//     scripts/agentic-repos-refresh.ts [--missing-only] [--report report.md]
//
// --missing-only fetches only index entries that have no GitHub metadata yet.
// --report writes a Markdown summary (moved, missing, archived, stale, star changes).
// Runs weekly in .github/workflows/refresh-agentic-repos.yml. Any failed request aborts
// the run before anything is written, so a partial refresh never lands.

import { type Entry, indexPath } from "./agentic-repos-validate.ts";
import {
  formatLive,
  type LiveEntry,
  type LiveFile,
  livePath,
  normalizeLive,
  readLive,
} from "./agentic-repos-live.ts";

export type RepoNode = {
  nameWithOwner: string;
  description: string | null;
  stargazerCount: number;
  forkCount: number;
  primaryLanguage: { name: string } | null;
  licenseInfo: { spdxId: string | null } | null;
  createdAt: string;
  pushedAt: string | null;
  isArchived: boolean;
  isFork: boolean;
  homepageUrl: string | null;
  repositoryTopics: { nodes: { topic: { name: string } }[] };
};

/** One node per name, or null when GitHub can't return that repository. Throws on other failures. */
export type FetchBatch = (names: string[]) => Promise<(RepoNode | null)[]>;

export const STALE_DAYS = 180;
const BATCH_SIZE = 50;
const REPO_FIELDS = "nameWithOwner description stargazerCount forkCount primaryLanguage { name } " +
  "licenseInfo { spdxId } createdAt pushedAt isArchived isFork homepageUrl " +
  "repositoryTopics(first: 20) { nodes { topic { name } } }";

export function buildQuery(count: number): string {
  const variables: string[] = [];
  const fields: string[] = [];
  for (let i = 0; i < count; i++) {
    variables.push(`$o${i}: String!, $n${i}: String!`);
    fields.push(`r${i}: repository(owner: $o${i}, name: $n${i}) { ${REPO_FIELDS} }`);
  }
  return `query(${variables.join(", ")}) { ${fields.join(" ")} }`;
}

type GraphQLError = { type?: string; path?: unknown[]; message?: string };

export function graphqlFetcher(
  token: string,
  fetchFn: typeof fetch = fetch,
  retryDelayMs = 2000,
): FetchBatch {
  return async (names) => {
    const variables: Record<string, string> = {};
    names.forEach((name, i) => {
      const [owner, repo] = name.split("/");
      variables[`o${i}`] = owner;
      variables[`n${i}`] = repo;
    });
    for (let attempt = 1;; attempt++) {
      try {
        const response = await fetchFn("https://api.github.com/graphql", {
          method: "POST",
          headers: {
            Authorization: `bearer ${token}`,
            "Content-Type": "application/json",
            "User-Agent": "the-book-of-ai-agentic-repos-refresh",
          },
          body: JSON.stringify({ query: buildQuery(names.length), variables }),
        });
        if (!response.ok) {
          throw new Error(`GitHub GraphQL HTTP ${response.status}: ${(await response.text()).slice(0, 300)}`);
        }
        const body = await response.json() as { data?: Record<string, RepoNode | null>; errors?: GraphQLError[] };
        const errors = body.errors ?? [];
        // Errors scoped to one alias (NOT_FOUND, FORBIDDEN for a disabled repository, ...) mean
        // "this repository is unavailable". Anything else fails the whole batch.
        const unavailable = new Set(
          errors.filter((error) => error.path?.length === 1).map((error) => String(error.path![0])),
        );
        const fatal = errors.filter((error) => error.path?.length !== 1);
        if (fatal.length || !body.data) {
          throw new Error(`GitHub GraphQL error: ${JSON.stringify(fatal.length ? fatal : body).slice(0, 300)}`);
        }
        return names.map((name, i) => {
          const node = body.data![`r${i}`];
          if (node) return node;
          if (unavailable.has(`r${i}`)) return null;
          throw new Error(`GitHub returned no data and no error for ${name}`);
        });
      } catch (error) {
        if (attempt >= 4) throw error;
        await new Promise((resolve) => setTimeout(resolve, retryDelayMs * 2 ** (attempt - 1)));
      }
    }
  };
}

function text(value: string | null | undefined): string | null {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}

export function toLiveEntry(key: string, node: RepoNode): LiveEntry {
  return {
    full_name: node.nameWithOwner,
    status: node.nameWithOwner.toLowerCase() === key.toLowerCase() ? "ok" : "moved",
    missing_since: null,
    description: text(node.description),
    stars: node.stargazerCount,
    forks: node.forkCount,
    language: node.primaryLanguage?.name ?? null,
    license: node.licenseInfo === null ? null : node.licenseInfo.spdxId ?? "NOASSERTION",
    repo_creation_date: node.createdAt.slice(0, 10),
    last_push_date: node.pushedAt ? node.pushedAt.slice(0, 10) : null,
    archived: node.isArchived,
    is_fork: node.isFork,
    homepage: text(node.homepageUrl),
    topics: [...new Set(node.repositoryTopics.nodes.map((item) => item.topic.name))].sort(),
  };
}

/** Keep the last values GitHub returned, mark the repository missing, and keep the first date it went missing. */
export function toMissingEntry(previous: LiveEntry | undefined, today: string): LiveEntry {
  const since = previous?.status === "missing" && previous.missing_since ? previous.missing_since : today;
  if (previous && previous.full_name !== null) {
    return { ...previous, status: "missing", missing_since: since };
  }
  return {
    full_name: null,
    status: "missing",
    missing_since: since,
    description: null,
    stars: null,
    forks: null,
    language: null,
    license: null,
    repo_creation_date: null,
    last_push_date: null,
    archived: null,
    is_fork: null,
    homepage: null,
    topics: [],
  };
}

export async function refreshLive(
  entries: Entry[],
  previous: LiveFile | null,
  fetchBatch: FetchBatch,
  options: { today: string; missingOnly?: boolean; batchSize?: number },
): Promise<LiveFile> {
  const { today, missingOnly = false, batchSize = BATCH_SIZE } = options;
  const names = entries.map((entry) => entry.full_name as string);
  const targets = missingOnly ? names.filter((name) => !previous?.repositories[name]) : names;
  const repositories: Record<string, LiveEntry> = { ...(previous?.repositories ?? {}) };
  for (let start = 0; start < targets.length; start += batchSize) {
    const batch = targets.slice(start, start + batchSize);
    const nodes = await fetchBatch(batch);
    if (nodes.length !== batch.length) throw new Error("Fetcher returned the wrong number of results");
    batch.forEach((name, i) => {
      const node = nodes[i];
      repositories[name] = node ? toLiveEntry(name, node) : toMissingEntry(previous?.repositories[name], today);
    });
  }
  // A --missing-only run doesn't re-check everything, so it keeps the last full check date.
  const checkedOn = missingOnly && previous ? previous.checked_on : today;
  return normalizeLive({ checked_on: checkedOn, repositories }, entries);
}

function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);
}

function link(name: string): string {
  return `[${name}](https://github.com/${name})`;
}

/** Markdown summary for the refresh pull request and the Actions job summary. */
export function buildReport(previous: LiveFile | null, next: LiveFile, today: string): string {
  const entries = Object.entries(next.repositories);
  const fetched = entries.filter(([, value]) => value.full_name !== null);
  const moved = entries.filter(([, value]) => value.status === "moved");
  const missing = entries.filter(([, value]) => value.status === "missing");
  const archived = fetched.filter(([, value]) => value.archived);
  const newlyArchived = archived.filter(([key]) => previous?.repositories[key]?.archived !== true);
  const stale = fetched.filter(([, value]) =>
    value.status !== "missing" && value.last_push_date !== null &&
    daysBetween(value.last_push_date, today) >= STALE_DAYS
  );
  const changes = fetched
    .map(([key, value]) => ({ key, before: previous?.repositories[key]?.stars, after: value.stars as number }))
    .filter((change): change is { key: string; before: number; after: number } =>
      typeof change.before === "number" && change.before !== change.after
    )
    .sort((a, b) => Math.abs(b.after - b.before) - Math.abs(a.after - a.before) || a.key.localeCompare(b.key))
    .slice(0, 10);

  const lines = [
    `## GitHub metadata refresh, ${next.checked_on}`,
    "",
    `Updates \`${livePath}\`. Curated entries in \`${indexPath}\` are unchanged apart from \`--fix\` normalization.`,
    "",
    "| Status | Repositories |",
    "| --- | --- |",
    `| Checked | ${entries.length} |`,
    `| OK | ${entries.filter(([, value]) => value.status === "ok").length} |`,
    `| Moved | ${moved.length} |`,
    `| Missing | ${missing.length} |`,
    `| Archived | ${archived.length} (${newlyArchived.length} new) |`,
    `| No push in ${STALE_DAYS}+ days | ${stale.length} |`,
    "",
  ];
  if (moved.length) {
    lines.push("### Moved", "", "Update `full_name` and `url` in the index:", "");
    for (const [key, value] of moved) lines.push(`- \`${key}\` → ${link(value.full_name as string)}`);
    lines.push("");
  }
  if (missing.length) {
    lines.push("### Missing", "", "Deleted, made private or disabled. Consider removing them from the index:", "");
    for (const [key, value] of missing) lines.push(`- \`${key}\`, missing since ${value.missing_since}`);
    lines.push("");
  }
  if (newlyArchived.length) {
    lines.push("### Newly archived", "");
    for (const [key] of newlyArchived) lines.push(`- ${link(key)}`);
    lines.push("");
  }
  if (changes.length) {
    lines.push("### Largest star changes", "", "| Repository | Before | After | Change |", "| --- | ---: | ---: | ---: |");
    for (const { key, before, after } of changes) {
      const delta = after - before;
      lines.push(
        `| ${link(key)} | ${before.toLocaleString("en-US")} | ${after.toLocaleString("en-US")} | ` +
          `${delta > 0 ? "+" : ""}${delta.toLocaleString("en-US")} |`,
      );
    }
    lines.push("");
  }
  return lines.join("\n");
}

if (import.meta.main) {
  const args = [...Deno.args];
  const missingOnly = args.includes("--missing-only");
  const reportIndex = args.indexOf("--report");
  const reportPath = reportIndex >= 0 ? args[reportIndex + 1] : undefined;
  if (reportIndex >= 0 && !reportPath) throw new Error("--report needs a file path");

  const token = Deno.env.get("GITHUB_TOKEN") || Deno.env.get("GH_TOKEN");
  if (!token) {
    console.error("Set GITHUB_TOKEN, e.g. GITHUB_TOKEN=$(gh auth token) deno run ...");
    Deno.exit(1);
  }

  const entries = JSON.parse(Deno.readTextFileSync(indexPath)) as Entry[];
  const { live: previous, text: previousText } = readLive();
  const today = new Date().toISOString().slice(0, 10);
  const next = await refreshLive(entries, previous, graphqlFetcher(token), { today, missingOnly });

  const formatted = formatLive(next);
  if (formatted !== previousText) Deno.writeTextFileSync(livePath, formatted);
  const report = buildReport(previous, next, today);
  if (reportPath) Deno.writeTextFileSync(reportPath, report);
  console.log(report);
}
