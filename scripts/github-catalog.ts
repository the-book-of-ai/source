// Generates digest/github-catalog.qmd from the merged agentic repos index.
//
// The page provides:
//   - Provenance metadata and links to the downloadable dist artifacts
//   - An interactive root (#github-catalog-app) hydrated by digest/github-catalog.js
//   - A <noscript> fallback listing all repositories grouped by category
//
// Usage:
//   deno run --allow-read --allow-write scripts/github-catalog.ts

import {
  type CategoryDefinition,
  loadCatalogData,
  type MergedRepository,
} from "./agentic-repos-live.ts";
import { sortCatalogRepositories } from "./github-dist.ts";

const outputPath = "digest/github-catalog.qmd";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderCatalogQmd(
  repositories: MergedRepository[],
  categories: CategoryDefinition[],
  sourceHash: string,
  checkedOn: string | null,
): string {
  const marker = `<!-- GitHub repository catalog SHA-256: ${sourceHash} -->`;
  const sorted = sortCatalogRepositories(repositories);
  const available = sorted.filter((r) => r.github_status !== "missing");
  const missingCount = sorted.length - available.length;

  const byCategory = new Map<string, MergedRepository[]>();
  for (const cat of categories) byCategory.set(cat.id, []);
  for (const repo of available) {
    for (const cat of repo.category) {
      const list = byCategory.get(cat);
      if (list) list.push(repo);
      else byCategory.set(cat, [repo]);
    }
  }

  const provenance = checkedOn
    ? `Covering **${available.toLocaleString("en-US")}** active repositories` +
      (missingCount > 0 ? ` (${missingCount} marked unavailable on GitHub)` : "") +
      `. Star counts, push dates, and archive flags come from the weekly ` +
      `[GitHub metadata](../sources/github/agentic-repos-github.json) refresh (last checked **${checkedOn}**); ` +
      `entries added since then use the snapshot recorded in the ` +
      `[curated index](../sources/github/agentic-repos-index.json).`
    : `Covering **${available.toLocaleString("en-US")}** repositories from the ` +
      `[curated index](../sources/github/agentic-repos-index.json).`;

  const noscriptSections: string[] = [];
  for (const cat of categories) {
    const items = byCategory.get(cat.id) ?? [];
    if (items.length === 0) continue;
    const rows = items.map((r) => {
      const desc = r.description ? ` — ${escapeHtml(r.description)}` : "";
      const meta = [
        `${r.stars.toLocaleString("en-US")} stars`,
        r.language ? escapeHtml(r.language) : null,
        r.license ? escapeHtml(r.license) : null,
      ].filter(Boolean).join(", ");
      return `<li><a href="${escapeHtml(r.url)}"><strong>${escapeHtml(r.full_name)}</strong></a> (${meta})${desc}</li>`;
    }).join("\n");
    noscriptSections.push(
      `<details>\n<summary><strong>${escapeHtml(cat.id)}</strong> (${items.length}) — ${escapeHtml(cat.description)}</summary>\n<ul>\n${rows}\n</ul>\n</details>`,
    );
  }

  const lines = [
    "---",
    'title: "GitHub Repositories Catalog"',
    "page-layout: full",
    "toc: false",
    "---",
    "",
    marker,
    "",
    provenance,
    "",
    "Downloadable artifacts: " +
      "[JSONL](../sources/github/dist/agentic-repos.jsonl) · " +
      "[Envelope JSON](../sources/github/dist/agentic-repos-dist.json) · " +
      "[Catalog JSON](../sources/github/dist/github-catalog.json).",
    "",
    "```{=html}",
    '<link rel="stylesheet" href="github-catalog.css">',
    '<div id="github-catalog-app" class="gc-app"',
    '     data-catalog-url="../sources/github/dist/github-catalog.json"',
    '     data-search-url="../sources/github/dist/github-catalog-search.json">',
    '  <p class="gc-loading">Loading catalog…</p>',
    "</div>",
    '<script src="github-catalog.js" defer></script>',
    "<noscript>",
    "  <p>JavaScript is disabled. Showing all active repositories grouped by category:</p>",
    ...noscriptSections,
    "</noscript>",
    "```",
    "",
  ];
  return lines.join("\n");
}

if (import.meta.main) {
  const { repositories, categories, checkedOn, sourceHash } = await loadCatalogData();
  const marker = `<!-- GitHub repository catalog SHA-256: ${sourceHash} -->`;

  let previous: string | undefined;
  try {
    previous = Deno.readTextFileSync(outputPath);
  } catch (error) {
    if (!(error instanceof Deno.errors.NotFound)) throw error;
  }

  if (previous?.includes(marker)) {
    console.log(`${outputPath} unchanged`);
  } else {
    const output = renderCatalogQmd(repositories, categories, sourceHash, checkedOn);
    Deno.writeTextFileSync(outputPath, output);
    console.log(`Updated ${outputPath} from the GitHub repository index`);
  }
}
