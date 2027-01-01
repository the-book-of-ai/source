---
video_id: "HbZD0XoN5fc"
title: "What are State Space Models? Redefining AI & Machine Learning with Data"
channel: "IBM Technology"
speaker: "Aaron Baughman"
published: 2026-01-15
url: "https://www.youtube.com/watch?v=HbZD0XoN5fc"
duration: "PT11M40S"
topics:
  - state space models
  - sequence modeling
  - transformer efficiency
  - Mamba
  - GPU memory bandwidth
  - hybrid architectures
---

# What are State Space Models? Redefining AI & Machine Learning with Data

## One-sentence summary

Aaron Baughman explains state space models as memory layers for sequential data, contrasts their linear scaling and compact memory with transformer attention costs, and describes S4, Mamba, and hybrid SSM-transformer models as efficiency-oriented alternatives.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:53]** State space models act as neural memory layers that track hidden patterns over time, remember what happened, update memory as patterns change, and make predictions. Baughman claims that combining SSMs with optimized architectures and hardware makes AI faster and more efficient.
- **[00:53–02:24]** SSMs are described through a state equation, where a state vector evolves over time using matrices and control or noise inputs, and an observation equation that maps hidden state to output. In generative AI, Baughman maps embeddings and prompts to state updates, noise to creativity, and the observation output to the next token.
- **[03:19–04:14]** Baughman claims GPUs are expensive and transformers are inefficient during inference because GPU memory bandwidth is the main bottleneck. He illustrates this with an 8-billion-parameter model that barely fits on an 80 GB A100, citing roughly 64 GB for the KV cache plus 8 GB of weights, reaching about 90% memory capacity.
- **[04:14–05:11]** He claims compute capacity can improve much faster than memory bandwidth, citing a possible 15x compute increase versus a 3x memory and bandwidth improvement. When GPU utilization is low but memory bandwidth is nearly full, adding cores or increasing batch size does not solve the data-movement problem.
- **[05:11–06:09]** Baughman claims transformers scale as O(n²) while SSMs scale as O(n) for long sequences. He says SSMs use an implicit memory structure that stores past information in equations rather than explicit tokens, can model continuous-time signals, and can be combined with transformers to reduce architectural bottlenecks.
- **[07:03–07:38]** The S4 model is presented as a neural layer designed for long sequences and efficient memory, using a continually updated state vector. Baughman contrasts transformers, which remember everything, with SSMs, which remember only what matters.
- **[08:09–09:04]** Mamba builds on S4 by adding selectivity: input-dependent matrices let the model selectively update memory and ignore unimportant tokens. Baughman claims this provides attention-like flexibility without the cost of full attention, using convolutions and simpler multiplications that are more hardware-friendly.
- **[09:40–10:37]** Baughman describes the Mamba family as including Mamba 1 from 2024, multimodal variants, and a more performant Mamba 2. He claims mainstream models such as Granite V4 use hybrid SSM-transformer designs, that hybrid SSMs appear on benchmark leaderboards, and that small models in the 1-billion to 350-million parameter range could run on phones, laptops, CPUs, or consumer-grade GPUs.

## Concepts

- State space models and hidden state
- State and observation equations
- Sequence modeling and long-context processing
- Transformer attention and quadratic scaling
- GPU memory bandwidth and KV cache
- S4 and structured state space layers
- Mamba and input-dependent selectivity
- Hybrid SSM-transformer architectures
- Local inference on consumer hardware

## Relevance to the book

This source supports Chapter 02's treatment of model architectures and foundations by explaining how SSMs differ from transformers in memory and sequence scaling. It also connects to Chapter 03's discussion of local execution and hardware constraints, especially the claim that memory bandwidth, KV cache size, and model size shape what can run on consumer hardware.

## Transcript

The full transcript is
[`transcripts/transcript_HbZD0XoN5fc.md`](transcripts/transcript_HbZD0XoN5fc.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
