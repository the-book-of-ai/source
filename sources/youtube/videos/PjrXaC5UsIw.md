---
video_id: "PjrXaC5UsIw"
title: "What Is Agentic Coding? How AI Agents Modernize Code"
channel: "IBM Technology"
speaker: "Katie McDonald"
published: 2026-06-08
url: "https://www.youtube.com/watch?v=PjrXaC5UsIw"
duration: "PT10M20S"
topics:
  - agentic coding
  - legacy modernization
  - AI agents
  - software testing
  - human-in-the-loop
  - DevSecOps
---

# What Is Agentic Coding? How AI Agents Modernize Code

## One-sentence summary

Katie McDonald defines agentic coding as AI systems that autonomously navigate
codebases, propose changes, and execute tasks, and walks through a
financial-services Java modernization example to argue that an "AI development
partner" can map hidden dependencies and generate test coverage while
developers retain approval, review, and deployment control.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:47]** McDonald claims that studies show roughly 60 to 70% of
  developer time goes toward understanding context before a single change can
  be safely made, and compares this to being handed the keys to a house you
  didn't build: you must work out why the light switch is in the closet before
  you can safely renovate.
- **[00:47–01:16]** She defines agentic coding as AI systems that can
  autonomously navigate and understand codebases, propose changes, and execute
  tasks with minimal human intervention, and defines modernization as evolving
  an existing application to meet new requirements and use cases without
  breaking what already works.
- **[01:45–02:30]** In her financial-services scenario — a large Java
  application handling accounts, loan processing, payments, and reporting that
  needs real-time AI-powered risk scoring — she argues the real challenge is
  not the legacy code itself but lost understanding, likening it to an iceberg
  where the visible code is only the tip.
- **[03:06–04:02]** She names three specific difficulties: tangled dependencies
  (two components quietly sharing a database table nobody knew about),
  framework gaps (Java 8 versus Java 17 threading and memory management
  differences surfacing hidden compatibility issues), and undocumented external
  connections to credit bureaus, payment networks, and regulatory reporting
  systems with strict data-format requirements.
- **[04:45–05:37]** She describes an "AI development partner" as a building
  inspector that can x-ray the entire system, trace every wire, and map every
  pipe before anyone picks up a hammer — and stresses this is not a one-time
  pass but an iterative cycle of understand, make a safe change, validate, and
  expand.
- **[05:37–07:26]** In her five-step cycle, the AI partner first analyzes the
  codebase and builds a working model of call paths, data flows, and hidden
  dependencies — surfacing an undocumented strict sequence of credit checks,
  watch-list reviews, and compliance validations — then identifies safe
  boundaries for change, then generates broad test coverage including edge
  cases such as credit check timeouts and partial application failures.
- **[07:26–08:26]** Developers then review and approve each step, and the new
  loan decisioning service runs side by side with the old one on the same
  input; any divergence is flagged instantly with full context so issues are
  fixed before a customer or a regulatory report sees them.
- **[08:26–09:19]** She argues this only works if control, validation, and
  traceability are built in from the start, via three safeguards: human
  approval of changes (especially to reporting pipelines), full change history
  in Git for review and rollback, and no autonomous deployment — developers
  are always in the loop before anything goes live.

## Concepts

- Agentic coding
- Legacy code modernization
- Lost institutional understanding and the iceberg metaphor
- Tangled dependencies and hidden coupling
- Framework gaps and version upgrades (Java 8 to Java 17)
- Undocumented external system integrations
- AI-generated test coverage and edge cases
- Parallel run / side-by-side validation
- Human-in-the-loop approval and traceability

## Relevance to the book

This source is a concrete case study for Chapter 04 (Agents & Harnesses) and
Chapter 05 (Context Engineering / Evaluation): it frames an agent as an
investigative partner that builds a working model of a codebase before
proposing changes, and it pairs that with explicit guardrails — developer
approval gates, Git-based change history, and no autonomous deployment. The
five-step cycle (analyze, identify safe boundaries, generate tests, human
review, parallel run) is a useful illustration of evaluation and validation
discipline around agentic changes to production systems.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_PjrXaC5UsIw.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
