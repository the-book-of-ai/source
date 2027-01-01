---
video_id: "J0zbWsutyA8"
title: "What Is RAD? Why It Matters in the Age of AI Coding"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-08-17
url: "https://www.youtube.com/watch?v=J0zbWsutyA8"
duration: "PT10M52S"
topics:
  - rapid application development
  - vibe coding
  - spec-driven development
  - AI coding agents
  - prototyping
  - software methodology
---

# What Is RAD? Why It Matters in the Age of AI Coding

## One-sentence summary

Martin Keen argues that Rapid Application Development's four-phase,
prototype-first methodology maps closely onto modern AI coding workflows, but
that production readiness still depends on capturing prototype discoveries in a
specification that security review and tests can enforce.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:29]** James Martin published "Application Development Without
  Programmers" in 1982 and formalized the idea in 1991 as Rapid Application
  Development (RAD). Keen argues that development without programmers is
  happening today with agentic AI, and that RAD's methodology still offers
  guidance for coding with AI agents.
- **[00:57–01:28]** RAD favors speed, iterative development, and user feedback
  over the waterfall approach's detailed upfront planning. Its first phase,
  requirements planning, is deliberately lightweight: define the problem, the
  affected users, the features, and the constraints.
- **[01:28–02:19]** RAD's founding assumption is that users do not know what
  they want until they can see something and react to it. In the user design
  phase, teams build a clickable prototype and put it in front of real users so
  bad assumptions are caught while they are still cheap to fix.
- **[02:19–03:01]** The prototype is a keeper: the team keeps building on it
  until it becomes the actual product. Construction builds functionality in
  short cycles with continuous testing and feedback, and cut over covers
  deployment to production, data migration, and user training.
- **[03:01–03:31]** Martin's book described small teams delivering working
  systems in time boxes of roughly 90 days, which Keen notes was extremely fast
  in an era when typical corporate software projects ran for years.
- **[03:31–04:05]** RAD did not stick around because the computer-aided
  software engineering code generators of its era could not build very
  sophisticated applications. Keen argues that building a working application
  from plain language is now possible, with a version appearing in minutes.
- **[05:02–05:44]** In an AI coding workflow, the prompt becomes the
  requirements document: a finance team member describes the problem, the
  users, and the approval rules in plain language, and the agent generates a
  working prototype directly in response.
- **[07:13–07:44]** Keen warns that deploying an AI-generated prototype
  directly is risky because unstated rules may be missing — for example, no
  rule preventing an employee from approving their own expenses. He cites
  studies of AI-generated code finding that something like 45% of samples carry
  some type of security issue or weakness.
- **[08:50–09:16]** Keen argues that AI agents supply the code-building half of
  Martin's plan, while spec-driven development supplies the description half:
  discoveries from the prototype are written down as a spec covering business
  rules, acceptance criteria, and security requirements.
- **[09:41–10:08]** Once a rule is in the spec, it becomes a test the generated
  code must pass. What goes into production is everything the prototype taught,
  captured in that spec — plan lightly, prototype early, build in short cycles,
  and do not move to production until the thing has been verified. Keen
  concludes that programmers are still very much here, having moved toward
  writing the spec and verifying the result.

## Concepts

- Rapid Application Development (RAD) and its four phases
- Waterfall planning versus iterative development
- Requirements planning as lightweight problem definition
- Clickable prototypes and user feedback loops
- Time-boxed delivery and small teams
- Vibe coding and agentic AI coding tools
- Spec-driven development
- Acceptance criteria and security requirements as tests
- Cut over, deployment, and verification before production

## Relevance to the book

This source supports Chapter 04 (Agents & Harnesses) and Chapter 05 (Building a
Stack / Context Engineering / Evaluation). It frames the prompt as a
requirements artifact and the prototype as a disposable-but-informative
exploration, then argues that specifications, acceptance criteria, and security
requirements are what convert AI-generated prototypes into verifiable
production software. It is a useful historical grounding for why evaluation
and verification remain the human's responsibility even when code generation is
fast.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_J0zbWsutyA8.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
