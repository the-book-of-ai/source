export type Repository = Record<string, unknown> & {
  full_name: string;
  url: string;
  stars: number;
};

export function parseRepositories(indexText: string): Repository[] {
  const parsed: unknown = JSON.parse(indexText);
  if (!Array.isArray(parsed)) {
    throw new Error("The GitHub repository index must be an array");
  }
  return parsed.map((entry, index) => {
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
}

export function rankNewest(repositories: Repository[]): Repository[] {
  const dated = repositories.filter((repo) => {
    if (repo.repo_creation_date === null || repo.repo_creation_date === undefined ||
      repo.repo_creation_date === "") {
      console.warn(`Skipping ${repo.full_name}: repository creation date is missing`);
      return false;
    }
    const date = repo.repo_creation_date;
    if (
      typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date
    ) {
      throw new Error(`Invalid repository creation date for ${repo.full_name}: ${date}`);
    }
    return true;
  });
  return dated.sort((a, b) => {
    const date = String(b.repo_creation_date).localeCompare(String(a.repo_creation_date));
    if (date !== 0) return date;
    const stars = b.stars - a.stars;
    if (stars !== 0) return stars;
    return a.full_name < b.full_name ? -1 : a.full_name > b.full_name ? 1 : 0;
  });
}

export function renderRepositoryList(
  repositories: Repository[],
  title: string,
  marker: string,
  introduction: string,
): string {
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
    `# ${title} {.unnumbered}`,
    "",
    marker,
    "",
    introduction,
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
  return lines.join("\n");
}

function formatValue(value: unknown): string {
  if (value === null) return "Not provided";
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  if (Array.isArray(value)) return value.map(formatValue).join(", ");
  return JSON.stringify(value);
}
