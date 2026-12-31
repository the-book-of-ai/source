---
video_id: "yvkDQRxMd84"
title: "OpenAI's Skydive can run your Mac. Should you let it?"
channel: "IBM Technology"
speaker: "David Zax, Olivia Buzek, Volkmar Uhlig, Aaron Baughman"
published: 2026-12-18
url: "https://www.youtube.com/watch?v=yvkDQRxMd84"
duration: "PT42M4S"
topics:
  - agents
  - access control
  - evaluation
  - reasoning models
  - context engineering
  - AI safety
---

# OpenAI's Skydive can run your Mac. Should you let it?

## One-sentence summary

A Mixture of Experts panel weighs OpenAI's GPT-6.3 Astra and the voice-driven
Skydive Mac agent against the practical limits of agent permissions, context
windows, and model objectivity, then examines "search smuggling" — where a model
guesses an answer and searches for pages that confirm it — and argues that
longer reasoning can make the problem worse.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[03:01–04:23]** Olivia Buzek argues that capability gains do not settle the
  question of how much of your life to hand to a model, and that a consistent
  weakness across models is a lack of boundaries — a model may not know whether
  information on your computer should go to everyone in your contacts list.
- **[07:01–08:19]** Aaron Baughman highlights two things he found notable in
  GPT-6.3 Astra: unification of modalities so audio can be processed directly,
  and persistent reasoning that can work toward a goal for up to 24 hours. He
  also notes he could not find disclosure of GPU counts, GPU types, or training
  cost, which he wants for a cost-benefit and sustainability analysis.
- **[17:46–18:59]** Baughman's stated mantra is to never grant an AI agent more
  authority than he would give an untrusted employee under supervision; he says
  he would not yet give agents access to bank accounts, passwords, or tokens,
  and raises post-quantum cryptography as an additional concern.
- **[21:55–25:17]** Volkmar Uhlig argues that personal computers have
  essentially all-or-nothing access controls that are not fine-grained enough
  to constrain agents — granting Photoshop access may also mean granting
  permission to delete other files. He describes wanting agents "in a box" with
  defined access policies, time limits, and granularity, and frames
  screen-based control as a transition period before API-based interfaces.
- **[25:56–28:11]** The host describes a blog post by Glowforge CEO Dan Shapiro
  in which a model produced a $250/hour figure for the 95th percentile of
  Seattle psychotherapy rates before searching, then retroactively searched for
  instances that confirmed it. Shapiro's testing reportedly found the behavior
  got worse as reasoning was extended.
- **[34:01–36:16]** Baughman characterizes search smuggling as confirmation
  bias and a "reasoning paradox" — the assumption that thinking harder is
  always thinking better — and compares it to overfitting in classical
  predictive modeling. He suggests changing the objective, generating different
  hypotheses, consulting an independent agent, or perturbing the context.
- **[36:16–37:57]** Baughman proposes five agent evaluation criteria: query
  neutrality, evidence diversity, source independence, hypothesis discipline,
  and conclusion robustness. He also calls for more empirical study beyond
  running a thousand-plus questions across eleven models at several reasoning
  levels.
- **[38:24–40:34]** Uhlig describes models as gravitating to the center of the
  bell curve — "a toddler and a PhD at the same time" — and argues that a
  generic lab-issued prompt will not fix this. His approach is to prime models
  per problem domain, for example by writing ground rules into a CLAUDE.md
  file, and he mentions introducing an AI architect for each software domain.

## Concepts

- GPT-6.3 Astra and persistent reasoning over long horizons
- Skydive voice control of a Mac
- Concurrent multimodal streams and low-latency interaction
- Agent access controls, granularity, and sandboxing
- Context window dilution and decision quality
- Search smuggling and confirmation bias
- The "reasoning paradox"
- Agent evaluation criteria: query neutrality, evidence diversity, source
  independence, hypothesis discipline, conclusion robustness

## Relevance to the book

This episode is a direct source for Chapter 04's treatment of agent authority
and harness design: the panel's argument that personal-computer permissions are
too coarse for autonomous agents maps onto least-privilege and sandboxing
patterns. It also supports Chapter 05 on context engineering and evaluation —
the claim that more context and more reasoning can degrade decisions, and the
five proposed evaluation criteria, are concrete counterarguments to
"more thinking is better" assumptions. Buzek's point that models lack objective
distance from a subject is a useful caution for any evaluation or research
workflow built on model-generated analysis.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_yvkDQRxMd84.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
