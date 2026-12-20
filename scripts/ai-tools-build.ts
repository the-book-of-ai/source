// Builds the AI Tools appendix data from curated JSON + live GitHub metadata.
//
// Inputs:
//   appendices/ai-tools.json                  Curated tool entries (hand-maintained).
//   sources/github/agentic-repos-categories.json  Controlled category vocabulary.
//   sources/github/agentic-repos-github.json  Live metadata from the weekly repo refresh.
//   appendices/ai-tools-github.json           Live metadata for tools not covered above,
//                                             plus non-GitHub URL checks (weekly refresh).
//
// Outputs:
//   appendices/ai-tools-data.json   Page payload consumed by appendices/ai-tools.js.
//   appendices/_ai-tools-static.md  Static tables for PDF/EPUB.
//
// Usage:
//   deno run --allow-read --allow-write scripts/ai-tools-build.ts
//   deno run --allow-read scripts/ai-tools-build.ts --check

export async function sha256Hex(text: string): Promise<string> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

export const curatedPath = "appendices/ai-tools.json";
export const livePath = "appendices/ai-tools-github.json";
export const repoLivePath = "sources/github/agentic-repos-github.json";
export const categoriesPath = "sources/github/agentic-repos-categories.json";
export const dataOutPath = "appendices/ai-tools-data.json";
export const staticOutPath = "appendices/_ai-tools-static.md";

export const QUIET_DAYS = 180;

export type ToolEntry = {
  tool: string;
  url: string | null;
  category: string;
  license: string;
  platform: string[];
  strength: string;
  limitation: string;
  note: string;
  github: string | null;
  prerelease?: boolean;
};

export type LiveRepo = {
  full_name?: string;
  stars?: number;
  forks?: number;
  // ai-tools-github.json uses pushed_at; agentic-repos-github.json uses last_push_date.
  pushed_at?: string | null;
  last_push_date?: string | null;
  archived?: boolean;
  status?: string;
  checked_on?: string;
};

export type ToolsLiveFile = {
  checked_on: string;
  repositories: Record<string, LiveRepo>;
  urls: Record<string, { status: number | null; ok: boolean }>;
};

export type ToolStatus = "active" | "quiet" | "archived" | "missing" | "prerelease" | "unknown";

export type EnrichedTool = ToolEntry & {
  stars: number | null;
  last_push_date: string | null;
  archived: boolean | null;
  github_status: string | null;
  url_ok: boolean | null;
  status: ToolStatus;
};

export function daysSince(date: string, now: Date): number {
  return (now.getTime() - new Date(date).getTime()) / 86400000;
}

/**
 * Status precedence: missing > archived > prerelease > quiet > active.
 * Tools with no GitHub metadata fall back to the URL check, then "unknown".
 */
export function deriveStatus(
  tool: ToolEntry,
  live: LiveRepo | undefined,
  urlOk: boolean | null,
  now: Date,
): ToolStatus {
  if (live?.status === "missing" || urlOk === false) return "missing";
  if (live?.archived === true) return "archived";
  if (tool.prerelease) return "prerelease";
  const pushedAt = live?.pushed_at ?? live?.last_push_date;
  if (pushedAt && daysSince(pushedAt, now) > QUIET_DAYS) return "quiet";
  if (live) return "active";
  return "unknown";
}

export function validateTools(tools: ToolEntry[], validCategories: Set<string>): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const [i, t] of tools.entries()) {
    const where = t.tool || `entry ${i + 1}`;
    for (const field of ["tool", "category", "license", "strength"] as const) {
      if (!t[field]) errors.push(`${where}: missing ${field}`);
    }
    if (!validCategories.has(t.category)) {
      errors.push(`${where}: category "${t.category}" is not in ${categoriesPath}`);
    }
    if (seen.has(t.tool)) errors.push(`${where}: duplicate tool name`);
    seen.add(t.tool);
    if (t.github && !/^[^/]+\/[^/]+$/.test(t.github)) {
      errors.push(`${where}: invalid github full_name "${t.github}"`);
    }
  }
  return errors;
}

export function enrichTools(
  tools: ToolEntry[],
  repoLive: Record<string, LiveRepo>,
  toolsLive: ToolsLiveFile | null,
  now: Date,
): EnrichedTool[] {
  return tools.map((t) => {
    const live = (t.github && (repoLive[t.github] ?? toolsLive?.repositories?.[t.github])) || undefined;
    const urlOk = t.url && !t.github ? (toolsLive?.urls?.[t.url]?.ok ?? null) : null;
    return {
      ...t,
      stars: typeof live?.stars === "number" ? live.stars : null,
      last_push_date: live?.pushed_at ?? live?.last_push_date ?? null,
      archived: typeof live?.archived === "boolean" ? live.archived : null,
      github_status: live?.status ?? null,
      url_ok: urlOk,
      status: deriveStatus(t, live, urlOk, now),
    };
  });
}

export function buildDataPayload(
  enriched: EnrichedTool[],
  categories: { id: string; description: string }[],
  checkedOn: string | null,
  sourceHash: string,
): string {
  const counts = new Map<string, number>();
  for (const t of enriched) counts.set(t.category, (counts.get(t.category) ?? 0) + 1);
  const payload = {
    schema_version: "1.0",
    source_sha256: sourceHash,
    checked_on: checkedOn,
    count: enriched.length,
    categories: categories
      .filter((c) => (counts.get(c.id) ?? 0) > 0)
      .map((c) => ({ ...c, count: counts.get(c.id)! })),
    entries: enriched,
  };
  return JSON.stringify(payload) + "\n";
}

function escapeCell(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

export function buildStaticMarkdown(enriched: EnrichedTool[]): string {
  const lines = [
    "<!-- Generated from ai-tools.json + live metadata. Do not edit by hand. -->",
    "",
    "| Tool | Category | License | Platform | Status | Stars | Last push | Strength | Limitation | Note |",
    "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
  ];
  const sorted = [...enriched].sort((a, b) =>
    a.category.localeCompare(b.category) || a.tool.localeCompare(b.tool)
  );
  for (const t of sorted) {
    const toolCell = t.url ? `[${t.tool}](${t.url})` : t.tool;
    lines.push("| " + [
      toolCell,
      t.category,
      t.license,
      t.platform.join(", "),
      t.status,
      t.stars === null ? "" : String(t.stars),
      t.last_push_date ?? "",
      t.strength,
      t.limitation,
      t.note,
    ].map(escapeCell).join(" | ") + " |");
  }
  lines.push("");
  return lines.join("\n");
}

async function readJson<T>(path: string): Promise<T> {
  return JSON.parse(await Deno.readTextFile(path));
}

async function readOptionalText(path: string): Promise<string | null> {
  try {
    return await Deno.readTextFile(path);
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) return null;
    throw error;
  }
}

export async function generateOutputs(): Promise<{ data: string; staticMd: string }> {
  const curatedText = await Deno.readTextFile(curatedPath);
  const tools = JSON.parse(curatedText) as ToolEntry[];
  if (!Array.isArray(tools)) throw new Error(`${curatedPath} must be a JSON array`);
  const categories = await readJson<{ id: string; description: string }[]>(categoriesPath);
  const errors = validateTools(tools, new Set(categories.map((c) => c.id)));
  if (errors.length > 0) {
    throw new Error(`ai-tools validation failed:\n  - ${errors.join("\n  - ")}`);
  }

  const repoLiveText = await readOptionalText(repoLivePath);
  const repoLive = repoLiveText
    ? (JSON.parse(repoLiveText) as { repositories: Record<string, LiveRepo> }).repositories
    : {};
  const toolsLiveText = await readOptionalText(livePath);
  const toolsLive = toolsLiveText ? JSON.parse(toolsLiveText) as ToolsLiveFile : null;
  const checkedOn = toolsLive?.checked_on ??
    (repoLiveText ? (JSON.parse(repoLiveText) as { checked_on?: string }).checked_on ?? null : null);

  const enriched = enrichTools(tools, repoLive, toolsLive, new Date());
  const sourceHash = await sha256Hex(
    [curatedText, repoLiveText ?? "", toolsLiveText ?? ""].join("\n"),
  );
  return {
    data: buildDataPayload(enriched, categories, checkedOn, sourceHash),
    staticMd: buildStaticMarkdown(enriched),
  };
}

if (import.meta.main) {
  const checkOnly = Deno.args.includes("--check");
  const { data, staticMd } = await generateOutputs();
  const outputs: Record<string, string> = {
    [dataOutPath]: data,
    [staticOutPath]: staticMd,
  };
  if (checkOnly) {
    const stale: string[] = [];
    for (const [path, expected] of Object.entries(outputs)) {
      const actual = await readOptionalText(path);
      if (actual !== expected) stale.push(path);
    }
    if (stale.length > 0) {
      console.error(
        `Stale or missing ai-tools artifact(s):\n  - ${stale.join("\n  - ")}\n` +
          "Run: deno run --allow-read --allow-write scripts/ai-tools-build.ts",
      );
      Deno.exit(1);
    }
    console.log("ai-tools artifacts are up to date.");
  } else {
    for (const [path, content] of Object.entries(outputs)) {
      if (await readOptionalText(path) === content) {
        console.log(`${path} unchanged`);
      } else {
        await Deno.writeTextFile(path, content);
        console.log(`Wrote ${path}`);
      }
    }
  }
}
