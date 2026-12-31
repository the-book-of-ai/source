---
video_id: "-Mip_TAht3M"
title: "BMAD vs. GSD: Which Is Better for Agentic Coding?"
channel: "IBM Technology"
speaker: "Sam Anthony"
published: 2026-12-14
url: "https://www.youtube.com/watch?v=-Mip_TAht3M"
duration: "PT9M8S"
topics:
  - agentic coding
  - spec-driven development
  - context engineering
  - subagents
  - agent frameworks
  - context rot
---

# BMAD vs. GSD: Which Is Better for Agentic Coding?

## One-sentence summary

Sam Anthony compares two agentic-development methodologies — BMAD, which
front-loads planning through role-based agents and spec artifacts, and GSD,
which manages execution-time context by delegating bounded tasks to fresh
subagents — and argues the choice depends on whether the difficulty lies in
coordination or in context rot, with neither framework warranted for small,
well-understood tasks.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:29]** Agentic coding works easily on small tasks such as writing
  a function, fixing a bug, or updating a test, but scaling up to whole
  applications causes plans to break down, context to be lost, and the original
  goal or vision to disappear after many turns.
- **[01:07–01:35]** BMAD stands for Breakthrough Method for Agile AI-Driven
  Development; its core idea is to determine exactly what is being built before
  building anything, using prompting to spread planning across specialized
  role-based AI agents.
- **[01:35–02:05]** Rather than one agent receiving everything, BMAD assigns
  agents to agile-team roles: business analyst for brainstorming and research,
  product manager for requirements, UX designer for experience, system
  architect for architecture decisions, senior software engineer for coding and
  testing, and a master test architect for test and risk.
- **[02:05–02:32]** Anthony argues BMAD's success comes from its heavy focus on
  spec-driven development: a single source of truth acting like a blueprint or
  contract that agents return to, with artifacts shared downstream so the exact
  context an agent needs is deliberately built before execution.
- **[02:58–03:26]** In BMAD, dedicated agents collaborate to produce consistent
  PRDs and architecture docs that are broken down into implementation-ready
  specs and development work, so by the time an agent codes it does not have to
  rediscover the vision, architecture, or requirements — at the trade-off of
  spending more time planning up front.
- **[03:26–04:02]** GSD stands for Get Ship Done and targets the same context
  problem but focuses on execution, where requirements, architectural
  decisions, documentation, and iterations accumulate in one context window;
  Anthony claims that eventually more context becomes more noise and the model
  can silently drift.
- **[04:27–05:01]** Using a grocery-store analogy — a single Granny Smith apple
  request versus a long list with changed items, complex recipes, and small
  talk — he argues model context behaves similarly: as context grows, agents
  can lose sight of the initial task, barrier requirements, and contradict
  important decisions.
- **[05:01–05:45]** GSD also uses spec-driven development and planning, but
  breaks implementation into smaller, specific pieces of work and delegates
  intensive tasks to new, fresh-context agents while the main session stays
  clean; the specs externalize context and reconstruct the right information
  for each piece of work rather than remembering the whole project.
- **[06:18–06:49]** Both frameworks rely on structure, planning, and specs to
  combat context issues, but BMAD puts greater weight on shaping the development
  process — spreading accountability across defined roles and calling for
  explicit requirements, architecture planning, and artifact creation — which
  Anthony says becomes essential for complex builds demanding close
  coordination and early decision making.
- **[06:49–07:18]** GSD emphasizes structuring the execution context, breaking
  the problem into bounded tasks, separating sub-agents for fresh context, and
  providing each step only the focused context it needs; this is more useful
  when the direction is already clear and the challenge is executing without
  losing focus as context grows.
- **[07:18–07:48]** His selection guidance: choose BMAD when the work is
  complex or ambiguous enough to demand upfront coordination and intricate
  planning; choose GSD when the direction is clear and the complexity lies in
  executing without context rot; choose neither for small, well-understood
  tasks, since every artifact or agent handoff introduces overhead.
- **[07:48–08:24]** The bigger takeaway is not which framework is better but
  that such methodologies are emerging at all, highlighting agentic coding
  challenges: multi-step planning, code base context, coordinated execution,
  and automated validation.
- **[08:24–08:52]** As coding agents take on larger parts of the SDLC and
  coding shifts from one-shot generation to sustained agentic work, choosing
  how to structure that work becomes increasingly important, requiring a
  balance between more structure and control versus more risk and simplicity.

## Concepts

- Agentic coding failure modes on large tasks
- BMAD (Breakthrough Method for Agile AI-Driven Development)
- GSD (Get Ship Done)
- Role-based agent teams (analyst, PM, UX, architect, engineer, test architect)
- Spec-driven development and shared artifacts
- Context rot and context window competition
- Fresh-context subagents and task delegation
- Context engineering: right context at the right point in the workflow
- Framework overhead and methodology fit

## Relevance to the book

This source directly supports Chapter 04 (Agents & Harnesses) and Chapter 05
(Context Engineering / Evaluation). It frames BMAD and GSD as methodologies
rather than libraries — structured prompts, roles, and workflows layered on
coding agents — which is the harness distinction the book draws. The
spec-as-artifact argument connects to context engineering: externalizing
requirements and architecture so downstream agents receive deliberately
constructed context instead of accumulated conversation history. The
context-rot discussion and the fresh-subagent pattern give concrete vocabulary
for why long single-session runs degrade and how bounded delegation addresses
it. Anthony's closing point — that structure trades control against overhead
and must fit the problem — is a useful counterweight to "more framework is
better" thinking when evaluating agentic stacks.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_-Mip_TAht3M.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
