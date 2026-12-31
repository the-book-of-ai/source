---
video_id: "FgaBdwSvOGM"
title: "Agentic Engineering vs Software Engineering: Beyond Vibe Coding"
channel: "IBM Technology"
speaker: "Anna Gutowska"
published: 2026-08-03
url: "https://www.youtube.com/watch?v=FgaBdwSvOGM"
duration: "PT10M45S"
topics:
  - agentic engineering
  - software engineering
  - AI agents
  - vibe coding
  - developer workflows
  - human oversight
---

# Agentic Engineering vs Software Engineering: Beyond Vibe Coding

## One-sentence summary

Anna Gutowska argues that agentic engineering does not replace software
engineering but adds an abstraction layer in which engineers define goals,
design environments, and supervise probabilistic agentic systems, making human
oversight and verification more important rather than less.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:31–00:57]** Gutowska frames the shift as engineers increasingly
  defining goals while AI agents handle execution, but stresses that this does
  not replace software engineering — it changes where engineering effort goes.
- **[00:57–01:23]** She characterizes traditional software engineering as
  fundamentally deterministic: explicit instructions and control flow, with the
  same input expected to produce the same output, and edge cases, permissions,
  retries, validation, and execution paths all predefined.
- **[01:23–01:57]** Large language models can interpret goals rather than only
  execute rigid logic, and combining them with memory, tool use, planning, and
  feedback loops produces something closer to an AI agent. Her summary: in
  traditional software engineering developers *write* behavior, whereas in
  agentic engineering they *shape* behavior, moving from deterministic logic
  toward probabilistic judgment.
- **[02:21–02:51]** She breaks the term apart: "agentic" refers to an
  organization of agents that write code plus a human developer who oversees and
  validates output, maintaining a human in the loop as the system iterates
  through subtasks; "engineering" describes the expertise required to use
  agentic workflows for meaningful code production without jeopardizing code
  quality.
- **[02:51–03:27]** She proposes treating the terms as a spectrum — not best to
  worst, but by how much agency the human retains versus delegates to the
  system — with traditional software engineering at the human-controlled end.
- **[03:27–04:56]** Along that spectrum she places AI-assisted coding
  (autocomplete, refactoring, snippet generation while the developer drives
  implementation), vibe coding (describing intent in natural language and
  iteratively shaping outcomes, favoring creative direction and rapid
  experimentation), agentic coding (systems autonomously planning tasks, using
  tools, writing and executing code, debugging failures, and iterating with
  limited supervision), and finally agentic engineering, which expands beyond
  code generation to describing and designing environments in which autonomous
  systems reason, coordinate, evaluate outcomes, and adapt under constraints.
- **[05:24–05:55]** She notes these are not rigid categories but a gradual
  shift in abstraction from programming behavior to orchestrating intelligence;
  teams often start with vibe coding to prototype and evolve toward agentic
  coding and agentic engineering as stakes and complexity increase.
- **[06:24–06:55]** She calls the idea that agentic systems eliminate the need
  for engineering expertise a major misconception, arguing the opposite may be
  true: as systems become more autonomous, the value of human oversight
  increases, because engineers are now responsible for reliability across
  probabilistic workflows.
- **[07:25–07:54]** She acknowledges developer skepticism as reasonable:
  traditional systems fail predictably and bugs can be traced to a faulty
  condition, state transition, or implementation detail, whereas probabilistic
  agentic systems can appear correct while making flawed decisions underneath —
  hallucinating, misunderstanding intent, misusing tools, or generating
  technically valid but architecturally poor solutions.
- **[07:54–08:29]** She identifies orchestration and verification as the central
  challenges, with the engineering bottleneck moving away from writing every
  line manually toward supervising, constraining, and evaluating increasingly
  autonomous systems.
- **[08:29–09:06]** She argues vibe coding becomes problematic at scale: it
  works well for rapid experimentation and prototyping, but without strong
  engineering discipline these workflows can create technical debt quickly, as
  AI-generated code lacking structure, testing, or architectural consistency
  becomes difficult to maintain.
- **[10:05–10:32]** Her practical advice is to start small, use the tools in a
  current workflow, observe where they help and where they break, and build from
  there — while resisting substituting automation for understanding and quality.

## Concepts

- Agentic engineering as a new abstraction layer over software engineering
- Deterministic control flow versus probabilistic judgment
- The agency spectrum: traditional engineering, AI-assisted coding, vibe coding, agentic coding, agentic engineering
- Human in the loop and human oversight of multi-agent systems
- Orchestration and verification as the new engineering bottleneck
- Failure modes of probabilistic systems: hallucination, intent misunderstanding, tool misuse, architecturally poor solutions
- Technical debt from AI-generated code lacking structure, testing, or architectural consistency
- Environment design and constraints for autonomous systems

## Relevance to the book

This source directly supports Chapter 04 (Agents & Harnesses) by defining what
distinguishes an agentic system — goal interpretation plus memory, tool use,
planning, and feedback loops — and by framing the harness as the environment
engineers design and constrain. It supports Chapter 05 (Building a Stack /
Context Engineering / Evaluation) through its emphasis on orchestration,
verification, and evaluation of probabilistic workflows, and it supplies
vocabulary for Chapter 01's foundations discussion of how engineering effort
shifts from writing behavior to shaping it. The caution about vibe coding and
technical debt is a useful counterweight to rapid-prototyping narratives.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_FgaBdwSvOGM.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
