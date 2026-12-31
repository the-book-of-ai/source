---
video_id: "FheRqx7DjbU"
title: "Goodbye Tokenmaxxing: From AI Usage to Agentic AI Outcomes"
channel: "IBM Technology"
speaker: "Katie McDonald"
published: 2026-09-21
url: "https://www.youtube.com/watch?v=FheRqx7DjbU"
duration: "PT8M25S"
topics:
  - tokenmaxxing
  - agentic AI
  - outcome-based metrics
  - AI efficiency
  - model orchestration
  - context management
---

# Goodbye Tokenmaxxing: From AI Usage to Agentic AI Outcomes

## One-sentence summary

Katie McDonald argues that token consumption — whether maximized or minimized —
is a proxy metric that misses business value, and that teams should instead
measure outcomes ("valuemaxxing") while investing in the systems, context
management, and orchestration built around models.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:54]** Teams often rely on activity metrics as proxies for
  success, and the speaker compares this to a sales team tracking call volume:
  hitting activity targets does not show whether quarterly minimums will be
  met. Adoption counts and token consumption played the same role for AI.
- **[00:54–01:27]** A token is the basic unit AI models use to process text,
  which made token consumption a common measure of AI usage and cost. She
  defines "tokenmaxxing" as maximizing AI usage in the belief that more
  activity equals more value.
- **[01:27–01:56]** As AI scaled into everyday infrastructure, the proxy broke
  down. She cites Neil Dhar, SVP for IBM Consulting, that in the absence of
  true metrics teams created usage dashboards that people quickly learned to
  game.
- **[01:56–02:33]** Agentic systems plan workflows, analyze repositories, call
  tools, test solutions, and coordinate across systems, and more capable agents
  naturally consume more tokens. Token consumption alone could not distinguish
  activity from measurable outcomes.
- **[03:03–04:05]** Token minimization falls into the same trap as
  tokenmaxxing because both treat token consumption as the primary metric.
  After removing genuine inefficiencies like oversized tool catalogs or stale
  context, teams keep cutting critical information such as task descriptions,
  domain constraints, and architectural context — and code that works in
  isolation may break the broader system.
- **[04:05–04:37]** She illustrates the trade-off by claiming that saving 500
  input tokens can cost 5,000 tokens in debugging and rework: costs do not
  disappear, they move. She introduces "valuemaxxing," a term she attributes to
  Mark Boroditsky, CRO of Nebus, which shifts the conversation from consumption
  to outcomes.
- **[04:37–05:34]** Instead of asking how many tokens were used, teams should
  ask how many deployments were completed, how much developer time was saved,
  how much rework was avoided, and how many vulnerabilities were resolved. As
  models become infrastructure, she argues system effectiveness shifts to the
  system built around the model — context management, workflow orchestration,
  governance, and optimization.
- **[05:34–06:07]** She states that if outcomes matter more than tokens then
  systems matter more than models, and that model orchestration is becoming
  more important than model selection. She cites an IDC prediction that by
  2028, 70% of leading large-scale AI deployments will work across multiple
  models rather than rely on a single model.
- **[06:07–07:10]** Developers and platform leaders are both accountable for
  value-maxing. Developers should treat AI usage like cloud resources,
  databases, or application performance — the objective is to use AI more
  effectively, not less — while platform leaders need visibility into both
  costs and outcomes, should measure value instead of volume, and must build
  accountability, visibility, and shared metrics across engineering workflows.
- **[07:10–08:08]** Platforms must connect AI consumption to outcomes through
  administrative controls (budgets, governance, visibility), analytics, and
  workflow capabilities, skills, and tool integrations that reduce unnecessary
  work and preserve needed context. She closes that the first chapter was
  adoption and the next chapter is value.

## Concepts

- Tokenmaxxing and token minimization
- Activity metrics as proxies for value
- Valuemaxxing (outcome-based AI metrics)
- Agentic AI token consumption
- Context hygiene and architectural context
- Model orchestration versus model selection
- AI efficiency as an engineering skill
- Platform governance, budgets, and analytics

## Relevance to the book

This source supports Chapter 05's evaluation and context-engineering arguments:
it frames why usage and cost dashboards are insufficient evidence of value and
why outcome metrics, context hygiene, and orchestration should be designed
together. It also connects to Chapter 04, since the discussion of agentic
systems planning workflows, calling tools, and coordinating across systems
describes the harness layer around the model, and to Chapter 03's treatment of
running and routing models across a stack.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_FheRqx7DjbU.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
