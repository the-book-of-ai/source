import {
  buildStaticMarkdown,
  deriveStatus,
  enrichTools,
  type ToolEntry,
  validateTools,
} from "./ai-tools-build.ts";

const NOW = new Date("2026-12-19T00:00:00Z");

function tool(overrides: Partial<ToolEntry> = {}): ToolEntry {
  return {
    tool: "Example",
    url: "https://github.com/acme/example",
    category: "agent-coding",
    license: "MIT",
    platform: ["CLI"],
    strength: "Does things",
    limitation: "Some limits",
    note: "",
    github: "acme/example",
    ...overrides,
  };
}

Deno.test("deriveStatus: missing wins over everything", () => {
  const status = deriveStatus(tool(), { status: "missing", archived: true }, null, NOW);
  if (status !== "missing") throw new Error(`got ${status}`);
});

Deno.test("deriveStatus: archived beats prerelease", () => {
  const status = deriveStatus(tool({ prerelease: true }), { status: "ok", archived: true }, null, NOW);
  if (status !== "archived") throw new Error(`got ${status}`);
});

Deno.test("deriveStatus: prerelease beats quiet", () => {
  const status = deriveStatus(
    tool({ prerelease: true }),
    { status: "ok", archived: false, pushed_at: "2025-01-01T00:00:00Z" },
    null,
    NOW,
  );
  if (status !== "prerelease") throw new Error(`got ${status}`);
});

Deno.test("deriveStatus: quiet after 180 days without a push", () => {
  const status = deriveStatus(
    tool(),
    { status: "ok", archived: false, pushed_at: "2026-01-01T00:00:00Z" },
    null,
    NOW,
  );
  if (status !== "quiet") throw new Error(`got ${status}`);
});

Deno.test("deriveStatus: active with recent push, unknown without metadata", () => {
  const active = deriveStatus(
    tool(),
    { status: "ok", archived: false, pushed_at: "2026-12-01T00:00:00Z" },
    null,
    NOW,
  );
  if (active !== "active") throw new Error(`got ${active}`);
  const unknown = deriveStatus(tool({ github: null, url: null }), undefined, null, NOW);
  if (unknown !== "unknown") throw new Error(`got ${unknown}`);
});

Deno.test("deriveStatus: failing non-GitHub URL marks missing", () => {
  const status = deriveStatus(tool({ github: null, url: "https://example.com" }), undefined, false, NOW);
  if (status !== "missing") throw new Error(`got ${status}`);
});

Deno.test("enrichTools prefers repo-refresh metadata and falls back to tools-live metadata", () => {
  const tools = [tool(), tool({ tool: "Other", github: "acme/other" })];
  const repoLive = { "acme/example": { stars: 100, pushed_at: "2026-12-10T00:00:00Z", archived: false, status: "ok" } };
  const toolsLive = {
    checked_on: "2026-12-19",
    repositories: { "acme/other": { stars: 7, pushed_at: "2026-12-11T00:00:00Z", archived: false, status: "ok" as const } },
    urls: {},
  };
  const enriched = enrichTools(tools, repoLive, toolsLive, NOW);
  if (enriched[0].stars !== 100 || enriched[1].stars !== 7) {
    throw new Error(`unexpected stars: ${enriched[0].stars}, ${enriched[1].stars}`);
  }
  if (enriched[0].status !== "active" || enriched[1].status !== "active") {
    throw new Error("expected both active");
  }
});

Deno.test("enrichTools reads last_push_date from repo-refresh style records", () => {
  const repoLive = {
    "acme/example": { stars: 3, last_push_date: "2026-12-10", archived: false, status: "ok" },
  };
  const [e] = enrichTools([tool()], repoLive, null, NOW);
  if (e.last_push_date !== "2026-12-10") throw new Error(`got ${e.last_push_date}`);
  if (e.status !== "active") throw new Error(`got ${e.status}`);
  const [q] = enrichTools([tool()], {
    "acme/example": { stars: 3, last_push_date: "2025-01-01", archived: false, status: "ok" },
  }, null, NOW);
  if (q.status !== "quiet") throw new Error(`got ${q.status}`);
});

Deno.test("validateTools rejects unknown categories and duplicates", () => {
  const valid = new Set(["agent-coding"]);
  const errors = validateTools(
    [tool(), tool({ category: "not-a-category" })],
    valid,
  );
  if (!errors.some((e) => e.includes("not-a-category"))) {
    throw new Error(`expected category error, got: ${errors.join("; ")}`);
  }
  if (!errors.some((e) => e.includes("duplicate"))) {
    throw new Error(`expected duplicate error, got: ${errors.join("; ")}`);
  }
});

Deno.test("buildStaticMarkdown escapes pipes and includes status/stars columns", () => {
  const enriched = enrichTools(
    [tool({ strength: "a|b", note: "line1\nline2" })],
    { "acme/example": { stars: 5, pushed_at: "2026-12-10T00:00:00Z", archived: false, status: "ok" } },
    null,
    NOW,
  );
  const md = buildStaticMarkdown(enriched);
  if (!md.includes("a\\|b")) throw new Error("pipe not escaped");
  if (md.includes("line1\nline2")) throw new Error("newline not flattened");
  if (!md.includes("| active | 5 | 2026-12-10")) {
    throw new Error(`missing status/stars/push cells:\n${md}`);
  }
});
