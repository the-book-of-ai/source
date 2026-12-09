import { parseRepositories, rankNewest, renderRepositoryList } from "./github-repo-list.ts";

const sourcePath = "sources/github/agentic-repos-index.json";
const outputPath = "digest/_github_top_10_new_repo.qmd";
const indexText = Deno.readTextFileSync(sourcePath);
const repositories = rankNewest(parseRepositories(indexText));
if (repositories.length < 10) {
  throw new Error(`Expected at least 10 repositories with creation dates in ${sourcePath}`);
}

const hashBytes = await crypto.subtle.digest(
  "SHA-256",
  new TextEncoder().encode(indexText),
);
const hash = Array.from(new Uint8Array(hashBytes), (byte) =>
  byte.toString(16).padStart(2, "0")
).join("");
const output = renderRepositoryList(
  repositories,
  "10 Newest GitHub Repositories",
  `<!-- GitHub repository index SHA-256: ${hash} -->`,
  "These repositories are ranked by creation date in the [agentic repositories index](../sources/github/agentic-repos-index.json), newest first. Star counts break ties on the same date and are snapshots that may differ from GitHub.",
);

let previous: string | undefined;
try {
  previous = Deno.readTextFileSync(outputPath);
} catch (error) {
  if (!(error instanceof Deno.errors.NotFound)) throw error;
}
if (previous === output) {
  console.log(`${outputPath} unchanged`);
} else {
  Deno.writeTextFileSync(outputPath, output);
  console.log(`Updated ${outputPath} from ${sourcePath}`);
}
