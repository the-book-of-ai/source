---
name: GitHub-Index
description: Use when searching GitHub for agentic-engineering repos to add to the index, separating real projects from star-farmed spam/clones and bucketing zero-star repos and forks to prevent false negatives.
---

# GitHub-Index: Search & Signal-Filtering Rules

Use this workflow to discover real, net-new agentic-engineering repositories on GitHub while filtering out star-farmed spam/clones and preventing false negatives on legitimate zero-star repos and meaningful forks.

## 1. Pre-flight Deduplication
1. Load the current index from `main` (`sources/github/agentic-repos-index.json`) and build a lowercase `full_name` set. Never rely solely on a stale local copy.
2. Check open index PRs so you do not duplicate repos already queued for merge.

## 2. Multi-Angle Query Strategy
Run targeted GitHub Search Repositories queries (`search_repositories`) over a rolling date window (for daily runs, the last 1–3 days; for weekly/sample runs, 7 days):
- **Topics & keywords** covering core agentic-engineering areas:
  - `topic:mcp`, `"mcp server" in:name,description,topics`
  - `topic:coding-agent`, `"coding agent" in:name,description`
  - `"agent harness" in:name,description,topics`
  - `topic:agent-skills`, `"agent skills" in:name,description,topics`
  - `"agent memory" in:name,description,topics`
  - `"claude code" in:name,description,topics`, `codex agent in:name,description,topics`, `openclaw in:name,description,topics`
  - `topic:ai-agents`
- **Include forks explicitly:** Add `fork:true` to queries because GitHub Search hides forks by default.
- **Avoid star-sort blind spots:** Star-sorted queries (`sort:stars`) push zero-star repos and forks off page 1. Pair star-sorted queries with either a `stars:0` / `sort:updated` slice or a dedicated pass on high-signal niche queries (`agent-harness`, `agent-memory`, `agent-skills`, `coding-agent`) so brand-new tools still surface.
- Dedupe all results across queries by lowercase `full_name`.

## 3. Separating Noise from Signal (Hard Exclusions)
Classify in this order so every candidate lands in exactly one bucket:

1. **Already indexed:** Matches `full_name` (case-insensitive) in `main`'s index or an open index PR. Drop and count.
2. **Empty / stub repos:** Drop if `size == 0`, no README, or only boilerplate/license files.
3. **Star-farmed spam & look-alike clone rings:** Drop (logging count and examples) when a non-fork repo hits **2 or more** of these signals:
   - Reuses a well-known project's slug/name (e.g., `openhands`, `swe-agent`, `plandex`, `mcp-cli`, `opencode-ai`) under an unrelated personal account.
   - Brand-new repo (<7 days old) with high stars (`>= 100`) alongside `0` forks and `0` issues/PRs.
   - Part of a homogeneous burst cluster (multiple unrelated accounts created within hours of each other with nearly identical star counts, `NOASSERTION` license, and `<owner>.github.io/<repo>/` homepages).
   - Metadata/content mismatch (e.g., tagged as Rust/Go/C++ while containing only marketing HTML/PHP/JS or generic "Windows 10/11 download" README copy).
4. **Off-topic / low-signal exclusions:** Drop general dev/UI/3D/game utilities that only mention AI in passing, apps *built by* agents rather than tooling *for* agents, jailbreak or ToS-bypass PoCs, and API-reseller wrappers.

## 4. **Off-topic / low-signal exclusions:** Drop:
   - General dev/UI/3D/game utilities that only mention AI in passing, apps *built by* agents rather than tooling *for* agents, jailbreak or ToS-bypass PoCs, and API-reseller wrappers.
   - **Awesome-lists & link/prompt dumps** (README-only curated lists or static prompt collections, regardless of star count).
   - **Thin wrappers & mislabeled RAG:** Single-file API wrappers with hardcoded prompts, or standard RAG/static chains branded as "agentic" without tool use, state, or an execution loop.
   - **Vaporware / closed-source shims:** Waitlists, landing pages, or thin CLI clients where the actual agent logic is not in the repo.
   - **Bot-only bumps:** Repos surfaced by `sort:updated` whose recent commits are exclusively `dependabot`, `renovate`, or automated README-updater actions.

## 5. Handling False Negatives (Review Buckets)
Do not silently discard zero-star repos or forks. Separate them into explicit review buckets so genuine early tools and meaningful forks are never lost:

- **Bucket A — Ready to catalog (`>= 1` star, non-fork, verified topical fit):**
  - Verify against the repo's README and file tree (not just its description) that it is real agentic-engineering tooling.
  - Flag any self-reported benchmark or speed claims as unverified.
- **Bucket B — Zero-star repos to review (`0` stars, non-fork, non-empty):**
  - Keep real small projects (working code, MCP server, skill, harness, or memory store) in this review bucket.
  - Drop pure personal notes, empty templates, or link dumps, noting the drop count.
  - Promote to Bucket A only after human review (or if explicitly authorized for a run after confirming working code + README).
- **Bucket C — Forks to review (`fork: true`):**
  - Check the parent repository first.
  - If the parent is **already indexed** and the fork has no meaningful divergence (unchanged README/description, no distinct feature set), drop as a plain clone.
  - If the fork shows **real divergence** (e.g., a language port, substantial new capabilities, active standalone maintenance, or the parent is *not* indexed), keep it in the Forks review bucket with the parent repo noted and a one-line reason it stands out.

## 6. Reporting & Accounting
- Every run must report exact counts across all buckets (Already indexed, Dropped spam/clones, Dropped off-topic/empty, Bucket A Ready, Bucket B Zero-star review, Bucket C Forks review) summing to the total unique candidates examined.
- For **dry runs / sample runs**, write the full categorized Markdown report for review and do not open issues, edit the index, update the Library, or open PRs.
- For **live runs**, catalog Bucket A (and any approved Bucket B/C items) using the standard issue, index, Library, and PR workflow, and include Bucket B and C links in the run report for follow-up review.
