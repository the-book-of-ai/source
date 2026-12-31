---
video_id: "_ZqSFVi6UDY"
title: "Knowing When Not to Use AI: AI Agents vs Rules vs ML"
channel: "IBM Technology"
speaker: "Sam Anthony"
published: 2026-07-23
url: "https://www.youtube.com/watch?v=_ZqSFVi6UDY"
duration: "PT10M35S"
topics:
  - system design
  - ai agents
  - machine learning
  - rule-based systems
  - human-in-the-loop
  - technology selection
---

# Knowing When Not to Use AI: AI Agents vs Rules vs ML

## One-sentence summary

Sam Anthony argues that humans, rules-based code, machine learning, and
generative AI agents are four distinct problem-solving options rather than a
maturity ladder, and that the most important AI skill is knowing when not to
use AI at all.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:39]** Anthony warns that it is easy to fall into the trap of
  using AI for everything, and that choosing whether and at what scale to
  inject AI involves trade-offs across accuracy, cost, complexity, and risk,
  just like any other engineering decision.
- **[00:39–01:20]** He lays out four ways most software and data problems get
  solved: humans for humanity and judgment, rules or code for deterministic
  logic, machine learning for statistical pattern recognition, and generative
  AI systems for flexible reasoning and generation. He stresses these are not
  a ladder you progress through, but distinct options each with a specific
  role.
- **[01:20–03:01]** Humans should drive high-stakes decisions, situations
  requiring ownership or liability, and cases of significant ambiguity —
  examples he gives include hiring, medical diagnosis, legal interpretation,
  and large-scale strategy or financial decisions — because human judgment is
  high quality but expensive, slow, and hard to scale. Rules-based systems fit
  tasks where logic is known and explicit, requirements are stable, and errors
  are unacceptable, such as payment processing, input validation, data
  transformations, and security and access control; code is fast, cheap,
  reliable, interpretable, and straightforward to test, debug, and scale.
- **[04:10–04:45]** Rules break down when conditions constantly change and
  logic becomes too complex — a static rule like flagging transactions over
  $1,000 becomes useless against attackers whose behavior evolves. Machine
  learning excels at learning patterns in structured data and making
  probabilistic predictions when patterns exist but aren't obvious, rules are
  too complex to define manually, and predictions are needed.
- **[05:13–06:10]** Machine learning models scale well and are generally
  predictable, but require more monitoring and ongoing maintenance due to
  model drift, have low flexibility outside the initially defined problem
  scope, and offer varying degrees of explainability. Generative AI systems
  like LLMs and agents are best when inputs are unstructured, tasks require
  interpretation or transformation, flexibility matters more than precision,
  and some error is tolerated.
- **[07:01–07:41]** The trade-off for generative AI is non-determinism, which
  makes testing difficult, means correctness is not guaranteed across runs,
  and tends to be significantly more costly at scale. Anthony frames the key
  question as how much non-determinism and uncertainty you are willing to
  tolerate.
- **[07:41–09:03]** He argues hybrid systems tend to be the most successful —
  for example, using a calculator tool with code and math for determinism,
  traditional machine learning to identify spending trends, and an LLM to
  generate the final natural-language report. He offers a heuristic: humans
  for judgment, accountability, ethics, and high-risk workflows; rules or
  traditional code for clearly defined, stable logic; traditional machine
  learning for patterns and predictions in past data; and generative AI for
  interpreting, generating, or reasoning over complex inputs where flexibility
  matters more than precision.
- **[09:41–10:13]** Anthony claims most failures to reach production come not
  from bad models but from choosing the wrong system in the first place, and
  that the most successful AI systems likely won't be the ones using the most
  AI — the most important AI skill is knowing when not to use it.

## Concepts

- Four problem-solving options: humans, rules/code, machine learning, generative AI
- Deterministic logic versus probabilistic prediction
- Human accountability, liability, and edge-case judgment
- Model drift, monitoring, and explainability limits
- Non-determinism as the core cost of LLM and agent systems
- Hybrid architectures combining tools, ML, and LLMs
- Technology-to-use-case matching heuristic
- Knowing when not to use AI

## Relevance to the book

This source is a direct fit for Chapter 04 (Agents & Harnesses) and Chapter 05
(Building a Stack / Context Engineering / Evaluation): it explains why agentic
systems should be composed with deterministic tools and traditional ML rather
than replacing them, and why non-determinism drives the evaluation and testing
burden. It also supports Chapter 01's framing of AI as an engineering decision
with explicit trade-offs in accuracy, cost, complexity, and risk.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript__ZqSFVi6UDY.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
