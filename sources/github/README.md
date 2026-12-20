# Agentic repositories index

`agentic-repos-index.json` is a curated list of GitHub repositories for agentic engineering.
It feeds the digest's *Top 10 GitHub Repositories* and *10 Newest GitHub Repositories* pages,
and anyone can download it.

| File | Purpose |
| --- | --- |
| `agentic-repos-index.json` | The curated index: one object per repository. Edit this. |
| `agentic-repos-github.json` | Volatile GitHub metadata (stars, forks, last push, archived, topics, moves, missing repos). Generated weekly — don't edit by hand. |
| `agentic-repos-categories.json` | The allowed category ids, with definitions and renamed (alias) ids. |
| `agentic-repos-index.template.json` | A blank entry with every field in canonical order. |
| `agentic-repos-index.schema.json` | JSON Schema for editors and external consumers. |

## Check your change

Run from the repository root before opening a PR (CI runs the same check):

```sh
deno run --allow-read scripts/agentic-repos-validate.ts
```

Errors marked `(run with --fix)` are mechanical. Fix them all at once with:

```sh
deno run --allow-read --allow-write scripts/agentic-repos-validate.ts --fix
```

`--fix` maps renamed categories to their current ids, turns empty strings into `null`,
normalizes known licence spellings, fills missing optional fields, puts fields in canonical
order and formats the file (2-space JSON, final newline). It never writes curated prose
such as summaries. An empty category list becomes `miscellaneous`; other warnings do not
fail the check unless you pass `--strict`.

## Fields

Every entry has exactly these fields, in this order. Use `null` for "not known" and never an
empty string, except in the two `*_note` fields, where `""` means "no note".

| Field | Type | Rule |
| --- | --- | --- |
| `full_name` | string | GitHub `owner/repo`. Unique, compared case-insensitively. |
| `url` | string | `https://github.com/<full_name>` (case-insensitive). |
| `description` | string \| null | GitHub description; `null` if the repository has none. |
| `category` | string[] | One or more ids from `agentic-repos-categories.json`, no duplicates. Use `miscellaneous` when no existing category fits. |
| `stars` | integer ≥ 0 | Stargazer count when the entry was last updated. A snapshot: `0` means zero stars, not "unknown". |
| `language` | string \| null | GitHub primary language. |
| `license` | string \| null | See [Licences](#licences). |
| `date_found` | `YYYY-MM-DD` | When the repository was added to the index. Not in the future. |
| `source_post_url` | https URL \| null | Where the repository was discovered. |
| `source_note` | string | Note about the source, `""` if none. |
| `summary` | string | Required. What the project is and does, in plain sentences. |
| `novel` | string | Required. What is distinctive compared with similar projects, or that nothing is. |
| `strength` | string | Required. Why someone would pick it. |
| `issue_url` | URL \| null | Tracking issue `https://github.com/the-book-of-ai/source/issues/<n>`. |
| `issue_note` | string | Note about the tracking issue, `""` if none. |
| `repo_creation_date` | `YYYY-MM-DD` \| null | GitHub creation date. A date after `date_found` is a warning. |
| `labels` | string[] | The labels on the tracking issue, mirrored here. No duplicates. |

`stars`, `description`, `language`, `license` and `repo_creation_date` in this file are
the values recorded when the entry was added. The digest pages replace them with the current
values from `agentic-repos-github.json` (except that a specific licence here beats GitHub's
`NOASSERTION` or `null`).

## GitHub metadata refresh

`.github/workflows/refresh-agentic-repos.yml` runs every Monday (and on demand) and opens a
PR updating `agentic-repos-github.json` and the two digest lists. It also reports moved
repositories, missing ones (deleted, private or disabled), newly archived ones, repositories
with no push in 180+ days, and the largest star changes. Run it locally with:

```sh
GITHUB_TOKEN=$(gh auth token) deno run --allow-read --allow-write \
  --allow-net=api.github.com --allow-env=GITHUB_TOKEN \
  scripts/agentic-repos-refresh.ts --report refresh-report.md
```

Pass `--missing-only` to fetch only entries added since the last run. Any failed API request
aborts the run before anything is written. The workflow needs *Settings → Actions → General →
Allow GitHub Actions to create and approve pull requests* turned on to open the PR.

### Licences

| Value | Meaning |
| --- | --- |
| An SPDX expression, e.g. `MIT`, `Apache-2.0`, `MIT OR Apache-2.0` | The licence GitHub or the repository's LICENSE file identifies. Use `LicenseRef-<name>` for licences outside the [SPDX list](https://spdx.org/licenses/), e.g. `CC0-1.0 OR LicenseRef-OWFa-1.0`. |
| `"NOASSERTION"` | A licence file exists but GitHub cannot identify it (GitHub's API value; replaces `Other`). |
| `null` | No licence was found. Legally this means all rights reserved. |

## Categories

Ids are lowercase slugs. Each entry may have several. When a category is renamed, add the old
id to the new category's `aliases`: the validator then points at `--fix`, which rewrites old ids
(for example from an older scout prompt) to the new ones.

| If the repository mainly... | Use |
| --- | --- |
| publishes a fixed benchmark, leaderboard or dataset that scores models or agents | `benchmark` |
| helps you test your own agent's behaviour, tool use or trajectories | `agent-evaluation` |
| traces, monitors or debugs AI systems while they run | `observability-evaluation` |
| is an IDE or workspace built around coding agents | `ade` |
| coordinates several agents (swarms, teams, task boards) | `orchestration` |
| does not fit any existing category | `miscellaneous` |

The full list with definitions is in `agentic-repos-categories.json`. Adding a category means
adding it there and to the `category` enum in `agentic-repos-index.schema.json`, in the same
order; a test fails if the two disagree.
