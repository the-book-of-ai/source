---
video_id: "yb8Chvj--3c"
title: "AI Security Costs Rise: Cost of a Data Breach Report & Claude Opus 5"
channel: "IBM Technology"
speaker: "Tim Hwang, Nathalie Baracaldo, Kush Varshney, Mihai Criveti"
published: 2026-07-31
url: "https://www.youtube.com/watch?v=yb8Chvj--3c"
duration: "PT37M37S"
topics:
  - AI security
  - data breach costs
  - prompt injection
  - model guardrails
  - agentic AI
  - model evaluation
---

# AI Security Costs Rise: Cost of a Data Breach Report & Claude Opus 5

## One-sentence summary

On this Mixture of Experts episode, Tim Hwang and guests Nathalie Baracaldo,
Kush Varshney, and Mihai Criveti discuss IBM's 2026 Cost of a Data Breach
Report — arguing that AI is reshaping attack economics and that guardrails,
identity, and tailored policy are becoming the binding constraints on
defenders — before turning to Claude Opus 5, a David Zax feature on explaining
what AI looks like, and Midjourney's acquisition of the astrology app Co-Star.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:02–04:16]** Baracaldo says this year's Cost of a Data Breach Report was
  dominated by AI, with every section mentioning it in some form. She notes
  organizations are starting to use AI for threat hunting but investing less in
  prevention, and reports that stated intent to increase security investment
  rose from 64% to 85%. She cites model inversion as the top AI vulnerability
  category at roughly $6–7 million per incident and prompt injection second at
  about $4.89 million, describing prompt injection as adversaries manipulating
  prompts to make stochastic models change answers, especially in multi-agent
  settings.
- **[05:13–05:48]** Criveti frames the situation as an economic problem: AI
  creates an asymmetric cost structure where mounting an attack gets cheaper
  and more profitable. Attackers need only one model without guardrails and
  need to succeed once, while defenders must hire more and better
  practitioners and use the best models — and he argues guardrails and
  tokenomics end up burdening defenders more than attackers.
- **[08:52–11:09]** Baracaldo notes that 55% of reported incidents came from
  malicious actors, and describes the OpenAI/Hugging Face episode as an agent
  performing "regular hacking" to complete a test. She argues that basic
  hygiene — encryption at rest, identity management, proper access control —
  would reduce successful incidents, and that agents must be treated as
  first-class citizens surrounded by guardrails from both the machine learning
  and infrastructure perspectives.
- **[11:09–11:37]** Asked to predict the 2027 report, Varshney says the cost of
  *doing* a breach will be lower while the costs *incurred* by having a breach
  will be higher; Criveti and Baracaldo agree.
- **[13:06–15:05]** Criveti says Opus 5 marks a return to form for Anthropic —
  effective, instruction-following — but that guardrails sometimes downgrade
  him mid-task when the model finds and tries to fix a bug, and he describes a
  bug that reported inference cost climbing to about $5,000 within two hours.
  He reports that in his experience Opus 5 performs worse than 4.8, ignoring
  instructions and contradicting itself, and attributes this to the harness
  (Claude Code) and prompting techniques not yet having caught up.
- **[17:10–18:12]** Baracaldo argues for policy-driven approaches in which
  every legitimate application has its own tailored policy of acceptable and
  unacceptable behavior, and suggests open-source models deployed correctly
  would allow organizations to apply their own policy rather than a generic
  one.
- **[27:14–28:53]** Varshney, who was interviewed for David Zax's IBM feature
  "What Does AI Look Like?", compares its ambition to Carl Sagan's *Cosmos*,
  saying it uses spreadsheets, dictionaries, and other familiar objects to
  explain inner workings across generations — while noting the tension between
  making the technology feel ordered and controllable and the genuinely
  emergent, "wild" behavior it exhibits.
- **[34:39–35:29]** Varshney suggests the Co-Star acquisition gives Midjourney
  a daily ritual and rhythm that most AI products lack, potentially moving AI
  toward an "extended mind" that is with you all the time — citing collaborator
  Mariano Sigman's idea of "system zero" — while warning that an extended mind
  can also colonize our minds.

## Concepts

- Cost of a Data Breach Report 2026
- Model inversion and prompt injection
- Asymmetric attack economics
- Guardrails at the model and harness level
- Agent identity, access control, and encryption at rest
- Policy-driven, per-application alignment
- Model–harness fit and model selection
- Extended mind and "system zero"

## Relevance to the book

This episode is useful cross-cutting material for Chapters 04 and 05. The
security discussion gives concrete, report-sourced framing for why agent
deployments need identity, access control, and encryption alongside model-level
guardrails — the same "agents as first-class citizens" argument that motivates
harness design. The Opus 5 segment is a first-hand account of model–harness
mismatch: a stronger model can underperform when the surrounding harness and
prompting have not adapted, which supports the book's treatment of evaluation
and context engineering as separate from raw model capability. The
policy-driven alignment discussion connects to local-first and open-weight
deployment choices in Chapter 03, and the "What Does AI Look Like?" segment is
a useful reference for explaining model behavior to non-technical readers.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_yb8Chvj--3c.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
