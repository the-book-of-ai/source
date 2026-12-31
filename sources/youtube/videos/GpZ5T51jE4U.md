---
video_id: "GpZ5T51jE4U"
title: "Spec-Driven Development vs. Waterfall: What's Different for AI Coding?"
channel: "IBM Technology"
speaker: "Cedric Clyburn"
published: 2026-11-09
url: "https://www.youtube.com/watch?v=GpZ5T51jE4U"
duration: "PT7M38S"
topics:
  - spec-driven development
  - AI coding
  - waterfall
  - AI agents
  - context engineering
  - software engineering
---

# Spec-Driven Development vs. Waterfall: What's Different for AI Coding?

## One-sentence summary

Cedric Clyburn argues that Spec-Driven Development resembles Waterfall only when a
spec is written once and frozen, and that an iterative, version-controlled spec
loop gives AI coding agents the context and clarity they would otherwise have to
guess at.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:32]** Clyburn opens with the common AI coding frustration: you ask
  an assistant to add a feature or fix a bug, it generates code, and the result
  is not what you wanted, forcing repeated prompting to explain something you
  could have written down first. He says teams are responding by emphasizing the
  initial specification, a technique now known as Spec-Driven Development.
- **[00:57–01:28]** He describes Waterfall as a traditional step-by-step
  approach — requirements, design, build, test, deploy — where each step
  finishes before the next begins, and notes that the specification lives at the
  very top of that sequence.
- **[01:28–01:58]** In Waterfall, the spec is written entirely up front before
  any code is written, and work is passed between teams through handoffs from
  requirements to design to developers.
- **[01:58–02:30]** He argues that change becomes expensive in Waterfall because
  fixing a wrong requirement discovered during the build means climbing back up
  the stairs, and that validation happens late — you only find out whether you
  built the right thing at testing. By deployment, the spec at the top is
  probably stale because nobody went back to update it.
- **[02:30–03:02]** Asked whether Spec-Driven Development is just Waterfall in
  Markdown files, he answers: if you write the entire spec up front, freeze it,
  and hand it to an agent, then yes, it is Waterfall — you get the same problems
  but fail faster.
- **[03:02–03:31]** The difference appears once you start building. Spec-Driven
  Development starts from a specification but runs as a loop: the agent builds
  from the initial spec, the result is validated, and when something new or an
  edge case is learned, the spec is refined and the loop continues. He says this
  loop is short — hours or days for one feature rather than months for an entire
  project.
- **[03:31–04:07]** His worked example is a password reset feature specified in
  three lines: email a reset link, the link expires in 15 minutes, and it works
  only once. When the link never actually expires, the gap is traced to an
  unstated case — what happens when someone requests two links — so a line is
  added saying only the latest link is used, and the loop repeats.
- **[04:07–04:41]** Because the spec is a Markdown or similar file, it is
  version controlled next to the code in the repository, so it does not go stale
  the way it did in Waterfall. He argues it does more than a requirements
  document because it guides implementation, testing (it defines what "working"
  means), and validation against the stated outcome — comparing it to writing a
  failing test first, but raised to the level of a whole feature.
- **[05:11–05:55]** He says AI changes the economics of specs in two ways. On
  context: a teammate can ask clarifying questions or knows the codebase, but an
  AI agent will guess or assume information it does not have, and a good spec
  hands the agent the context it would otherwise assume — what is being built,
  the project's constraints, and how we will know it works.
- **[05:55–06:23]** On ambiguity: every unclear requirement becomes extra
  prompts, which become extra iterations and extra checking, costing money and
  time. A clear spec means fewer cycles to get something that works.
- **[06:23–07:00]** He notes the agent can help draft and update the spec as you
  work, and that specs are not only for features — they can carry security,
  compliance, and governance requirements such as authentication on every
  endpoint, no personal data in logs, and no hard-coded secrets. In Waterfall,
  security surfaced during testing or QA, which he calls too late.
- **[07:00–07:26]** He cautions against specing everything: a quick bug fix does
  not need a spec, but a large feature touching multiple services or a
  modernization project will benefit. His closing contrast is that Waterfall
  tried to lock in requirements before development began, while Spec-Driven
  Development keeps them connected the whole way through — and as AI takes on
  more of the building, spec quality matters more for the quality of what comes
  back.

## Concepts

- Spec-Driven Development
- Waterfall model and its handoffs
- Up-front specification versus iterative spec loops
- Specs as version-controlled artifacts alongside code
- Specs as guides for implementation, testing, and validation
- Context provision versus agent assumption
- Ambiguity cost in prompts and iterations
- Security, compliance, and governance requirements in specs

## Relevance to the book

This source is directly relevant to Chapter 04 (Agents & Harnesses) and Chapter
05 (Building a Stack / Context Engineering / Evaluation). Clyburn's framing of a
spec as the context an agent would otherwise assume maps onto context
engineering, and his point that a spec defines what "working" means connects to
evaluation. The version-controlled, iterative spec loop is a concrete pattern
for harness design, while his caution that a frozen up-front spec is "Waterfall
that fails faster" is a useful boundary condition on spec-first workflows.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_GpZ5T51jE4U.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
