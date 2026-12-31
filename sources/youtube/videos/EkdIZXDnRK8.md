---
video_id: "EkdIZXDnRK8"
title: "Context-Aware Coding: Give AI Agents the Right Context"
channel: "IBM Technology"
speaker: "Legare Kerrison"
published: 2026-11-02
url: "https://www.youtube.com/watch?v=EkdIZXDnRK8"
duration: "PT6M33S"
topics:
  - agentic coding
  - context engineering
  - repository context
  - dependency versions
  - test feedback loops
  - AGENTS.md
---

# Context-Aware Coding: Give AI Agents the Right Context

## One-sentence summary

Legare Kerrison argues that a good prompt is not enough for good AI-generated
code, and walks through the specific context an agent needs — files, repo
structure, dependency versions, tests, documentation, and developer intent —
while warning that more context is not the same as the right context.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:32]** A single-sentence prompt such as "add a login endpoint"
  cannot convey the error format, folder layout, or auth library a codebase
  expects; the agent's output depends on the context it has.
- **[00:32–00:58]** Because a codebase holds thousands of files and years of
  decisions, the same request should produce different code in different
  repositories — Kerrison's example is a FastAPI route with a Pydantic model in
  one repo versus a Go handler with a different shape in another.
- **[00:58–01:57]** The speaker recommends giving agents access to files and
  existing code so they can search and open files themselves, plus a compact
  repo map of files and symbols so the model can see the project's shape
  without reading every line.
- **[01:57–02:25]** Dependency versions matter because the lock file records
  the exact resolved versions of every dependency including transitive ones;
  Kerrison claims many hallucinated functions are really version mismatches.
- **[02:25–02:58]** A test the agent knows how to pass creates a feedback loop
  of writing, running, and fixing, and agentic coding "can really shine" when
  the agent knows what good looks like.
- **[02:58–03:54]** Documentation such as conventions, build commands, and
  "don't touch this directory" instructions can live in a checked-in
  `agents.md` file, which the speaker describes as an emerging open convention
  with tool-specific variants; developer intent — what "done" means and what
  the agent should not do — is context the agent can never discover by reading
  the repo.
- **[03:54–04:57]** Newer builders can make the agent surface the context it
  needs: instruct it to interview you with questions, to explore the repo and
  explain its structure in plain language, and to produce a plan plus a list of
  assumptions — then have it write what it learned back into the agents
  markdown file for next time.
- **[04:57–06:03]** Kerrison warns against dumping the whole repo in, claiming
  models do not pay equal attention across long inputs and do best with
  information at the beginning and end and worse with what is buried in the
  middle; context should be filtered by relevance to the task, starting a fresh
  session per task and clearing noise when a session gets long.

## Concepts

- Task-relevant context versus context volume
- Repository maps of files and symbols
- Lock files and resolved dependency versions
- Tests as an agent feedback loop
- `agents.md` as a checked-in instructions file
- Developer intent and constraints
- Agent-led interviewing, repo exploration, and planning
- Lost-in-the-middle attention effects in long inputs

## Relevance to the book

This source supports Chapter 04 (Agents & Harnesses) and Chapter 05 (Building a
Stack / Context Engineering / Evaluation). It gives a compact, concrete list of
the inputs an agent harness should supply — code access, repo structure,
dependency versions, tests, documentation, and stated intent — and frames
context curation as a filtering problem rather than a maximization problem. The
test-as-feedback-loop point also connects to the evaluation material, and the
`agents.md` convention is a useful entry for the glossary and tooling
appendices.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_EkdIZXDnRK8.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
