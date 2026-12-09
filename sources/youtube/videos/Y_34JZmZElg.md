---
video_id: "Y_34JZmZElg"
title: "Everything That Actually Matters for Local AI"
channel: "Kai"
speaker: null
published: 2026-08-02
url: "https://www.youtube.com/watch?v=Y_34JZmZElg"
duration: "PT11M26S"
topics:
  - local inference
  - memory bandwidth
  - quantization
  - kv cache
  - hardware sizing
---

# Everything That Actually Matters for Local AI

## One-sentence summary

Kai argues that five things decide local AI performance — memory bandwidth, bytes read per token (active parameters), whether the model fits, context/KV-cache size, and the actual job — and that buyers comparing compute, parameter counts, or app choice are mostly optimizing the wrong variables.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:14]** Generation is memory-bound: tokens per second is roughly memory bandwidth divided by bytes read per token, with real engines reaching 50–75% of that ceiling; an older 12 GB card at 360 GB/s beats a newer 16 GB card at 288 GB/s, 42 vs 34 tok/s.
- **[01:14–02:39]** The same formula scales from a 3090 (936 GB/s, ~115 tok/s) and 5090 (1,792 GB/s, ~200 tok/s) down to dual-channel desktop RAM (~96 GB/s, ~11 tok/s); prompt processing is instead compute-bound, so the ranking of the two opening cards reverses there (1,480 vs 1,119 tok/s).
- **[02:39–04:02]** Parameter count alone says little: on a 3090 a dense 32B Qwen 3 runs at 35 tok/s while a 30B MoE runs at 153 tok/s, because only active experts are read — but all weights still occupy VRAM, so sparsity buys speed, not space.
- **[04:02–05:24]** Missing VRAM is a cliff: a 14B model falls from 43 tok/s fully on GPU to 12.5 with 40 of 48 layers offloaded and 2.9 on CPU. Quantization (65.5 GB down to under 20 GB for 32B) avoids that, at a cost the speaker puts at ~8% different next-token choices at 4-bit, with reasoning hurt first.
- **[05:24–07:29]** Context can outweigh the model: KV cache on an 8B model grows from ~0.6 GB at 4K tokens to 19 GB at 128K; keys are far more fragile to quantize than values (4-bit keys agree with full precision only 11% of the time), favoring 8-bit keys/4-bit values or architectures like DeepSeek's compressed cache.
- **[07:29–07:56]** In a cited study of 172 billion tokens across 35 open models, moving from 32K to 128K context cost a median 10.5 accuracy points, while 8-bit weights cost under two points.
- **[07:56–09:11]** For a single user, llama.cpp, Ollama, and LM Studio are within a few tok/s (vLLM's advantage is multi-user serving); Ollama's switch to MLX on Mac reportedly raised prompt processing 57% and generation 93%, a bigger gain than a new card.
- **[09:11–10:51]** Economics gate the decision: under about $50/month of API spend cloud wins outright, while a few hundred dollars a month sustained can pay for a machine within half a year; local wins at small, repetitive, private, constant work, and open weights are measured 4–7 months behind the closed frontier.

## Concepts

- Memory bandwidth vs compute: decode vs prefill
- Active vs total parameters in MoE models
- VRAM fit and the offloading cliff
- Quantization ladder and reasoning loss
- KV cache growth and asymmetric key/value quantization
- Context length as an accuracy cost

## Relevance to the book

A compact primer for Chapter 03's hardware sizing, quantization, and KV-cache guidance, with supporting material for Chapter 02 on MoE models. Figures are the speaker's cited measurements as of August 2026 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_Y_34JZmZElg.md`](transcripts/transcript_Y_34JZmZElg.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
