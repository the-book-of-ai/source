---
video_id: "jNPmSjrxGtY"
title: "Diffusion Transformers (ViT, DiT, MMDiT)"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2026-02-03
url: "https://www.youtube.com/watch?v=jNPmSjrxGtY"
duration: "PT18M14S"
topics:
  - Vision Transformer
  - Diffusion Transformer
  - MMDiT
  - image generation
  - conditioning
---

# Diffusion Transformers (ViT, DiT, MMDiT)

## One-sentence summary

Julia Turc builds up the Vision Transformer, Diffusion Transformer, and
Multimodal Diffusion Transformer as incremental adaptations that let
Transformers handle images and respond to text prompts.

## Key claims

These are the speaker's claims, taken from the timed transcript.
- **[00:00–00:51]** Moving Transformers from language to vision raised two
  questions: how to turn continuous images into token-like sequences, and
  how to condition generation on text prompts. She presents ViT, DiT, and
  MMDiT as answers.
- **[00:51–02:14]** The original translation Transformer had a bidirectional
  encoder and a causal decoder. Because images are processed holistically,
  most Vision Transformers borrow only the encoder.
- **[02:14–03:35]** Self-attention lets each pixel see the whole image,
  unlike local convolutions, but pixel-level attention is quadratic; a 256
  by 256 image leads to billions of computations.
- **[03:35–05:33]** ViT splits an image into 16 by 16 pixel patches, giving
  256 tokens and about 65,000 computations, flattens and projects them, adds
  position embeddings, and uses a BERT-style CLS token whose output feeds a
  classification head.
- **[05:33–08:01]** Image diffusion models moved from convolutional U-Nets
  to DiT. Diffusion gradually adds noise and learns to reverse it, usually
  in a compressed latent space produced by a VAE, and the model needs the
  time step and a conditioning signal as inputs.
- **[08:01–09:54]** DiT patches the latent, projects it, and outputs a
  same-shaped result through regression heads and unpatching, using
  sinusoidal time embeddings and learned class embeddings.
- **[09:54–11:07]** Of four conditioning options, concatenating time and
  class as extra tokens works but makes them compete for attention, while
  cross-attention avoids that at the highest cost, about 15% more gigaflops.
- **[11:07–14:33]** Adaptive layer norm, inspired by FiLM, derives
  per-feature scale and shift parameters from the time and class embeddings,
  letting the model emphasize coarse structure early and fine detail later.
- **[14:33–15:54]** AdaLN-Zero adds a conditioning-dependent scale before
  the residual connection, initialized to zero so upper layers are ignored
  early in training, which stabilizes learning.
- **[15:54–18:06]** PixArt-alpha added text prompts through cross-attention
  with T5 embeddings, but static text tokens limit tasks such as image
  editing. MMDiT gives image and text separate encoders that interact
  through joint attention over the concatenated sequence. She notes DiT and
  MMDiT later became building blocks for video generation.

## Concepts

- Vision Transformer and patch tokenization
- Latent diffusion and VAEs
- Diffusion Transformer
- Conditioning via tokens, cross-attention, and adaptive layer norm
- adaLN-Zero
- PixArt-alpha
- Multimodal Diffusion Transformer and joint attention

## Relevance to the book

This source explains how Transformer architectures extend beyond text to
images and video, background for the model landscape in Chapter 02.

## Transcript

The full transcript is
[`transcripts/transcript_jNPmSjrxGtY.md`](transcripts/transcript_jNPmSjrxGtY.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
