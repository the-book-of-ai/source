---
video_id: "t3YJ5hKiMQ0"
title: "Building makemore Part 5: Building a WaveNet"
channel: "Andrej Karpathy"
speaker: null
published: 2022-11-21
url: "https://www.youtube.com/watch?v=t3YJ5hKiMQ0"
duration: "PT56M21S"
topics:
  - neural networks
  - wavenet
  - character-level language models
  - pytorch
---

# Building makemore Part 5: Building a WaveNet

## One-sentence summary

Karpathy continues the makemore series by reorganizing the code into
PyTorch-like layers and containers, then replaces the flat multilayer
perceptron with a WaveNet-style hierarchy that fuses characters two at a time,
fixing a BatchNorm bug along the way and lowering validation loss from 2.10
to 1.993.

## Key claims

These are the speaker's claims, taken from the timed automatic-caption
transcript. Loss values are as stated in the video. They have not been
checked by rerunning the code.

- **[00:02–01:38]** The goal is to use more than three characters of context
  and fuse them gradually in a deeper model instead of squashing them into one
  hidden layer, which leads to an architecture like WaveNet, a 2016
  autoregressive model for audio.
- **[01:38–06:28]** The starter code comes from Part 3 and uses layer modules
  modeled on torch.nn, including Linear, BatchNorm1d, and Tanh. The previous
  model had about 12,000 parameters and a validation loss of 2.10.
- **[06:28–08:47]** He smooths the noisy loss plot by reshaping the list of
  losses with tensor views and averaging.
- **[08:47–16:49]** He adds an Embedding layer and a Flatten layer, then a
  Sequential container, so the model can be called directly. A bug appeared
  because BatchNorm was left in training mode while sampling a single example,
  which produced NaNs.
- **[16:49–21:35]** Raising the context from 3 to 8 characters in the flat
  model improved validation loss from 2.10 to 2.02, which he treats as a
  rough baseline.
- **[21:35–37:20]** He implements the hierarchical fusion by reshaping so
  that pairs of consecutive characters are processed in parallel, relying on
  matrix multiplication applying to the last dimension. With about 22,000
  parameters, matching the baseline, validation loss was 2.029 against 2.027
  before, so no gain yet.
- **[38:07–45:19]** He finds that BatchNorm1d averaged only over the first
  dimension of its new three-dimensional input, and fixes it by reducing over
  dimensions 0 and 1. After the fix, validation loss was 2.022. He notes his
  layout differs from PyTorch's, which expects channels second.
- **[45:19–47:44]** Scaling to 24-dimensional embeddings and more hidden
  units, about 76,000 parameters, reached a validation loss of 1.993. He says
  he has no experimental harness and is mostly guessing at hyperparameters,
  and that he did not implement WaveNet's gated layers, residual connections,
  or skip connections.
- **[47:44–50:54]** He explains that dilated causal convolutions are an
  efficiency detail: they slide the same computation over the sequence and
  reuse shared intermediate results, without changing the model.
- **[50:54–54:54]** He says the series has effectively reimplemented
  torch.nn and will use it directly going forward, describes prototyping in
  notebooks before moving code into a repository, and invites viewers to try
  to beat 1.993.

## Concepts

- Character-level language modeling
- Layer modules and Sequential containers
- BatchNorm training versus evaluation mode
- Hierarchical fusion of context
- BatchNorm over multiple batch dimensions
- Dilated causal convolutions
- Experimental harnesses

## Relevance to the book

The lecture is background on how neural network layers and architectures are
built and debugged, which helps explain the models discussed in Chapter 02.
It is a teaching source rather than guidance on current agent tooling.

## Transcript

The full transcript is
[`transcripts/transcript_t3YJ5hKiMQ0.md`](transcripts/transcript_t3YJ5hKiMQ0.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes are in
[`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
