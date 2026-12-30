---
video_id: "WBm0nyDkVYM"
title: "The myth of 1-bit LLMs | Quantization-Aware Training"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2025-05-28
url: "https://www.youtube.com/watch?v=WBm0nyDkVYM"
duration: "PT24M37S"
topics:
  - 1-bit LLMs
  - BitNet
  - ternary weights
  - quantization-aware training
  - bit packing
---

# The myth of 1-bit LLMs | Quantization-Aware Training

## One-sentence summary

Julia Turc explains that so-called 1-bit LLMs such as Microsoft's BitNet use
binary or ternary weights inside BitLinear layers trained with
quantization-aware training, and assesses how well the released model
performs.

## Key claims

These are the speaker's claims, taken from the timed transcript. Speed and
benchmark figures are as she reports them.
- **[00:02–02:54]** She calls Microsoft's term one-bit LLM more of a
  metaphor. Binary weights are -1 and +1, and ternary variants add 0 to
  ignore irrelevant features, needing at least log2(3), or 1.58, bits. The
  motivation is faster inference and lower memory use.
- **[02:54–05:12]** She says BitNet runs inference nine times faster on GPUs
  and six times faster on CPUs than full-precision models with the same
  parameter count. Binary models date back to 2015 image classifiers, and
  Microsoft open-sourced a 2-billion-parameter ternary BitNet in April 2025,
  while the paper mentions models up to 70 billion.
- **[05:12–10:16]** BitNet replaces linear layers with BitLinear, which
  multiplies 8-bit activations by ternary weights, while parts such as token
  embeddings stay in full precision. Ternary multiplication reduces to
  additions and subtractions, and a layer norm before activation
  quantization helps with symmetry and outliers.
- **[10:16–14:59]** Quantization-aware training keeps a full-precision
  master copy of the weights for the backward pass and quantizes them on the
  fly for the forward pass. The straight-through estimator treats rounding
  as if it had derivative one. She cites a Meta paper recommending 90%
  full-precision pre-training and 10% QAT, and notes QAT does not make
  training more efficient.
- **[14:59–20:32]** Hardware lacks a native 2-bit type. Bit packing stores
  four 2-bit weights in a byte, and BitNet's lookup-table encoding stores
  three ternary weights in five bits, about 1.67 bits per weight, with a TL1
  variant storing two weights in four bits. Cached partial sums speed up
  computation, and Microsoft released bitnet.cpp for running ternary models.
- **[20:32–24:37]** In her own tests the 2-billion-parameter demo gave weak
  answers. She says BitNet placed just behind Qwen 2.5 on benchmarks while
  taking six times less memory, and that Meta's scaling laws hold for
  low-bit models, so the unreleased 70-billion model is likely much better.
  She expects more providers to pursue low-bit models.

## Concepts

- Binary and ternary weights
- BitLinear layers
- Quantization-aware training
- Straight-through estimator
- Bit packing and lookup tables
- bitnet.cpp
- Low-bit scaling laws

## Relevance to the book

This source explains extreme quantization for running models on local
hardware and the gap between headline claims and released models, relevant
to Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_WBm0nyDkVYM.md`](transcripts/transcript_WBm0nyDkVYM.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
