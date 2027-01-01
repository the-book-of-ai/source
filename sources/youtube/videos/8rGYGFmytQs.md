---
video_id: "8rGYGFmytQs"
title: "Thinking Machines Lab drops Inkling & Meta’s Muse Spark 1.1"
channel: "IBM Technology"
speaker: "Tim Hwang, Aaron Baughman, Merve Unuvar, Chris Hay"
published: 2026-07-17
url: "https://www.youtube.com/watch?v=8rGYGFmytQs"
duration: "PT39M1S"
topics:
  - open-weight models
  - mixture of experts
  - agentic models
  - interpretability
  - AGI benchmarks
  - model economics
---

# Thinking Machines Lab drops Inkling & Meta’s Muse Spark 1.1

## One-sentence summary

On this Mixture of Experts episode, Tim Hwang, Aaron Baughman, Merve Unuvar,
and Chris Hay debate Thinking Machines' first open-weight model Inkling and its
fine-tuning platform, Meta's closed Muse Spark 1.1, GPT-5.6 Sol's 8% score on
ARC-AGI-3, and Anthropic's "J-space" interpretability paper — arguing that the
competitive question is shifting from leaderboard rank toward customizable,
inspectable, and economical models.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:34–01:28]** Hwang introduces Inkling as the first model release from
  Thinking Machines, the lab associated with former OpenAI CTO Mira Murati: a
  975B total-parameter mixture-of-experts model with 41B active parameters,
  released as an open-source model.
- **[01:59–02:55]** Hay argues the model does not need to be the best in the
  world — frontier labs and Chinese models such as GLM score better — but that
  it is a strong open-weight model from a US lab, heavily influenced by DeepSeek
  architectures, with genuinely token-level multimodal input (small pixel
  patches projected into tokens) and a fast path for speed.
- **[04:37–05:31]** Unuvar highlights the fine-tuning platform: a closed loop
  where the system drafts a plan, generates its own evals and synthetic data,
  runs post-training through the Tinker API, and loads the new weights back into
  its coding harness. She frames the debate as no longer about the leaderboard
  but about whether a better open base plus a fine-tuning platform can beat a
  closed model.
- **[09:44–10:37]** Hay connects Inkling's design choices — dropping RoPE, a
  fast lane for sliding context windows — to the lab's earlier emphasis on
  determinism and reproducibility, arguing that controlled experimentation will
  let them close the gap to the frontier quickly.
- **[11:34–12:26]** Unuvar describes Meta's Muse Spark 1.1 as aimed at agents
  rather than chat: planning, delegating parallel sub-agents to cut latency,
  computer use across apps, an actively managed and compacted million-token
  context, and strong coding harnesses.
- **[17:23–18:14]** Hay calls the Muse Spark release "meh" and closed, is
  skeptical of claims that it beats 4.6 Opus, and argues Meta should have
  released it as an open-weight model to generate community enthusiasm.
- **[20:43–21:39]** On ARC-AGI-3, Unuvar notes GPT-5.6 Sol's roughly 8% score
  against humans at 100%, points out that ARC-AGI-2 scores reached around 92%,
  and argues the field is nowhere near AGI yet.
- **[34:48–35:42]** Baughman calls the consciousness framing of Anthropic's
  J-space paper overhyped, comparing the work to building an fMRI for neural
  networks and pointing to attribution graphs as the real contribution, with
  potential safety uses such as detecting hallucinations and deceptive reasoning.

## Concepts

- Mixture-of-experts open-weight models and active-parameter counts
- Customizable intelligence and fine-tuning platforms (Tinker API)
- Determinism and reproducibility as prerequisites for architectural optimization
- Native multimodal tokenization versus bolted-together encoders
- Agentic model features: planning, sub-agent delegation, computer use, context compaction
- ARC-AGI-3 and competing definitions of AGI
- Mechanistic interpretability: J-space, attribution graphs, logit lens
- Inference cost and power consumption as scaling constraints

## Relevance to the book

This episode supports Chapter 02 and Chapter 03 by contrasting an open-weight,
downloadable mixture-of-experts model with a closed, API-only release, and by
showing how architecture choices (multimodal tokenization, dropped RoPE, fast
paths) are validated through reproducible experiments. It supports Chapter 04
through the discussion of agent-oriented capabilities — planning, sub-agent
delegation, computer use, and long-context compaction — and through the
fine-tuning loop that generates its own evals and synthetic data. For Chapter
05, the panel's debate about monitoring agents only through their outputs versus
inspecting internal state is a direct argument for evaluation and observability
beyond the transcript, while the ARC-AGI-3 and cost-per-task discussion is a
case study in reading benchmarks skeptically.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_8rGYGFmytQs.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
