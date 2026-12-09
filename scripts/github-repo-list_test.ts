import { rankNewest, renderRepositoryList, type Repository } from "./github-repo-list.ts";

function repo(name: string, date: string | null, stars: number): Repository {
  return {
    full_name: name,
    url: `https://github.com/${name}`,
    stars,
    repo_creation_date: date,
  };
}

Deno.test("newest repositories sort by creation date, stars, then name", () => {
  const ranked = rankNewest([
    repo("owner/older", "2026-01-01", 1000),
    repo("owner/z", "2026-01-02", 5),
    repo("owner/a", "2026-01-02", 5),
    repo("owner/popular", "2026-01-02", 20),
    repo("owner/unknown", null, 9999),
  ]);
  const names = ranked.map((entry) => entry.full_name).join(",");
  if (names !== "owner/popular,owner/a,owner/z,owner/older") {
    throw new Error(`Unexpected ranking: ${names}`);
  }
});

Deno.test("invalid creation dates fail rather than producing a misleading ranking", () => {
  for (const date of ["2026-02-30", "not-a-date"]) {
    let failed = false;
    try {
      rankNewest([repo("owner/repo", date, 1)]);
    } catch (error) {
      if (!(error instanceof Error) || !error.message.includes("Invalid repository creation date")) {
        throw error;
      }
      failed = true;
    }
    if (!failed) throw new Error(`Expected invalid date to fail: ${date}`);
  }
});

Deno.test("rendering includes only ten ranked callouts and their details", () => {
  const repositories = Array.from({ length: 11 }, (_, i) =>
    ({ ...repo(`owner/repo${i}`, "2026-12-01", i), description: `Description ${i}` })
  );
  const output = renderRepositoryList(repositories, "New repositories", "<!-- test -->", "Intro");
  if (
    (output.match(/::: \{\.callout-note/g) ?? []).length !== 10 ||
    !output.includes("## 1. [owner/repo0](https://github.com/owner/repo0)") ||
    !output.includes("**Description:** Description 0") ||
    !output.includes("- **Repository created:** 2026-12-01") ||
    output.includes("owner/repo10")
  ) {
    throw new Error("Repository callouts are missing details or include more than ten entries");
  }
});
