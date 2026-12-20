import { rankNewest, renderRepositoryList, toRepositories } from "./github-repo-list.ts";
import { loadMergedRepositories } from "./agentic-repos-live.ts";

const outputPath = "digest/_github_top_10_new_repo.qmd";

// Curated index merged with the weekly GitHub metadata, so creation dates and stars are current.
const { repositories: merged, sourceText, checkedOn } = loadMergedRepositories();
// Repositories GitHub can no longer find stay in the index for review but aren't ranked.
const repositories = rankNewest(
  toRepositories(merged).filter((repo) => repo.github_status !== "missing"),
);
if (repositories.length < 10) {
  throw new Error("Expected at least 10 repositories with creation dates in the index");
}

const hashBytes = await crypto.subtle.digest(
  "SHA-256",
  new TextEncoder().encode(sourceText),
);
const hash = Array.from(new Uint8Array(hashBytes), (byte) =>
  byte.toString(16).padStart(2, "0")
).join("");

const index = "[agentic repositories index](../sources/github/agentic-repos-index.json)";
const metadata = "[GitHub metadata](../sources/github/agentic-repos-github.json)";
const introduction = checkedOn
  ? `These repositories are ranked by creation date in the ${index}, newest first. ` +
    `Star counts break ties on the same date; they come from the weekly ${metadata} refresh, ` +
    `last checked on ${checkedOn}, or from when the repository was added if it was added since.`
  : `These repositories are ranked by creation date in the ${index}, newest first. ` +
    "Star counts break ties on the same date and are snapshots that may differ from GitHub.";

const output = renderRepositoryList(
  repositories,
  "10 Newest GitHub Repositories",
  `<!-- GitHub repository index SHA-256: ${hash} -->`,
  introduction,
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
  console.log(`Updated ${outputPath} from the GitHub repository index`);
}
