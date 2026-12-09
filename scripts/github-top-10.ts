import { parseRepositories, renderRepositoryList } from "./github-repo-list.ts";

// Prefer the published index; a fresh checkout may not have its generated copy.
const generatedIndexPath = "docs/sources/github/agentic-repos-index.json";
const sourceIndexPath = "sources/github/agentic-repos-index.json";
const outputPath = "digest/_github_top_10_repo.qmd";

let indexText: string;
try {
  indexText = Deno.readTextFileSync(generatedIndexPath);
} catch (error) {
  if (!(error instanceof Deno.errors.NotFound)) throw error;
  console.warn(`${generatedIndexPath} not found; using ${sourceIndexPath}`);
  indexText = Deno.readTextFileSync(sourceIndexPath);
}

const hashBytes = await crypto.subtle.digest(
  "SHA-256",
  new TextEncoder().encode(indexText),
);
const hash = Array.from(new Uint8Array(hashBytes), (byte) =>
  byte.toString(16).padStart(2, "0")
).join("");
const marker = `<!-- GitHub repository index SHA-256: ${hash} -->`;

let previous: string | undefined;
try {
  previous = Deno.readTextFileSync(outputPath);
} catch (error) {
  if (!(error instanceof Deno.errors.NotFound)) throw error;
}
if (previous?.includes(marker)) {
  console.log(`${outputPath} unchanged`);
} else {
  const repositories = parseRepositories(indexText);
  repositories.sort((a, b) => {
    const stars = b.stars - a.stars;
    if (stars !== 0) return stars;
    const aName = a.full_name;
    const bName = b.full_name;
    return aName < bName ? -1 : aName > bName ? 1 : 0;
  });

  const output = renderRepositoryList(
    repositories,
    "Top 10 GitHub Repositories by Stars",
    marker,
    "This ranking uses the star counts recorded in the [agentic repositories index](../sources/github/agentic-repos-index.json). Counts are a snapshot and may differ from GitHub.",
  );
  Deno.writeTextFileSync(outputPath, output);
  console.log(`Updated ${outputPath} from the GitHub repository index`);
}
