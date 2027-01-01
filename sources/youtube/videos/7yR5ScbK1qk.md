---
video_id: "7yR5ScbK1qk"
title: "Mixture of Experts: How LLMs get bigger without getting slower"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2025-04-23
url: "https://www.youtube.com/watch?v=7yR5ScbK1qk"
duration: "PT26M42S"
topics:
  - mixture of experts
  - sparse models
  - gating networks
  - Switch Transformer
  - DeepSeekMoE
---

# Mixture of Experts: How LLMs get bigger without getting slower

## One-sentence summary

Julia Turc traces mixture of experts from a 1991 vowel-recognition model to
sparse MoE layers in Transformers, explaining gating, load balancing, and
modern designs such as Mixtral and DeepSeekMoE.

## Key claims

These are the speaker's claims, taken from the timed transcript. Parameter
counts are as she states them.
- **[00:51–02:06]** Mixture of experts increases parameter count without
  blowing up latency, offering a way to scale after data growth slowed. It
  began in 1991 with vowel recognition from two formant values.
- **[02:06–09:45]** The original model had a gating network and seven
  experts; the gate weighted all expert outputs, a dense mixture aimed at
  accuracy. She reproduces the paper in a Colab notebook on artificial and
  original 1952 data.
- **[09:45–11:53]** In 2017 Google revived MoE in sparse form. She says a
  sparse model reached 137 billion total parameters, about 400 times BERT's
  340 million, while using only 15 million active parameters per input.
  Sparse gating keeps only the top K experts.
- **[11:53–15:23]** The 2017 paper noted that top-K sparsity creates
  discontinuities but was not a problem in practice. Noise is added to the
  gating logits to balance load, countering a rich-get-richer effect in
  which early randomly chosen experts get trained first.
- **[15:23–20:13]** MoE became a component inside larger models, first RNNs.
  The Switch Transformer reached 1.6 trillion parameters and worked with a
  single active expert, which she finds surprising. In Transformers, MoE
  replaces the feed-forward network and routes each token separately;
  replacing attention gave marginal gains and unstable training.
- **[20:13–22:53]** Mixtral uses eight experts with two active per token.
  DeepSeekMoE splits experts into more, smaller ones and adds a shared
  expert active for all inputs, and she says Llama 4 appears to follow this
  recipe.
- **[22:53–26:30]** She argues experts must specialize, since otherwise MoE
  would be redundant or require an impossible routing table. Mixtral found
  no obvious topic-based assignment, but older work found patterns such as
  experts focused on articles or adjectives. Parallelizing MoE is hard
  because it sits inside the Transformer block, requiring tools such as
  GShard or DeepSpeed.

## Concepts

- Dense versus sparse mixture of experts
- Gating networks and top-K routing
- Load balancing with noise
- Switch Transformer
- MoE replacing feed-forward layers
- Fine-grained and shared experts
- Expert specialization
- Expert parallelism

## Relevance to the book

This source explains how many current large models grow capacity without
proportional inference cost, relevant to the model landscape in Chapter 02
and serving in Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_7yR5ScbK1qk.md`](transcripts/transcript_7yR5ScbK1qk.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
