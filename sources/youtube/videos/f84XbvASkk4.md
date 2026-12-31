---
video_id: "f84XbvASkk4"
title: "What Is AI Code Refactoring? Agentic AI & Safe Code Changes"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-07-06
url: "https://www.youtube.com/watch?v=f84XbvASkk4"
duration: "PT11M36S"
topics:
  - AI code refactoring
  - agentic coding
  - guardrails
  - CI/CD
  - technical debt
  - human-in-the-loop
---

# What Is AI Code Refactoring? Agentic AI & Safe Code Changes

## One-sentence summary

Martin Keen explains that AI code refactoring ranges from inline IDE
suggestions to autonomous agentic loops, and argues that because large language
models are probabilistic guessers, agentic refactoring needs a plan-read-search-
report-approve-patch-verify loop with human approval, snapshots, and tests
before its changes are trusted in production.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:49]** Keen frames a large language model as a "probabilistic
  guessing machine" and asks whether it is safe to let such systems rewrite
  enterprise code. He defines ordinary refactoring as changing a program's
  internal structure while leaving its external behavior unchanged.
- **[00:49–02:19]** He gives three reasons to refactor anyway: renaming an
  opaque variable like `temp2` to something readable, pulling duplicated code
  into one place so a bug is fixed once, and breaking a long function that does
  half a dozen jobs into smaller chunks to lower complexity.
- **[02:19–03:19]** Skipping cleanup compounds into technical debt, where
  changes take longer and simple fixes stop being simple. Keen argues that
  refactoring is largely pattern recognition over recurring problems, which is
  what AI models are good at.
- **[03:19–03:59]** He splits AI refactoring into two categories. Inline
  refactoring happens inside an IDE alongside the developer as they type,
  suggesting better variable names or offering to extract a highlighted block
  into its own function — small, local fixes.
- **[03:59–05:27]** Agentic refactoring instead hands the tool a goal, such as
  upgrading a library or cleaning up a whole module, and it works the problem
  across the entire code base autonomously, using pattern matching and a large
  code context. Keen warns that an unsupervised guesser sweeping hundreds of
  files might remove something that looked unused but was needed — his example
  is an obscure leap-year function whose absence is only discovered on
  February 29th.
- **[05:27–08:44]** He describes agentic refactoring as a loop around a
  user-supplied goal: the agent plans an ordered list of steps, reads the files
  and maps their functions and classes, searches the project and its
  dependencies for related code and call sites, then reports findings ranked
  high to low priority with reasoning. Humans re-enter the loop to approve which
  findings to fix; the agent then snapshots the starting state so changes can be
  undone, applies patches carrying the earlier context, and verifies by writing
  and running tests and rebuilding the project, showing a diff against the
  snapshot and rolling back if a test breaks.
- **[08:44–09:37]** Keen says this loop is the answer to whether AI code
  refactoring is safe: the probabilistic guesses do not go straight into the
  code base, because either a human would decline the finding or a failing test
  would catch it. Since the loop is just running tests and builds, he argues it
  can slot into a CI/CD pipeline alongside everyday development, with the agent
  treated like another developer.
- **[10:01–10:55]** He notes two further points: the patch step can skip
  probabilistic guessing entirely by parsing code into a structured tree — an
  abstract syntax tree, or a lossless semantic tree that also tracks types and
  formatting — and applying changes as deterministic operations on that tree,
  such as updating every reference to a renamed symbol. He also claims
  reinforcement learning applies, since accepted or rejected fixes and passing
  or failing tests are training signals that improve suggestions over time.

## Concepts

- Code refactoring and preserved external behavior
- Technical debt
- Inline versus agentic refactoring
- Probabilistic model output versus deterministic transformations
- Plan, read, search, report, approve, patch, verify loop
- Human-in-the-loop approval and snapshots for rollback
- Test and build verification in CI/CD
- Abstract syntax trees and lossless semantic trees
- Reinforcement learning from accepted fixes and test outcomes

## Relevance to the book

This source supports Chapter 04 on agents and harnesses and Chapter 05 on
evaluation: it shows a concrete agent loop with explicit stages, a human
approval gate, snapshot-based rollback, and test-driven verification as the
guardrails around a probabilistic model. It is also a useful example for
Chapter 01's framing of models as probabilistic systems, and for the argument
that deterministic tooling (AST/LST operations) should be preferred where the
transformation can be expressed precisely.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_f84XbvASkk4.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
