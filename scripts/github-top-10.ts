import { renderRepositoryList, toRepositories } from "./github-repo-list.ts";
import { loadMergedRepositories } from "./agentic-repos-live.ts";

const outputPath = "digest/_github_top_10_repo.qmd";

// Curated index merged with the weekly GitHub metadata, so star counts are current.
const { repositories: merged, sourceText, checkedOn } = loadMergedRepositories();

const hashBytes = await crypto.subtle.digest(
  "SHA-256",
  new TextEncoder().encode(sourceText),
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
  // Repositories GitHub can no longer find stay in the index for review but aren't ranked.
  const repositories = toRepositories(merged).filter((repo) => repo.github_status !== "missing");
  repositories.sort((a, b) => {
    const stars = b.stars - a.stars;
    if (stars !== 0) return stars;
    const aName = a.full_name;
    const bName = b.full_name;
    return aName < bName ? -1 : aName > bName ? 1 : 0;
  });

  const index = "[agentic repositories index](../sources/github/agentic-repos-index.json)";
  const metadata = "[GitHub metadata](../sources/github/agentic-repos-github.json)";
  const introduction = checkedOn
    ? `This ranking uses star counts from the weekly ${metadata} refresh, last checked on ${checkedOn}. ` +
      `Repositories added to the ${index} since then use the count recorded when they were added. ` +
      "Repositories GitHub can no longer find are left out."
    : `This ranking uses the star counts recorded in the ${index}. Counts are a snapshot and may differ from GitHub.`;

  const output = renderRepositoryList(
    repositories,
    "Top 10 GitHub Repositories by Stars",
    marker,
    introduction,
  );
  Deno.writeTextFileSync(outputPath, output);
  console.log(`Updated ${outputPath} from the GitHub repository index`);
}
