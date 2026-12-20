// Weekly live-metadata refresh for the AI Tools appendix.
//
// For every GitHub-backed tool in appendices/ai-tools.json that is NOT already
// covered by sources/github/agentic-repos-github.json, fetch stars/forks/pushed_at/
// archived from the GitHub API. For non-GitHub tool URLs, record an HTTP status
// check. Results go to appendices/ai-tools-github.json (volatile; do not hand-edit).
//
// Usage:
//   GITHUB_TOKEN=... deno run --allow-read --allow-write --allow-net --allow-env=GITHUB_TOKEN \
//     scripts/ai-tools-refresh.ts [--report /path/report.md]

export {};

const curatedPath = "appendices/ai-tools.json";
const repoLivePath = "sources/github/agentic-repos-github.json";
const outPath = "appendices/ai-tools-github.json";

type Tool = { tool: string; url: string | null; github: string | null };
type LiveRepo = {
  stars: number | null;
  forks: number | null;
  pushed_at: string | null;
  archived: boolean | null;
  status: "ok" | "missing";
};

const token = Deno.env.get("GITHUB_TOKEN");
if (!token) {
  console.error("GITHUB_TOKEN is required");
  Deno.exit(1);
}

const tools = JSON.parse(await Deno.readTextFile(curatedPath)) as Tool[];
let covered = new Set<string>();
try {
  const repoLive = JSON.parse(await Deno.readTextFile(repoLivePath));
  covered = new Set(Object.keys(repoLive.repositories ?? {}));
} catch (error) {
  if (!(error instanceof Deno.errors.NotFound)) throw error;
}

const toFetch = [...new Set(
  tools.map((t) => t.github).filter((g): g is string => !!g && !covered.has(g)),
)].sort();
const urlsToCheck = [...new Set(
  tools.map((t) => t.url).filter((u): u is string => !!u && !u.includes("github.com/")),
)].sort();

const headers = {
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
  "User-Agent": "ai-tools-refresh",
};

const repositories: Record<string, LiveRepo> = {};
const failures: string[] = [];

// Small concurrency pool to stay friendly to the API.
async function pool<T>(items: T[], size: number, fn: (item: T) => Promise<void>) {
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, async () => {
    while (i < items.length) {
      const item = items[i++];
      await fn(item);
    }
  }));
}

await pool(toFetch, 4, async (fullName) => {
  try {
    const res = await fetch(`https://api.github.com/repos/${fullName}`, { headers });
    if (res.status === 404) {
      repositories[fullName] = {
        stars: null, forks: null, pushed_at: null, archived: null, status: "missing",
      };
      return;
    }
    if (!res.ok) {
      failures.push(`${fullName}: HTTP ${res.status}`);
      return;
    }
    const body = await res.json();
    repositories[fullName] = {
      stars: body.stargazers_count ?? null,
      forks: body.forks_count ?? null,
      pushed_at: body.pushed_at ?? null,
      archived: body.archived ?? null,
      status: "ok",
    };
  } catch (error) {
    failures.push(`${fullName}: ${error}`);
  }
});

const urls: Record<string, { status: number | null; ok: boolean }> = {};
await pool(urlsToCheck, 4, async (url) => {
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(20000),
      headers: { "User-Agent": "ai-tools-url-check" },
    });
    await res.body?.cancel();
    urls[url] = { status: res.status, ok: res.status < 400 };
  } catch {
    urls[url] = { status: null, ok: false };
  }
});

const checkedOn = new Date().toISOString().slice(0, 10);
await Deno.writeTextFile(
  outPath,
  JSON.stringify({ checked_on: checkedOn, repositories, urls }, null, 2) + "\n",
);
console.log(
  `Wrote ${outPath}: ${Object.keys(repositories).length} repos ` +
    `(${toFetch.length} requested), ${Object.keys(urls).length} URL checks, ` +
    `${failures.length} failures`,
);

const reportIdx = Deno.args.indexOf("--report");
if (reportIdx >= 0 && Deno.args[reportIdx + 1]) {
  const quietCutoff = new Date(Date.now() - 180 * 86400000).toISOString();
  const quiet = Object.entries(repositories)
    .filter(([, r]) => r.pushed_at && r.pushed_at < quietCutoff && !r.archived)
    .map(([name]) => name);
  const archived = Object.entries(repositories).filter(([, r]) => r.archived).map(([n]) => n);
  const missing = Object.entries(repositories).filter(([, r]) => r.status === "missing").map(([n]) => n);
  const badUrls = Object.entries(urls).filter(([, u]) => !u.ok).map(([u]) => u);
  const lines = [
    "## AI Tools live metadata",
    "",
    `- Checked on: ${checkedOn}`,
    `- Repos refreshed: ${Object.keys(repositories).length} (${covered.size} already covered by the repo metadata refresh)`,
    `- Archived: ${archived.length ? archived.join(", ") : "none"}`,
    `- Missing (404): ${missing.length ? missing.join(", ") : "none"}`,
    `- Quiet (>180 days without a push): ${quiet.length ? quiet.join(", ") : "none"}`,
    `- URLs failing: ${badUrls.length ? badUrls.join(", ") : "none"}`,
    `- Fetch failures (not written; kept previous data): ${failures.length ? failures.join("; ") : "none"}`,
    "",
  ];
  await Deno.writeTextFile(Deno.args[reportIdx + 1], lines.join("\n"));
}
