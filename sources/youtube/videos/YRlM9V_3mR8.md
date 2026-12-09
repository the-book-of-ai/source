---
video_id: "YRlM9V_3mR8"
title: "Laguna S 2.1: The Best Local Model? Beats GLM 5.2"
channel: "Kai"
speaker: null
published: 2026-07-28
url: "https://www.youtube.com/watch?v=YRlM9V_3mR8"
duration: "PT9M54S"
topics:
  - open-weight models
  - local inference
  - coding models
  - mixture of experts
---

# Laguna S 2.1: The Best Local Model? Beats GLM 5.2

## One-sentence summary

Kai argues that Poolside's Laguna S 2.1 is a significant Western open-weight local model because its 118B-parameter MoE design activates only about 8B parameters per token, letting it fit on desktop hardware and trade blows with the much larger GLM 5.2 on some coding benchmarks, though not beat it overall.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:34]** For two years, the speaker says, the best downloadable self-hosted models came mainly from Chinese labs such as GLM, DeepSeek, Qwen, and Kimi, leaving a gap for Western users who need open, trusted, local models.
- **[01:34–03:12]** Laguna S 2.1 ships under what the speaker calls the real open OpenMDW license. Its MoE router activates about 8B of 118B parameters per token, roughly 7%, and the model is said to read a million tokens at once.
- **[03:12–04:26]** Poolside's cited figures put Laguna at 78.5% on SWE-Bench Multilingual, ahead of GLM, at 40% on a hard agentic benchmark versus 9% for a cited 1.6-trillion-parameter DeepSeek model, and at 46 vs 27 on codebase question answering.
- **[04:26–04:50]** The win is split: the speaker says GLM 5.2, at 740B parameters, still leads on terminal tasks 81 to 70 and on SWE Pro 62 to 59.
- **[04:50–05:39]** Max thinking mode raises the cited agentic score from 16% to 40% but burns roughly 2.5x as many tokens. At 4-bit, Laguna is 59 GB and is said to run at 50–77 tok/s on a roughly $4,000 DGX Spark with 128 GB unified memory.
- **[05:39–07:00]** A cheaper path uses 64 GB of DDR4 system RAM plus a 12 GB GPU: the IQ4_XS quant is 57.6 GB, with a llama.cpp setting of 46 pushing expert layers into system RAM; the real requirement is stated as about 62 GB usable RAM plus 12 GB VRAM.
- **[07:00–08:36]** Poolside was founded in 2023 by Eiso Kant and former GitHub CTO Jason Warner, has raised over $600M with up to $1B more from Nvidia, and trained the model in under nine weeks on roughly 4,000 H200s over 30 trillion tokens, using reinforcement learning in 8-bit precision.
- **[08:36–09:24]** All launch benchmarks come from Poolside and had not been independently reproduced at launch; Claude still leads Laguna 88 to 70 on terminal tasks, and the speaker warns that benchmark results may not transfer to a user's own codebase.

## Concepts

- Mixture of experts: total vs active parameters
- Open-weight licensing (OpenMDW)
- Quantization for desktop inference
- MoE offloading to system RAM in llama.cpp
- Vendor benchmarks vs independent reproduction
- Max thinking mode and token cost
- Local vs API inference for agents

## Relevance to the book

Supports Chapter 02's coverage of open-weight coding models and MoE design, and Chapter 03's hardware sizing for local inference, including DGX Spark, unified memory, and RAM-offloading trade-offs. All benchmark figures are Poolside's launch claims as reported by the speaker and should be independently checked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_YRlM9V_3mR8.md`](transcripts/transcript_YRlM9V_3mR8.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
