---
video_id: "KnCRTP11p5U"
title: "Why are Transformers replacing CNNs?"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2025-12-01
url: "https://www.youtube.com/watch?v=KnCRTP11p5U"
duration: "PT16M56S"
topics:
  - Transformers
  - convolutional neural networks
  - self-attention
  - computer vision
  - inductive bias
---

# Why are Transformers replacing CNNs?

## One-sentence summary

Julia Turc explains why Transformers displaced CNNs in vision:
self-attention is a strict superset of convolution, it maps well onto
parallel accelerators, and it works across modalities.

## Key claims

These are the speaker's claims, taken from the timed transcript.
- **[00:02–01:23]** A ChatGPT-generated cat with macaw feathers is labeled
  macaw by ResNet, a CNN, and Egyptian cat by Google's Vision Transformer,
  motivating the question of why a language-inspired architecture beat one
  designed for images.
- **[01:23–04:43]** Convolution slides a small kernel over the image and
  computes dot products with local neighborhoods. Deep learning learns 3D
  kernels that mix channels, and CNNs alternate convolutional layers, which
  add channels, with pooling layers, which shrink spatial size.
- **[04:43–07:07]** CNNs carry a strong inductive bias, which prunes bad
  solutions but may exclude the best. Their assumptions are locality, which
  can make them favor texture over shape, as in the macaw example;
  translation invariance; and hierarchical structure.
- **[07:07–09:46]** Transformers trade higher bias for higher variance
  through self-attention, a soft retrieval in which each query pixel forms a
  weighted sum of key pixels using softmax-normalized similarity scores,
  with learned query, key, and value projections.
- **[09:46–14:18]** Self-attention can relate any two pixels in one step. A
  cited theorem says multi-head self-attention with N heads can express any
  convolution with kernel size square root of N, because each head can be
  made to attend to one relative position; she shows trained
  digit-recognition heads with convolution-like patterns.
- **[14:18–15:10]** Transformers arrived in 2017 alongside Tensor Cores and
  Google's first TPUs. Attention processes all queries in parallel, while
  CNN information flow is limited by locality, so long-range communication
  needs many layers.
- **[15:10–16:41]** Self-attention applies across text, images, audio, and
  video, whereas CNN biases do not transfer well to text. She defers the
  cost of pixel-level attention to the next video on ViT and DiT.

## Concepts

- Convolution and kernels
- Inductive bias versus variance
- Locality, translation invariance, and hierarchy
- Self-attention as soft retrieval
- Attention as a superset of convolution
- Hardware parallelism
- Multimodality

## Relevance to the book

This source explains why one architecture came to dominate both language and
vision, background for the model landscape in Chapter 02.

## Transcript

The full transcript is
[`transcripts/transcript_KnCRTP11p5U.md`](transcripts/transcript_KnCRTP11p5U.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
