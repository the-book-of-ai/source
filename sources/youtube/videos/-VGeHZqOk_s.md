---
video_id: "-VGeHZqOk_s"
title: "Why are diffusion LLMs so fast?"
channel: "Julia Turc"
speaker: "Julia Turc; Stefano Ermon"
published: 2026-02-09
url: "https://www.youtube.com/watch?v=-VGeHZqOk_s"
duration: "PT22M15S"
topics:
  - diffusion LLMs
  - inference speed
  - distillation
  - KV caching
  - block diffusion
---

# Why are diffusion LLMs so fast?

## One-sentence summary

Julia Turc, with comments from Inception's Stefano Ermon, surveys training
and inference techniques that make diffusion LLMs fast, from
self-distillation and guided unmasking to approximate KV caching and block
diffusion.

## Key claims

These are the speaker's claims, taken from the timed transcript, including
comments from Stefano Ermon. The video is a paid collaboration with
Inception. Speed figures are as reported in the video.
- **[00:06–01:48]** Autoregressive LLMs are limited by generating one token
  at a time, while diffusion LLMs draft a whole response and refine it. She
  says Inception's Mercury Coder is five times faster than similarly sized
  autoregressive models, and Ermon says diffusion LLMs are far from even a
  local optimum.
- **[01:48–03:06]** Diffusion LLMs reduce inference complexity from linear
  in output length to a constant number of steps, but only if few refinement
  steps are needed and each costs about as much as one autoregressive pass.
- **[03:06–05:00]** Early LLaDA needed up to a thousand steps and was only
  marginally faster. Ermon notes diffusion models can decouple training and
  inference choices more than autoregressive models can.
- **[05:00–08:10]** Long corruption paths help training but slow inference.
  Self-distillation through time trains a student copy to match every second
  teacher state, halving steps, and can be repeated. Curriculum learning
  trains on easier, cleaner states first, which she says makes the model
  more efficient per step.
- **[08:10–11:24]** For masked diffusion, the sampler decides which tokens
  to commit. Random remasking matches training but is suboptimal, and
  confidence-based remasking helps, but tokens predicted in parallel can
  conflict, such as naming Madrid twice, and confidence scores cannot catch
  this.
- **[11:24–13:19]** FlashDLM's guided diffusion uses a lightweight
  autoregressive model as a verifier that checks newly unmasked tokens in
  one forward pass; she says it was 12 times faster than LLaDA.
- **[13:19–14:45]** Ermon says existing serving engines could not run
  diffusion LLMs, so Inception built its own, and that KV caching is harder
  because no context stays fixed.
- **[14:45–19:04]** KV caching relies on causal attention keeping earlier
  embeddings stable, but diffusion models use bidirectional attention, so
  each change invalidates the whole window. Approximate caches exploit
  prompt embeddings changing little and response embeddings stabilizing
  after unmasking, with periodic refreshes.
- **[19:04–20:26]** Block diffusion generates blocks left to right while
  diffusing within each block, allowing exact KV caching of finished blocks
  and variable-length generation that stops at the end-of-sequence token.
- **[20:26–21:51]** Ermon sees diffusion as a replacement for autoregressive
  models because of how it scales at inference. She points to open models on
  Hugging Face and Inception's API, including fill-in-the-middle for code
  completion.

## Concepts

- Autoregressive versus diffusion LLMs
- Self-distillation through time
- Curriculum learning
- Confidence-based unmasking
- Guided diffusion
- Approximate and delayed KV caching
- Block diffusion

## Relevance to the book

This source explains techniques that trade compute for latency in text
generation, relevant to model speed and cost in Chapter 02 and serving in
Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_-VGeHZqOk_s.md`](transcripts/transcript_-VGeHZqOk_s.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
