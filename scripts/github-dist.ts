// Generates distribution and catalog artifacts from the merged agentic repos index.
//
// Outputs under sources/github/dist/:
//   - agentic-repos.jsonl         One merged repository JSON object per line.
//   - agentic-repos-dist.json     Versioned envelope {schema_version, source_sha256, checked_on, count, entries}.
//   - github-catalog.json         Compact catalog metadata for the searchable catalog page.
//   - github-catalog-search.json  Lazily-loaded prose fields + tokenized inverted index for full-text search.
//
// Usage:
//   deno run --allow-read --allow-write scripts/github-dist.ts
//   deno run --allow-read scripts/github-dist.ts --check

import {
  type CategoryDefinition,
  compareNames,
  loadCatalogData,
  type MergedRepository,
} from "./agentic-repos-live.ts";

export const DIST_DIR = "sources/github/dist";
export const SCHEMA_VERSION = "1.0";

export type CatalogEntry = {
  full_name: string;
  url: string;
  description: string | null;
  category: string[];
  stars: number;
  language: string | null;
  license: string | null;
  last_push_date: string | null;
  repo_creation_date: string | null;
  date_found: string;
  archived: boolean | null;
  github_status: string | null;
  issue_url: string | null;
  topics: string[];
  forks: number | null;
};

export type CatalogProseEntry = {
  summary: string;
  novel: string;
  strength: string;
  source_post_url: string | null;
  source_note: string;
  issue_note: string;
  homepage: string | null;
  stars_at_found: number;
};

export type CatalogPayload = {
  schema_version: string;
  source_sha256: string;
  checked_on: string | null;
  count: number;
  categories: { id: string; description: string; count: number }[];
  entries: CatalogEntry[];
};

export type CatalogSearchPayload = {
  schema_version: string;
  source_sha256: string;
  prose: CatalogProseEntry[];
  index: Record<string, number[]>;
};

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "has", "have",
  "in", "into", "is", "it", "its", "of", "on", "or", "that", "the", "their",
  "this", "to", "with",
]);

/** Lowercase alphanumeric tokenizer; keeps short technical tokens like "ai", "go", "c". */
export function tokenize(text: string): string[] {
  const matches = text.toLowerCase().match(/[a-z0-9]+/g);
  if (!matches) return [];
  const out: string[] = [];
  for (const token of matches) {
    if (token.length < 2) continue;
    if (STOP_WORDS.has(token)) continue;
    out.push(token);
  }
  return out;
}

export function buildJsonl(repositories: MergedRepository[]): string {
  return repositories.map((repo) => JSON.stringify(repo)).join("\n") + "\n";
}

export function buildEnvelope(
  repositories: MergedRepository[],
  sourceHash: string,
  checkedOn: string | null,
): string {
  const envelope = {
    schema_version: SCHEMA_VERSION,
    source_sha256: sourceHash,
    checked_on: checkedOn,
    count: repositories.length,
    entries: repositories,
  };
  return JSON.stringify(envelope) + "\n";
}

/**
 * Sort repositories for the catalog UI: available repos first by stars descending,
 * then name; missing repos at the end.
 */
export function sortCatalogRepositories(repositories: MergedRepository[]): MergedRepository[] {
  return [...repositories].sort((a, b) => {
    const aMissing = a.github_status === "missing" ? 1 : 0;
    const bMissing = b.github_status === "missing" ? 1 : 0;
    if (aMissing !== bMissing) return aMissing - bMissing;
    if (b.stars !== a.stars) return b.stars - a.stars;
    return compareNames(a.full_name, b.full_name);
  });
}

export function buildCatalogPayloads(
  repositories: MergedRepository[],
  categories: CategoryDefinition[],
  sourceHash: string,
  checkedOn: string | null,
): { catalog: CatalogPayload; search: CatalogSearchPayload } {
  const sorted = sortCatalogRepositories(repositories);

  const counts = new Map<string, number>();
  for (const cat of categories) counts.set(cat.id, 0);
  for (const repo of sorted) {
    if (repo.github_status === "missing") continue;
    for (const cat of repo.category) {
      counts.set(cat, (counts.get(cat) ?? 0) + 1);
    }
  }

  const entries: CatalogEntry[] = [];
  const prose: CatalogProseEntry[] = [];
  const postings = new Map<string, number[]>();

  for (let i = 0; i < sorted.length; i++) {
    const r = sorted[i];
    entries.push({
      full_name: r.full_name,
      url: r.url,
      description: r.description,
      category: r.category,
      stars: r.stars,
      language: r.language,
      license: r.license,
      last_push_date: r.last_push_date,
      repo_creation_date: r.repo_creation_date,
      date_found: r.date_found,
      archived: r.archived,
      github_status: r.github_status,
      issue_url: r.issue_url,
      topics: r.topics,
      forks: r.forks,
    });
    prose.push({
      summary: r.summary,
      novel: r.novel,
      strength: r.strength,
      source_post_url: r.source_post_url,
      source_note: r.source_note,
      issue_note: r.issue_note,
      homepage: r.homepage,
      stars_at_found: r.stars_at_found,
    });

    const bag = new Set<string>(
      tokenize([
        r.full_name,
        r.description ?? "",
        r.summary,
        r.novel,
        r.strength,
        r.language ?? "",
        r.category.join(" "),
        r.topics.join(" "),
      ].join(" ")),
    );
    for (const token of bag) {
      let list = postings.get(token);
      if (!list) {
        list = [];
        postings.set(token, list);
      }
      list.push(i);
    }
  }

  const index: Record<string, number[]> = {};
  for (const token of [...postings.keys()].sort()) {
    index[token] = postings.get(token)!;
  }

  const catalog: CatalogPayload = {
    schema_version: SCHEMA_VERSION,
    source_sha256: sourceHash,
    checked_on: checkedOn,
    count: sorted.length,
    categories: categories.map((cat) => ({
      id: cat.id,
      description: cat.description,
      count: counts.get(cat.id) ?? 0,
    })),
    entries,
  };

  const search: CatalogSearchPayload = {
    schema_version: SCHEMA_VERSION,
    source_sha256: sourceHash,
    prose,
    index,
  };

  return { catalog, search };
}

export async function generateDistFiles(): Promise<Record<string, string>> {
  const { repositories, categories, checkedOn, sourceHash } = await loadCatalogData();
  const { catalog, search } = buildCatalogPayloads(repositories, categories, sourceHash, checkedOn);
  return {
    [`${DIST_DIR}/agentic-repos.jsonl`]: buildJsonl(repositories),
    [`${DIST_DIR}/agentic-repos-dist.json`]: buildEnvelope(repositories, sourceHash, checkedOn),
    [`${DIST_DIR}/github-catalog.json`]: JSON.stringify(catalog) + "\n",
    [`${DIST_DIR}/github-catalog-search.json`]: JSON.stringify(search) + "\n",
  };
}

if (import.meta.main) {
  const checkOnly = Deno.args.includes("--check");
  const files = await generateDistFiles();

  if (checkOnly) {
    const stale: string[] = [];
    for (const [path, expected] of Object.entries(files)) {
      let actual: string | null = null;
      try {
        actual = Deno.readTextFileSync(path);
      } catch (error) {
        if (!(error instanceof Deno.errors.NotFound)) throw error;
      }
      if (actual !== expected) stale.push(path);
    }
    if (stale.length > 0) {
      console.error(
        `Stale or missing dist artifact(s):\n  - ${stale.join("\n  - ")}\n` +
          "Run: deno run --allow-read --allow-write scripts/github-dist.ts",
      );
      Deno.exit(1);
    }
    console.log(`All ${Object.keys(files).length} dist artifacts are up to date.`);
  } else {
    Deno.mkdirSync(DIST_DIR, { recursive: true });
    let updated = 0;
    for (const [path, content] of Object.entries(files)) {
      let previous: string | null = null;
      try {
        previous = Deno.readTextFileSync(path);
      } catch (error) {
        if (!(error instanceof Deno.errors.NotFound)) throw error;
      }
      if (previous === content) {
        console.log(`${path} unchanged`);
      } else {
        Deno.writeTextFileSync(path, content);
        console.log(`Updated ${path}`);
        updated++;
      }
    }
    if (updated === 0) console.log("All dist artifacts unchanged.");
  }
}
