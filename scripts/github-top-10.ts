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
  const parsed: unknown = JSON.parse(indexText);
  if (!Array.isArray(parsed)) {
    throw new Error("The GitHub repository index must be an array");
  }
  const repositories = parsed.map((entry, index) => {
    if (
      typeof entry !== "object" || entry === null || Array.isArray(entry) ||
      typeof entry.full_name !== "string" || !entry.full_name ||
      typeof entry.url !== "string" || !entry.url ||
      typeof entry.stars !== "number" || !Number.isSafeInteger(entry.stars) ||
      entry.stars < 0
    ) {
      throw new Error(`Invalid repository or star count at index ${index}`);
    }
    return {
      ...entry,
      full_name: entry.full_name,
      url: entry.url,
      stars: entry.stars,
    };
  });
  repositories.sort((a, b) => {
    const stars = b.stars - a.stars;
    if (stars !== 0) return stars;
    const aName = a.full_name;
    const bName = b.full_name;
    return aName < bName ? -1 : aName > bName ? 1 : 0;
  });

  const metadataFields: [string, string][] = [
    ["stars", "Stars"],
    ["language", "Language"],
    ["license", "License"],
    ["repo_creation_date", "Repository created"],
    ["date_found", "Date found"],
    ["source_post_url", "Source post"],
    ["source_note", "Source note"],
    ["issue_url", "Issue"],
    ["issue_note", "Issue note"],
    ["labels", "Labels"],
  ];
  const paragraphs: [string, string][] = [
    ["description", "Description"],
    ["summary", "Summary"],
    ["novel", "Novel"],
    ["strength", "Strength"],
  ];
  const knownFields = new Set([
    "full_name",
    "url",
    ...metadataFields.map(([key]) => key),
    ...paragraphs.map(([key]) => key),
  ]);
  const lines = [
    "# Top 10 GitHub Repositories by Stars {.unnumbered}",
    "",
    marker,
    "",
    "This ranking uses the star counts recorded in the [agentic repositories index](../sources/github/agentic-repos-index.json). Counts are a snapshot and may differ from GitHub.",
    "",
  ];
  for (const [index, repo] of repositories.slice(0, 10).entries()) {
    lines.push(
      '::: {.callout-note collapse="true"}',
      `## ${index + 1}. [${repo.full_name}](${repo.url})`,
      "",
    );
    if ("description" in repo) {
      lines.push(`**Description:** ${formatValue(repo.description)}`, "");
    }
    for (const [key, label] of metadataFields) {
      if (key in repo) {
        const value = key === "stars"
          ? repo.stars.toLocaleString("en-US")
          : formatValue(repo[key]);
        lines.push(`- **${label}:** ${value}`);
      }
    }
    for (const [key, value] of Object.entries(repo)) {
      if (!knownFields.has(key)) {
        lines.push(`- **${key}:** ${formatValue(value)}`);
      }
    }
    for (const [key, label] of paragraphs.slice(1)) {
      if (key in repo) {
        lines.push("", `**${label}:** ${formatValue(repo[key])}`);
      }
    }
    lines.push(":::", "");
  }
  Deno.writeTextFileSync(outputPath, lines.join("\n"));
  console.log(`Updated ${outputPath} from the GitHub repository index`);
}

function formatValue(value: unknown): string {
  if (value === null) return "Not provided";
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  if (Array.isArray(value)) return value.map(formatValue).join(", ");
  return JSON.stringify(value);
}
