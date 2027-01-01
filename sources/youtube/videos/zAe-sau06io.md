---
video_id: "zAe-sau06io"
title: "How AI Coding Agents Understand Your Codebase & Developer Tools"
channel: "IBM Technology"
speaker: "Prachi Modi"
published: 2026-08-24
url: "https://www.youtube.com/watch?v=zAe-sau06io"
duration: "PT6M53S"
topics:
  - ai coding agents
  - repo awareness
  - architectural context
  - verification
  - developer tooling
  - agent boundaries
---

# How AI Coding Agents Understand Your Codebase & Developer Tools

## One-sentence summary

Prachi Modi argues that AI coding agents must earn the right to write code by
first reading the repository, respecting architectural rules, planning visibly,
verifying beyond passing tests, and staying inside explicit boundaries — because
in production, good code is not just code that runs, it is code that fits.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:28]** Modi opens with a personal anecdote: an AI coding tool asked
  for a tiny logic change also touched files she did not request, added a helper
  that already existed, and imported a library for something the repo already
  had a utility for. Her reaction was that the change was technically correct
  but did not belong there.
- **[00:28–00:52]** She argues AI coding tools are getting very good at making
  changes fast, but speed is not the same thing as understanding, and a codebase
  is not just a folder full of files — it has history, patterns, shared
  utilities, tests, and decisions that exist for a reason.
- **[00:52–01:53]** Her service-layer example: if an agent only looks at the
  files being edited, it may write a direct database query inside a new endpoint,
  bypassing the layer where permissions, logging, retries, and error handling
  live. The code works and tests may pass, but the system got worse.
- **[01:53–02:52]** Repo awareness means the agent must understand more than the
  file in front of it, since a small change can affect type definitions, API
  contracts, tests, or documentation. She cautions that dumping the entire repo
  into the prompt is not the answer: more context is not always better context,
  and thousands of irrelevant files hide the useful signal in noise.
- **[02:52–03:47]** Architectural context is the set of rules that keeps a
  system maintainable — where business logic goes, where validation happens,
  which service owns data, whether a dependency may be added. Ignoring those
  rules produces code that works but feels foreign to the repo, and over time
  that is how codebases get messy.
- **[03:47–04:36]** Planning before patching: the first output of an AI coding
  tool should not always be code but understanding — which files were checked,
  what pattern was found, where changes should go, and what to do next. That
  pause lets a developer catch mistakes early and align before work begins.
- **[04:36–05:06]** Verification: AI-generated code is very good at looking
  right, but confidence is not a test result. A code-respecting tool should run
  the same checks a developer would — unit tests, type checks, linting, build
  commands — and also ask whether the change still fits the system, follows
  existing patterns, and avoids shortcuts. On failure it should understand the
  failure rather than randomly edit until the error disappears.
- **[05:06–05:57]** Boundaries: an agent should know what it can touch, what it
  should not touch, and when to ask for approval — for example before editing
  deployment files, changing authentication logic, or installing dependencies.
  It should work on a branch, run tests safely, avoid secrets, and "knock first."

## Concepts

- Repository awareness versus single-file editing
- Architectural context and repo conventions
- Context selection versus context volume
- Plan-before-patch and visible reasoning
- Verification beyond passing tests (tests, type checks, linting, builds)
- Debugging versus guessing on failures
- Agent boundaries, approvals, and safe operations
- Read → plan → patch → verify → review workflow

## Relevance to the book

This source directly supports Chapter 04 (Agents & Harnesses) by describing the
capabilities and guardrails a coding agent needs — repo awareness, architectural
context, visible planning, verification, and permission boundaries — and
Chapter 05 (Context Engineering / Evaluation) by framing context selection as
"the right context at the right time" rather than maximum context, and by
treating verification as both mechanical checks and architectural fit. It also
reinforces the book's emphasis on human-in-the-loop review and explicit
constraints as part of the harness rather than an afterthought.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_zAe-sau06io.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
