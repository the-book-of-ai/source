---
video_id: "mtk8p8czzDU"
title: "Best Local AI Models For Your Every GPU 2026"
channel: "Kai"
speaker: null
published: 2026-07-30
url: "https://www.youtube.com/watch?v=mtk8p8czzDU"
duration: "PT13M37S"
topics:
  - local models
  - quantization
  - hardware tiers
  - model selection
---

# Best Local AI Models For Your Every GPU 2026

## One-sentence summary

Kai argues your memory size, not parameter count, picks your local model, and walks a five-rung ladder — Nanbeige 3B at 4–8 GB, Prism ML's ternary Bonsai 27B at 8–24 GB, Qwen 3.6 27B with Thinking Cap at 24–96 GB, Poolside Laguna S2.1 on a DGX Spark at 96–192 GB, and Motif 3 above that — while noting the closed frontier still leads.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:21]** Stop asking for the best local model: how much memory your card has decides what you can run, and a compressed 27B model can now fit in less memory than some 3B models from last year.
- **[01:21–02:45]** At 4–8 GB, Nanbeige 4.2 (3B) uses a looped transformer that re-runs its layers; Kai claims it beats Qwen 3.5 9B and Gemma 4 12B on agent/coding tasks, resolves 63% on SWE-bench Verified, scores 87 on GPQA Diamond, and runs in ~2 GB with 256K context.
- **[03:32–04:47]** At 8–24 GB, Prism ML's Bonsai retrains Qwen's 27B weights to ternary -1/0/+1 (under 2 bits/weight): 5.9 GB quality and 3.9 GB tiny builds, the latter claimed as the first 27B-class model on an iPhone, retaining 95% (ternary) and 90% (1-bit) of original scores.
- **[04:47–05:26]** Kai claims Bonsai's 1-bit build beats a 4-bit build of the same model while using 2.5x less memory, runs over 160 tok/s on an RTX 5090, is Apache 2.0, and runs via MLX on Mac and CUDA on Nvidia with 262K context — "intelligence density."
- **[05:26–06:44]** At 24–96 GB, run Qwen 3.6 27B dense at full quality (~54 GB full precision, 87.8 GPQA Diamond claimed), where it finally fits with headroom for long context.
- **[06:44–07:26]** Bottlecap AI's Thinking Cap fine-tune, from Word2Vec inventor Tomas Mikolov's team, is claimed to reach the same quality with about half the reasoning tokens and up to 10x faster completion on some prompts — no smarter, just less overthinking.
- **[07:26–08:55]** At 96–192 GB, Nvidia's DGX Spark (128 GB unified, ~$4,000) suits Poolside's Laguna S2.1, a 118B MoE with 8B active that claims 70% on Terminal-Bench, beating a 1.6T DeepSeek flagship, and 40% on a harder DeepSWE-style test.
- **[08:55–09:52]** In one claimed 50-minute unaided run Laguna built a working browser engine and verified rendering pixel-for-pixel against Chromium; Kai notes it can overthink simple tasks and fumble unfamiliar tool formats, and ships with up to 1M context.
- **[10:22–11:15]** Above 192 GB, Korea's Motif 3 (314B MoE, ~13B active, built from scratch) is ranked third-best open-weight model on Artificial Analysis, behind only Kimi K3 (2.8T) and GLM 5.2, landing around 300 GB at 8-bit.
- **[12:03–13:00]** Honest catch: none of these are GPT-5.6 or Claude Fable — the closed frontier sits around 90 on these coding tests; choose the biggest model that fits with room for context, and start with Ollama or LM Studio in about 10 minutes.

## Concepts

- Intelligence density and ternary/1-bit quantization
- Looped transformers
- Mixture of experts: total vs active parameters
- Reasoning-token overhead and efficiency fine-tunes
- Memory-tier model selection
- Unified memory vs VRAM

## Relevance to the book

A ready-made selection ladder for Chapter 02's model families and quantization coverage and Chapter 03's hardware sizing: it pairs each memory tier with a named model, size on disk, and caveat, and its "biggest that fits, with context headroom" rule is a practical heuristic for readers. All benchmark scores are the speaker's/vendor's claims as of 2026-07-30 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_mtk8p8czzDU.md`](transcripts/transcript_mtk8p8czzDU.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
