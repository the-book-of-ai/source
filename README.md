<div align="center">
<img src="/assets/images/Book-Cover-Banner.jpg" alt="The Book of AI Banner"/>
</div>

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24838274.svg)](https://doi.org/10.5281/zenodo.24838274)

# The Book of AI

## Mapping the Artificial Intelligence landscape for agentic engineering.

> See how deep the rabbit hole goes: a practical guide to agentic engineering and building your own stack for agentic systems.

---

> “As AI continues to spread through your lives, you will find that controlling the models you use gradually transforms from an issue of Free Speech into an issue of Free Thought. AI will be the lens through which you see the world, not just a tool for getting things done. The fight for the ability to shape that lens yourself is nothing less than the fight for the humanity in you.” ~Philipp Emanuel Weidmann (p-e-w)

> "GPU sovereignty is the new second amendment" ~DHH

> "Not all benchmarks lie, but all liars benchmark"

---

## Objective

***Be the Oracle of AI, specifically for agentic engineering, providing the knowledge to create a toolkit for LLM sovereignty.***

- The mission is to capture sources & resources for agentic engineering.
- Capture the cross-pollination that is happening everyday in the AI landscape.

## Start Here (What's Ready Now)

| If you want to...                                               | Go to                                                                                                  |
|:----------------------------------------------------------------|:-------------------------------------------------------------------------------------------------------|
| View a curated list of Youtube videos about agentic engineering | [YouTube Feed](https://the-book-of-ai.github.io/youtube-feed-dashboard-ai/)                            |
| View AI News Dashboard                                          | [AI News Dashboard](https://the-book-of-ai.github.io/ai-news-dashboard/)                               |
| Look up terms and concepts                                      | [Glossary](https://the-book-of-ai.github.io/source/appendices/glossary.html)                           |
| Catch up on recent shifts in the landscape                      | [Monthly Digest](https://the-book-of-ai.github.io/source/digest/digest_index.html)                     |
| Chapter 3: Running a Model {rough draft}                        | [Chapter 3: Running a Model](https://the-book-of-ai.github.io/source/chapters/03-running-a-model.html) |
| AI Sources Directory {continues update}                         | [AI Sources Directory](https://the-book-of-ai.github.io/source/appendices/ai-sources-directory.html)   |

## :construction: *This book is currently under heavy construction.* :construction:

> [!CAUTION]
> Still a pupa. One day, it will go through metamorphosis and become something spectacular!
> The framework is there, but the content is still being written. The book is a work in progress, and many chapters are still in the early stages of development. Some chapters are just outlines, while others are rough drafts or under review. The goal is to provide a comprehensive resource for understanding and navigating the rapidly evolving landscape of AI and agentic engineering.

### :fountain_pen: _Laying the foundation._ :fountain_pen:

:book: [Read The Book of AI online](https://the-book-of-ai.github.io/source)

- :books: [Chapter Overview](https://the-book-of-ai.github.io/source/appendices/chapter-structure.html)

#### Notes

> [!WARNING]
> *Currently PDF & EPUB are disabled as render output to keep updates fast.*

---

## :snail: Book Progress

### Current Focus

> [!NOTE]
> Taking a step back and thinking about the bigger picture for the book.

- [ ] Cleaning up GitHub repo's index for agentic ai.

### Status chart

| Chapters                          | Title                    | Status   | State          |
|-----------------------------------|--------------------------|----------|----------------|
| Index                             | Main page                | revising | :red_circle:   |
| Chapter 1                         | Introduction             | notes    | :red_circle:   |
| Chapter 2                         | Models                   | draft    | :red_circle:   |
| Chapter 3                         | Running local models     | draft    | :red_circle:   |
| Chapter 4                         | Agents and Harnesses     | draft    | :red_circle:   |
| Chapter 5                         | Building a working stack | notes    | :red_circle:   |
| Chapter 7                         | Resources                | review   | :red_circle:   |
| Appendix-Glossary                 | Glossary                 | revising | :red_circle:   |
| Appendix-AI-Tools                 | AI-Tools                 | draft    | :red_circle:   |
| Appendix-Prompt Engineering Notes | Prompt Engineering Notes | final    | :red_circle:   |
| Appendix-Digest Catalog           | Digest Catalog           | draft    | :red_circle:   |
| Appendix-Bibliography             | Bibliography             | draft    | :red_circle:   |
| Appendix-ai-sources-directory     | AI Sources Directory     | draft    | :green_circle: |

#### Status key

| Status      | Meaning                                      | Description                        |
|-------------|----------------------------------------------|------------------------------------|
| notes       | Scattered notes / outline only               | Pre-writing                        |
| outline     | Structured outline exists                    | Ready to start drafting            |
| rough draft | rough draft written                          | some Content is there but rough    |
| draft       | First full draft written                     | Content is there but needs editing |
| revising    | Actively editing / rewriting                 | Working on it                      |
| review      | Ready for feedback or self-review            | Polishing stage                    |
| final       | Considered done (may still get minor tweaks) | Chapter is solid                   |
| active      | Currently being worked on                    | Highlight current focus            |



## GitHub Repositories for Agentic Engineering

| File | Entries | What it's for | Who writes it |
|---|---|---|---|
| **`agentic-repos-index.json`**  | 1,878 | The curated index. One object per repo: description, categories, summary, date found, source post, labels, and so on. | Edited by hand |
| **`agentic-repos-categories.json`** | 24 categories | The list of allowed category ids (e.g. `ade`, `orchestration`) with a definition for each, plus renamed old ids. | Edited by hand, together with the schema's categories list |
| **`agentic-repos-index.schema.json`** | — | The JSON Schema for the index. Editors use it for autocomplete and checking. It can't check some rules (unique repo names, URL matching the repo name, licences, date ranges, old category names), so those live in `scripts/agentic-repos-validate.ts`. | Edited by hand when fields or categories change |
| **`agentic-repos-index.template.json`** | 1 blank entry | A blank entry with every field in the standard order, ready to copy into the index. | Edited by hand when fields change |
| **`agentic-repos-github.json`** | 1,878 repos (keyed by `owner/name`), `checked_on: 2026-12-20` | Star counts, forks, last push, archived flag, topics, moves and missing repos, fetched straight from GitHub. It's kept separate so the index only holds curated facts. | `scripts/agentic-repos-refresh.ts`, run by the `refresh-agentic-repos.yml` workflow every Monday at 06:00 UTC. Each run opens or updates a PR. Don't edit by hand. |

### Generated Files 

`sources/github/dist/`

All four are built by `scripts/github-dist.ts`. Each carries a `source_sha256` and `checked_on`, so you can see which index version it came from.

| File | Spec | What it's for |
|---|---|---|
| **`agentic-repos.jsonl`** | 1,878 lines | One merged repo per line (index + GitHub data), for bulk loading. |
| **`agentic-repos-dist.json`** | `{schema_version, source_sha256, checked_on, count, entries}` | The same data as the JSONL, wrapped in an envelope for download. |
| **`github-catalog.json`**  | `count`, `categories` (with per-category counts), `entries` | Compact fields for the searchable catalog page (`digest/github-catalog.qmd` + `github-catalog.js`), loaded when the page opens. |
| **`github-catalog-search.json`**  | `prose` + a tokenised word index | The long text fields and the search index. Loaded the first time someone types in the search box. |

## How the files connect

The index and the GitHub data are merged first (`agentic-repos-live.ts`), then everything else reads the merged result:

- `ai-tools-build.ts` also reads `agentic-repos-github.json` for the separate AI tools appendix.
- `validate-ai-tools.yml` re-runs the build with `--check`, so `dist/` must match the merged data, and it runs the scripts' tests.
- `github-top-10.ts` and `github-top-10-new.ts` generate the digest lists: top by stars and top by creation date.
- `github-catalog.ts` rebuilds `digest/github-catalog.qmd`, which loads the two catalog JSON files.

The validator, the schema, the template and the category list are meant to stay in step; the tests fail if they drift.


## Work with the source

The book is built with [Quarto](https://quarto.org/). Its chapters and appendices are Quarto Markdown (`.qmd`) files, and [_quarto.yml](_quarto.yml) defines the reading order and publishing settings.
With Quarto installed, run `quarto render` from the repository root to build the website. The generated site goes to `docs/`; make changes to the source files, not the generated output. Corrections and suggestions are welcome through [GitHub issues](https://github.com/the-book-of-ai/source/issues).

## Meta Resource References

- [Github emoji cheat sheet](https://github.com/ikatyang/emoji-cheat-sheet) -- for using emojis in markdown
- [Quarto website](https://quarto.org/) -- publishing and rendering engine for the book
- [Mermaid](https://mermaid.js.org/) -- create diagrams and visualizations using text and code
  - [Mermaid live editor](https://mermaid.live/) -- online editor for mermaid diagrams

## License

Unless otherwise noted, original content in this repository by the-book-of-ai is licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE). Please attribute it as “The Book of AI" and link to this repository and the license. Third-party materials, including research papers and images, are excluded and remain subject to their own terms.

## 📊 GitHub Stats

:stars: [GitHub Stargazers](https://github.com/the-book-of-ai/source/stargazers)

![Alt](https://repobeats.axiom.co/api/embed/a45c742cf7979dcff3ac7e99445bc37a05abb2d0.svg "Repobeats analytics image")
