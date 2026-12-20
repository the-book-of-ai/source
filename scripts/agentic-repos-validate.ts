// Validate (and optionally normalize) the agentic repositories index.
//
//   deno run --allow-read scripts/agentic-repos-validate.ts           # check
//   deno run --allow-read --allow-write scripts/agentic-repos-validate.ts --fix
//   deno run --allow-read scripts/agentic-repos-validate.ts --strict  # warnings fail too
//
// Field rules are documented in sources/github/README.md and mirrored in
// sources/github/agentic-repos-index.schema.json. The same run also checks the GitHub
// metadata file (sources/github/agentic-repos-github.json, see agentic-repos-live.ts).

import { formatLive, livePath, normalizeLive, readLive, validateLive } from "./agentic-repos-live.ts";

export const indexPath = "sources/github/agentic-repos-index.json";
export const categoriesPath = "sources/github/agentic-repos-categories.json";

/** Canonical key order. Every entry has exactly these keys. */
export const FIELDS = [
  "full_name",
  "url",
  "description",
  "category",
  "stars",
  "language",
  "license",
  "date_found",
  "source_post_url",
  "source_note",
  "summary",
  "novel",
  "strength",
  "issue_url",
  "issue_note",
  "repo_creation_date",
  "labels",
] as const;

export type Category = { id: string; description: string; aliases?: string[] };
export type Entry = Record<string, unknown>;
export type Report = { errors: string[]; warnings: string[] };

const FIX_HINT = "run with --fix";
export const FULL_NAME = /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\/[A-Za-z0-9._-]+$/;
const ISSUE_URL = /^https:\/\/github\.com\/the-book-of-ai\/source\/issues\/[1-9]\d*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const LICENSE_ID = /^(?:LicenseRef-[A-Za-z0-9.-]+|[A-Za-z0-9][A-Za-z0-9.+-]*)$/;
// Values that look like license ids but mean "none" or "unidentified".
const NOT_A_LICENSE = new Set(["none", "null", "other", "unknown", "noassertion"]);

/** Licence spellings seen in the index, mapped to their normalized value. */
const LICENSE_FIXES: Record<string, string | null> = {
  "none": null,
  "None": null,
  "None detected": null,
  "": null,
  "Other": "NOASSERTION",
  "Other (NOASSERTION)": "NOASSERTION",
};

/** Optional-in-practice fields and the value --fix fills in when the key is missing. */
const DEFAULTS: Record<string, unknown> = {
  category: [],
  source_post_url: null,
  source_note: "",
  issue_url: null,
  issue_note: "",
  labels: [],
};

/** Fields where an empty string means "not provided" and is stored as null. */
const NULLABLE_STRINGS = [
  "description",
  "language",
  "source_post_url",
  "issue_url",
  "repo_creation_date",
];

export function isValidDate(value: unknown): value is string {
  return typeof value === "string" && DATE.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value;
}

/** null, "NOASSERTION" (GitHub found a licence it cannot identify), or an SPDX expression. */
export function isValidLicense(value: unknown): boolean {
  if (value === null || value === "NOASSERTION") return true;
  if (typeof value !== "string" || value.trim() !== value || value === "") return false;
  // Tokenize an SPDX expression: ids, AND/OR/WITH, parentheses.
  const tokens = value.replace(/[()]/g, " $& ").split(/\s+/).filter(Boolean);
  let depth = 0;
  let expectId = true;
  for (const token of tokens) {
    if (token === "(") {
      if (!expectId) return false;
      depth++;
    } else if (token === ")") {
      if (expectId || --depth < 0) return false;
    } else if (token === "AND" || token === "OR" || token === "WITH") {
      if (expectId) return false;
      expectId = true;
    } else {
      if (!expectId || !LICENSE_ID.test(token) || NOT_A_LICENSE.has(token.toLowerCase())) {
        return false;
      }
      expectId = false;
    }
  }
  return depth === 0 && !expectId;
}

function isHttpsUrl(value: unknown): boolean {
  if (typeof value !== "string") return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function aliasMap(categories: Category[]): Map<string, string> {
  const map = new Map<string, string>();
  for (const category of categories) {
    for (const alias of category.aliases ?? []) map.set(alias, category.id);
  }
  return map;
}

export function validateCategories(categories: unknown): Report {
  const report: Report = { errors: [], warnings: [] };
  if (!Array.isArray(categories)) {
    report.errors.push(`${categoriesPath}: must be an array`);
    return report;
  }
  const seen = new Set<string>();
  for (const [i, category] of categories.entries()) {
    const where = `${categoriesPath}[${i}]`;
    if (typeof category !== "object" || category === null || Array.isArray(category)) {
      report.errors.push(`${where}: must be an object`);
      continue;
    }
    const { id, description, aliases } = category as Record<string, unknown>;
    if (typeof id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
      report.errors.push(`${where}: id ${JSON.stringify(id)} must be a lowercase slug`);
    }
    if (!isNonEmptyString(description)) report.errors.push(`${where}: description is required`);
    if (aliases !== undefined && (!Array.isArray(aliases) || !aliases.every(isNonEmptyString))) {
      report.errors.push(`${where}: aliases must be an array of strings`);
    }
    for (const name of [id, ...(Array.isArray(aliases) ? aliases : [])]) {
      if (typeof name !== "string") continue;
      if (seen.has(name)) report.errors.push(`${where}: ${JSON.stringify(name)} is defined twice`);
      seen.add(name);
    }
  }
  return report;
}

export function validateIndex(entries: unknown, categories: Category[], today = new Date()): Report {
  const report: Report = { errors: [], warnings: [] };
  if (!Array.isArray(entries)) {
    report.errors.push("The index must be a JSON array");
    return report;
  }
  const ids = new Set(categories.map((category) => category.id));
  const aliases = aliasMap(categories);
  const names = new Map<string, number>();
  const tomorrow = new Date(today.getTime() + 86_400_000).toISOString().slice(0, 10);

  for (const [i, raw] of entries.entries()) {
    if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
      report.errors.push(`[${i}]: entry must be an object`);
      continue;
    }
    const entry = raw as Entry;
    const name = typeof entry.full_name === "string" && entry.full_name ? entry.full_name : `[${i}]`;
    const error = (message: string) => report.errors.push(`${name}: ${message}`);
    const warn = (message: string) => report.warnings.push(`${name}: ${message}`);

    const keys = Object.keys(entry);
    const missing = FIELDS.filter((field) => !(field in entry));
    const unknown = keys.filter((key) => !(FIELDS as readonly string[]).includes(key));
    if (missing.length) {
      const fixable = missing.every((field) => field in DEFAULTS);
      error(`missing ${missing.join(", ")}${fixable ? ` (${FIX_HINT})` : ""}`);
    }
    if (unknown.length) error(`unknown field(s) ${unknown.join(", ")}`);
    if (!missing.length && !unknown.length && keys.join() !== FIELDS.join()) {
      error(`fields are not in canonical order (${FIX_HINT})`);
    }

    // Identity
    if (typeof entry.full_name !== "string" || !FULL_NAME.test(entry.full_name)) {
      error(`full_name must look like owner/repo`);
    } else {
      const key = entry.full_name.toLowerCase();
      if (names.has(key)) error(`duplicate of entry [${names.get(key)}]`);
      else names.set(key, i);
      if (
        typeof entry.url !== "string" ||
        entry.url.toLowerCase() !== `https://github.com/${entry.full_name}`.toLowerCase()
      ) {
        error(`url must be https://github.com/${entry.full_name}`);
      }
    }

    // GitHub metadata
    if (entry.description === "") error(`empty description must be null (${FIX_HINT})`);
    else if (entry.description !== null && !isNonEmptyString(entry.description)) {
      error("description must be a string or null");
    }
    if (typeof entry.stars !== "number" || !Number.isSafeInteger(entry.stars) || entry.stars < 0) {
      error("stars must be a non-negative integer");
    }
    if (entry.language === "") error(`empty language must be null (${FIX_HINT})`);
    else if (entry.language !== null && !isNonEmptyString(entry.language)) {
      error("language must be a string or null");
    }
    if ("license" in entry && !isValidLicense(entry.license)) {
      const fixable = typeof entry.license === "string" && entry.license in LICENSE_FIXES;
      error(
        `license ${JSON.stringify(entry.license)} must be an SPDX expression, "NOASSERTION" or null` +
          (fixable ? ` (${FIX_HINT})` : ""),
      );
    }
    if (entry.repo_creation_date === "") error(`empty repo_creation_date must be null (${FIX_HINT})`);
    else if (entry.repo_creation_date !== null && !isValidDate(entry.repo_creation_date)) {
      error(`repo_creation_date ${JSON.stringify(entry.repo_creation_date)} must be YYYY-MM-DD or null`);
    }

    // Curation
    if (!isValidDate(entry.date_found)) {
      error(`date_found ${JSON.stringify(entry.date_found)} must be YYYY-MM-DD`);
    } else {
      if (entry.date_found > tomorrow) error(`date_found ${entry.date_found} is in the future`);
      if (isValidDate(entry.repo_creation_date) && entry.repo_creation_date > entry.date_found) {
        warn(`repo_creation_date ${entry.repo_creation_date} is after date_found ${entry.date_found}`);
      }
    }
    if ("category" in entry) {
      if (!Array.isArray(entry.category)) {
        error("category must be an array");
      } else {
        if (entry.category.length === 0) warn("no category");
        const seen = new Set<unknown>();
        for (const value of entry.category) {
          if (seen.has(value)) error(`category ${JSON.stringify(value)} is listed twice (${FIX_HINT})`);
          seen.add(value);
          if (typeof value === "string" && aliases.has(value)) {
            error(`category "${value}" was renamed to "${aliases.get(value)}" (${FIX_HINT})`);
          } else if (typeof value !== "string" || !ids.has(value)) {
            error(`unknown category ${JSON.stringify(value)} (see ${categoriesPath})`);
          }
        }
      }
    }
    for (const field of ["summary", "novel", "strength"]) {
      if (field in entry && !isNonEmptyString(entry[field])) error(`${field} is required`);
    }
    for (const field of ["source_note", "issue_note"]) {
      if (field in entry && typeof entry[field] !== "string") error(`${field} must be a string`);
    }
    if (entry.source_post_url === "") error(`empty source_post_url must be null (${FIX_HINT})`);
    else if ("source_post_url" in entry && entry.source_post_url !== null && !isHttpsUrl(entry.source_post_url)) {
      error("source_post_url must be an https URL or null");
    }
    if (entry.issue_url === "") error(`empty issue_url must be null (${FIX_HINT})`);
    else if (
      "issue_url" in entry && entry.issue_url !== null &&
      !(typeof entry.issue_url === "string" && ISSUE_URL.test(entry.issue_url))
    ) {
      error("issue_url must be a the-book-of-ai/source issue URL or null");
    }
    if ("labels" in entry) {
      if (!Array.isArray(entry.labels) || !entry.labels.every(isNonEmptyString)) {
        error("labels must be an array of strings");
      } else if (new Set(entry.labels).size !== entry.labels.length) {
        error(`labels contain duplicates (${FIX_HINT})`);
      }
    }
  }
  return report;
}

/** Apply mechanical fixes. Empty categories fall back to "miscellaneous"; curated prose is never invented. */
export function normalizeIndex(entries: Entry[], categories: Category[]): Entry[] {
  const aliases = aliasMap(categories);
  return entries.map((entry) => {
    const next: Entry = { ...entry };
    for (const [field, value] of Object.entries(DEFAULTS)) {
      if (!(field in next)) next[field] = structuredClone(value);
    }
    for (const field of NULLABLE_STRINGS) {
      if (next[field] === "") next[field] = null;
    }
    if (typeof next.license === "string" && next.license in LICENSE_FIXES) {
      next.license = LICENSE_FIXES[next.license];
    }
    if (Array.isArray(next.category)) {
      const normalized = [...new Set(next.category.map((value) =>
        typeof value === "string" ? aliases.get(value) ?? value : value
      ))];
      next.category = normalized.length === 0 && categories.some((category) => category.id === "miscellaneous")
        ? ["miscellaneous"]
        : normalized;
    }
    if (Array.isArray(next.labels)) next.labels = [...new Set(next.labels)];
    // Canonical order first, unknown keys kept at the end so they still get reported.
    const ordered: Entry = {};
    for (const field of FIELDS) if (field in next) ordered[field] = next[field];
    for (const [key, value] of Object.entries(next)) if (!(key in ordered)) ordered[key] = value;
    return ordered;
  });
}

export function formatIndex(entries: unknown): string {
  return JSON.stringify(entries, null, 2) + "\n";
}

if (import.meta.main) {
  const fix = Deno.args.includes("--fix");
  const strict = Deno.args.includes("--strict");

  const categories = JSON.parse(Deno.readTextFileSync(categoriesPath)) as Category[];
  const categoryReport = validateCategories(categories);
  if (categoryReport.errors.length) {
    for (const message of categoryReport.errors) console.error(`error: ${message}`);
    Deno.exit(1);
  }

  const text = Deno.readTextFileSync(indexPath);
  let entries: unknown = JSON.parse(text);
  if (fix && Array.isArray(entries)) {
    entries = normalizeIndex(entries as Entry[], categories);
    const formatted = formatIndex(entries);
    if (formatted !== text) {
      Deno.writeTextFileSync(indexPath, formatted);
      console.log(`Normalized ${indexPath}`);
    }
  }

  const report = validateIndex(entries, categories);
  const finalText = fix ? Deno.readTextFileSync(indexPath) : text;
  if (finalText !== formatIndex(entries)) {
    report.errors.push(`${indexPath} is not formatted as 2-space JSON with a final newline (${FIX_HINT})`);
  }

  // GitHub metadata file (written by scripts/agentic-repos-refresh.ts).
  const indexEntries = Array.isArray(entries) ? entries as Entry[] : [];
  let { live, text: liveText } = readLive();
  if (live === null) {
    console.log(`note: ${livePath} not found; run scripts/agentic-repos-refresh.ts to create it`);
  } else {
    if (fix && typeof live === "object" && live.repositories && typeof live.repositories === "object") {
      live = normalizeLive(live, indexEntries);
      const formatted = formatLive(live);
      if (formatted !== liveText) {
        Deno.writeTextFileSync(livePath, formatted);
        liveText = formatted;
        console.log(`Normalized ${livePath}`);
      }
    }
    const liveReport = validateLive(live, indexEntries);
    report.errors.push(...liveReport.errors);
    report.warnings.push(...liveReport.warnings);
    if (liveText !== formatLive(live)) {
      report.errors.push(`${livePath} is not formatted as 2-space JSON with a final newline (${FIX_HINT})`);
    }
    const repositories = live && typeof live === "object" && live.repositories ? live.repositories : {};
    const pending = indexEntries.filter((entry) => !(String(entry.full_name) in repositories)).length;
    if (pending) {
      console.log(
        `note: ${pending} entr${pending === 1 ? "y has" : "ies have"} no GitHub metadata yet ` +
          "(the weekly refresh adds it; or run scripts/agentic-repos-refresh.ts --missing-only)",
      );
    }
  }

  for (const message of report.warnings) console.warn(`warning: ${message}`);
  for (const message of report.errors) console.error(`error: ${message}`);
  const count = Array.isArray(entries) ? entries.length : 0;
  console.log(
    `${count} entries, ${report.errors.length} error(s), ${report.warnings.length} warning(s)`,
  );
  if (report.errors.length || (strict && report.warnings.length)) Deno.exit(1);
}
