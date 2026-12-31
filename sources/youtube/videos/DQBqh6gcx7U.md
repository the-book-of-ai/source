---
video_id: "DQBqh6gcx7U"
title: "What Is Loop Engineering? Building Better AI Agents"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-10-19
url: "https://www.youtube.com/watch?v=DQBqh6gcx7U"
duration: "PT10M48S"
topics:
  - loop engineering
  - ai agents
  - context engineering
  - human-in-the-loop
  - agentic loops
  - technical debt
---

# What Is Loop Engineering? Building Better AI Agents

## One-sentence summary

Martin Keen describes loop engineering as the practice of building the
machinery around an agentic loop — verifiable goals, triggers, context
management, persistent state, tools, and checker subagents — and argues that
the "minimal" human involvement it implies still requires a person to write the
goal, record the intent, and read the output.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:39]** Keen frames loop engineering as a newer counterpart to
  prompt engineering: prompt engineering is about writing the one perfect
  prompt and then the next one by hand, whereas loop engineering is the
  practice of designing a system that does that prompting work for you.
- **[01:31–02:23]** The loop itself has four stages — goal, action, observe,
  and adjust — illustrated with a coding agent trying to get failing checkout
  unit tests to pass: it opens or edits files, observes whether the test went
  green, and either moves on or tries a different fix before returning to the
  goal.
- **[02:23–03:15]** Because the goal is evaluated on every pass and decides
  whether the agent keeps going, it must be specific and verifiable with a
  stopping condition. Keen compares "make the checkout faster" to the New
  Year's resolution "be happier" — neither has a measurable test, so the agent
  could loop forever or declare victory after one pass.
- **[03:15–04:45]** Loop engineering is what gets built around the four-stage
  loop. Something must trigger it: a schedule (such as a nightly cron job) or
  an event-driven hook fired when a file changes or a pull request opens, which
  developers largely use to enforce security and quality policies. Each
  iteration also generates context — test output, file contents — that can pile
  up and dilute the agent's attention, so context engineering decides what the
  loop gets to see, using techniques such as compaction and the progressive
  disclosure of agent skills.
- **[04:45–05:43]** Inside the loop sits what Keen calls a "spine": persistent
  state, perhaps markdown files where the agent records what it did and whether
  it worked, so later iterations know what has and has not succeeded. For the
  action stage the agent may need to call external resources through tool
  access.
- **[05:43–06:37]** Tool access can use standards like MCP (Model Context
  Protocol) or direct tool calling with APIs, letting agents execute code,
  access file systems, run terminal commands, and query databases. For the
  observe stage, Keen recommends bringing in a second agent — a subagent — as
  a checker and coworker, with its own instructions, its own context, and
  possibly a different underlying model, rather than having the same agent
  check its own code.
- **[07:10–08:52]** Despite the "minimal human involvement" framing, Keen says
  a human in the loop is still needed to avoid the pitfalls of automated code
  generation. The first is unverified code: a checker subagent is still just an
  agent, and human developers remain responsible for all shipped code. The
  second is comprehension debt — the gap between the total amount of code in a
  system and the degree to which humans understand it — which builds up quickly
  because agents write a lot of code and becomes a serious problem when
  developers must address urgent production failures or architect a migration.
- **[08:52–09:47]** The third pitfall is intent debt: an agent can read what a
  system does but not why, unless that intent is written down somewhere, such
  as in an agent.md file. Without it, an agent can make a change that is
  technically sound but against the project's objectives — Keen's example is
  fixing a failing test by relaxing validation on a discount code, good for the
  tests and bad for the business. The fourth is cognitive surrender, blindly
  accepting whatever came out of the loop, which pushes comprehension debt even
  higher. He concludes that the human must write the goal with its stopping
  condition, write the intent where the agent can find it, and read the agent's
  output.

## Concepts

- Loop engineering versus prompt engineering
- Agentic loop: goal, action, observe, adjust
- Verifiable goals and stopping conditions
- Triggers: schedules (cron) and event-driven hooks
- Context engineering: compaction and progressive disclosure of agent skills
- Persistent state ("spine") and tool access via MCP or direct API calls
- Subagents as checkers with separate instructions, context, and models
- Comprehension debt, intent debt, and cognitive surrender

## Relevance to the book

This source is a compact vocabulary for Chapter 04 (Agents & Harnesses): the
four-stage loop, triggers, the persistent-state "spine," tool access through
MCP or APIs, and checker subagents map directly onto harness design. It also
supports Chapter 05's context-engineering and evaluation material by tying
verifiable stopping conditions to loop control and by naming the human
oversight failure modes — comprehension debt, intent debt, and cognitive
surrender — that evaluation and review practices are meant to counter. The
terms are worth adding to the glossary.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_DQBqh6gcx7U.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
