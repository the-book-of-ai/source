// GitHub metadata that changes over time, kept apart from the curated index.
//
// sources/github/agentic-repos-github.json is written by scripts/agentic-repos-refresh.ts
// (run weekly by .github/workflows/refresh-agentic-repos.yml); don't edit it by hand.
// mergeRepositories() combines it with the curated index. The digest pages use the merged
// result, so their star counts and dates stay current without touching curated entries.

import {
  type Entry,
  FULL_NAME,
  indexPath,
  isNonEmptyString,
  isValidDate,
  isValidLicense,
  type Report,
} from "./agentic-repos-validate.ts";

export const livePath = "sources/github/agentic-repos-github.json";

/** Canonical key order of each repository in the GitHub metadata file. */
export const LIVE_FIELDS = [
  "full_name",
  "status",
  "missing_since",
  "description",
  "stars",
  "forks",
  "language",
  "license",
  "repo_creation_date",
  "last_push_date",
  "archived",
  "is_fork",
  "homepage",
  "topics",
] as const;

export const LIVE_STATUSES = ["ok", "moved", "missing"] as const;
export type LiveStatus = typeof LIVE_STATUSES[number];

export type LiveEntry = {
  full_name: string | null;
  status: LiveStatus;
  missing_since: string | null;
  description: string | null;
  stars: number | null;
  forks: number | null;
  language: string | null;
  license: string | null;
  repo_creation_date: string | null;
  last_push_date: string | null;
  archived: boolean | null;
  is_fork: boolean | null;
  homepage: string | null;
  topics: string[];
};

export type LiveFile = { checked_on: string; repositories: Record<string, LiveEntry> };

/** Fields mergeRepositories() appends to each entry, after the curated fields. */
export const MERGED_FIELDS = [
  "stars_at_found",
  "forks",
  "last_push_date",
  "archived",
  "is_fork",
  "homepage",
  "topics",
  "github_full_name",
  "github_status",
  "metadata_checked_on",
] as const;

/** Value fields that are null when a repository was never fetched successfully. */
const VALUE_FIELDS = [
  "description",
  "stars",
  "forks",
  "language",
  "license",
  "repo_creation_date",
  "last_push_date",
  "archived",
  "is_fork",
  "homepage",
] as const;

const FIX_HINT = "run scripts/agentic-repos-validate.ts with --fix";

/** Case-insensitive name order, with an exact tie-break so the order is total. */
export function compareNames(a: string, b: string): number {
  const x = a.toLowerCase();
  const y = b.toLowerCase();
  if (x !== y) return x < y ? -1 : 1;
  return a < b ? -1 : a > b ? 1 : 0;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

export function validateLive(live: unknown, entries: Entry[], today = new Date()): Report {
  const report: Report = { errors: [], warnings: [] };
  const fail = (message: string) => report.errors.push(`${livePath}: ${message}`);
  if (!isPlainObject(live)) {
    fail("must be an object with checked_on and repositories");
    return report;
  }
  const topKeys = Object.keys(live);
  if (topKeys.join() !== "checked_on,repositories") {
    fail(`top-level keys must be checked_on, repositories (found ${topKeys.join(", ") || "none"})`);
  }
  const tomorrow = new Date(today.getTime() + 86_400_000).toISOString().slice(0, 10);
  if (!isValidDate(live.checked_on)) fail("checked_on must be YYYY-MM-DD");
  else if (live.checked_on > tomorrow) fail(`checked_on ${live.checked_on} is in the future`);
  if (!isPlainObject(live.repositories)) {
    fail("repositories must be an object keyed by full_name");
    return report;
  }

  const names = new Set(entries.map((entry) => entry.full_name).filter((name) => typeof name === "string"));
  const keys = Object.keys(live.repositories);
  if ([...keys].sort(compareNames).join("\n") !== keys.join("\n")) {
    fail(`repositories are not sorted by name (${FIX_HINT})`);
  }

  for (const key of keys) {
    const error = (message: string) => report.errors.push(`${livePath}: ${key}: ${message}`);
    if (!names.has(key)) {
      error(`not in ${indexPath} (${FIX_HINT})`);
      continue;
    }
    const value = live.repositories[key];
    if (!isPlainObject(value)) {
      error("must be an object");
      continue;
    }
    const fields = Object.keys(value);
    const missing = LIVE_FIELDS.filter((field) => !(field in value));
    const unknown = fields.filter((field) => !(LIVE_FIELDS as readonly string[]).includes(field));
    if (missing.length) error(`missing ${missing.join(", ")}`);
    if (unknown.length) error(`unknown field(s) ${unknown.join(", ")}`);
    if (!missing.length && !unknown.length && fields.join() !== LIVE_FIELDS.join()) {
      error(`fields are not in canonical order (${FIX_HINT})`);
    }

    const status = value.status;
    const currentName = value.full_name;
    if (!(LIVE_STATUSES as readonly unknown[]).includes(status)) {
      error(`status must be one of ${LIVE_STATUSES.join(", ")}`);
    }
    if (currentName !== null && !(typeof currentName === "string" && FULL_NAME.test(currentName))) {
      error("full_name must look like owner/repo, or be null");
    }
    const sameName = typeof currentName === "string" && currentName.toLowerCase() === key.toLowerCase();
    if (status === "ok" && !sameName) error(`status "ok" needs full_name to match ${key}`);
    if (status === "moved" && (typeof currentName !== "string" || sameName)) {
      error(`status "moved" needs the repository's new full_name`);
    }
    if (status === "missing") {
      if (!isValidDate(value.missing_since)) error("missing_since must be YYYY-MM-DD when status is missing");
    } else if (value.missing_since !== null) {
      error("missing_since must be null unless status is missing");
    }

    if (currentName === null) {
      if (status !== "missing") error("full_name may only be null for a repository that was never found");
      for (const field of VALUE_FIELDS) {
        if (value[field] !== null) error(`${field} must be null for a repository that was never found`);
      }
    } else {
      if (!isCount(value.stars)) error("stars must be a non-negative integer");
      if (!isCount(value.forks)) error("forks must be a non-negative integer");
      if (typeof value.archived !== "boolean") error("archived must be true or false");
      if (typeof value.is_fork !== "boolean") error("is_fork must be true or false");
    }
    for (const field of ["description", "language", "homepage"]) {
      if (value[field] !== null && !isNonEmptyString(value[field])) {
        error(`${field} must be a non-empty string or null`);
      }
    }
    if (!isValidLicense(value.license)) {
      error(`license ${JSON.stringify(value.license)} must be an SPDX expression, "NOASSERTION" or null`);
    }
    for (const field of ["repo_creation_date", "last_push_date"]) {
      if (value[field] !== null && !isValidDate(value[field])) error(`${field} must be YYYY-MM-DD or null`);
    }
    const topics = value.topics;
    if (!Array.isArray(topics) || !topics.every(isNonEmptyString)) {
      error("topics must be an array of strings");
    } else if (new Set(topics).size !== topics.length || [...topics].sort().join() !== topics.join()) {
      error(`topics must be unique and sorted (${FIX_HINT})`);
    }
  }
  return report;
}

/** Drop repositories no longer in the index, order fields, and sort names and topics. */
export function normalizeLive(live: LiveFile, entries: Entry[]): LiveFile {
  const names = new Set(entries.map((entry) => entry.full_name));
  const repositories: Record<string, LiveEntry> = {};
  for (const key of Object.keys(live.repositories).filter((name) => names.has(name)).sort(compareNames)) {
    const value = live.repositories[key] as unknown as Record<string, unknown>;
    const ordered: Record<string, unknown> = {};
    for (const field of LIVE_FIELDS) if (field in value) ordered[field] = value[field];
    for (const [field, item] of Object.entries(value)) if (!(field in ordered)) ordered[field] = item;
    if (Array.isArray(ordered.topics)) ordered.topics = [...new Set(ordered.topics as string[])].sort();
    repositories[key] = ordered as LiveEntry;
  }
  return { checked_on: live.checked_on, repositories };
}

export function formatLive(live: unknown): string {
  return JSON.stringify(live, null, 2) + "\n";
}

function isSpecificLicense(value: unknown): value is string {
  return typeof value === "string" && value !== "NOASSERTION";
}

/**
 * Current GitHub licence, unless GitHub can't identify it (NOASSERTION or none) and the
 * index records a specific one, e.g. read from the repository's LICENSE file.
 */
export function pickLicense(curated: unknown, live: string | null): unknown {
  if (isSpecificLicense(live)) return live;
  if (isSpecificLicense(curated)) return curated;
  return live ?? curated;
}

/**
 * Curated entries with current GitHub values for stars, description, language, licence and
 * creation date, plus the MERGED_FIELDS. Entries the refresh hasn't reached yet keep the
 * values recorded when they were added; their GitHub-only fields are null.
 */
export function mergeRepositories(entries: Entry[], live: LiveFile | null): Entry[] {
  return entries.map((entry) => {
    const value = live?.repositories[entry.full_name as string];
    const fetched = value !== undefined && value.full_name !== null;
    const merged: Entry = { ...entry };
    if (fetched) {
      merged.description = value.description ?? entry.description;
      merged.stars = value.stars;
      merged.language = value.language ?? entry.language;
      merged.license = pickLicense(entry.license, value.license);
      merged.repo_creation_date = value.repo_creation_date ?? entry.repo_creation_date;
    }
    merged.stars_at_found = entry.stars;
    merged.forks = fetched ? value.forks : null;
    merged.last_push_date = fetched ? value.last_push_date : null;
    merged.archived = fetched ? value.archived : null;
    merged.is_fork = fetched ? value.is_fork : null;
    merged.homepage = fetched ? value.homepage : null;
    merged.topics = fetched ? value.topics : [];
    merged.github_full_name = value?.full_name ?? null;
    merged.github_status = value?.status ?? null;
    merged.metadata_checked_on = value ? live!.checked_on : null;
    return merged;
  });
}

export function readLive(path = livePath): { live: LiveFile | null; text: string } {
  try {
    const text = Deno.readTextFileSync(path);
    return { live: JSON.parse(text) as LiveFile, text };
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) return { live: null, text: "" };
    throw error;
  }
}

export type MergedRepository = {
  full_name: string;
  url: string;
  description: string | null;
  category: string[];
  stars: number;
  language: string | null;
  license: string | null;
  date_found: string;
  source_post_url: string | null;
  source_note: string;
  summary: string;
  novel: string;
  strength: string;
  issue_url: string | null;
  issue_note: string;
  repo_creation_date: string | null;
  labels: string[];
  stars_at_found: number;
  forks: number | null;
  last_push_date: string | null;
  archived: boolean | null;
  is_fork: boolean | null;
  homepage: string | null;
  topics: string[];
  github_full_name: string | null;
  github_status: LiveStatus | null;
  metadata_checked_on: string | null;
};

export type CategoryDefinition = {
  id: string;
  description: string;
  aliases?: string[];
};

export const categoriesPath = "sources/github/agentic-repos-categories.json";

/** Read the index and GitHub metadata and merge them. sourceText covers both files, for change hashes. */
export function loadMergedRepositories(): {
  repositories: Entry[];
  sourceText: string;
  checkedOn: string | null;
} {
  const indexText = Deno.readTextFileSync(indexPath);
  const entries = JSON.parse(indexText);
  if (!Array.isArray(entries)) throw new Error(`${indexPath} must be a JSON array`);
  const { live, text } = readLive();
  if (!live) console.warn(`${livePath} not found; using the values recorded in ${indexPath}`);
  return {
    repositories: mergeRepositories(entries, live),
    sourceText: `${indexText}\n${text}`,
    checkedOn: live?.checked_on ?? null,
  };
}

export async function sha256Hex(text: string): Promise<string> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Typed merged repositories, category definitions, and a combined SHA-256 over the
 * index, GitHub metadata, and categories files for deterministic artifact generation.
 */
export async function loadCatalogData(): Promise<{
  repositories: MergedRepository[];
  categories: CategoryDefinition[];
  checkedOn: string | null;
  sourceHash: string;
}> {
  const { repositories, sourceText, checkedOn } = loadMergedRepositories();
  const categoriesText = Deno.readTextFileSync(categoriesPath);
  const categories = JSON.parse(categoriesText) as CategoryDefinition[];
  if (!Array.isArray(categories)) throw new Error(`${categoriesPath} must be a JSON array`);
  const sourceHash = await sha256Hex(`${sourceText}\n${categoriesText}`);
  return {
    repositories: repositories as MergedRepository[],
    categories,
    checkedOn,
    sourceHash,
  };
}
