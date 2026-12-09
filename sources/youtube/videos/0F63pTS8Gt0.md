---
video_id: "0F63pTS8Gt0"
title: "Avalon Just Beat Strata by 47% on AMD (9x Faster)"
channel: "Kai"
speaker: null
published: 2026-10-31
url: "https://www.youtube.com/watch?v=0F63pTS8Gt0"
duration: "PT27M39S"
topics:
  - amd gpu
  - local inference
  - benchmarks
  - speculative decoding
---

# Avalon Just Beat Strata by 47% on AMD (9x Faster)

## One-sentence summary

Kai argues that the "47% faster" headline for Avalon, a llama.cpp fork, is real but describes one machine (a Radeon RX 7900 XT with a 2020 Ryzen and B450 board), one model, and two different model files, not a general win over Strata. The speed comes from expert caching, overlapping CPU/GPU/PCIe work, and a cheaper speculative draft head, and the lead shrinks or disappears on other hardware.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:27–01:07]** The AMD local-LLM gap is framed as a software problem (ROCm support, kernel tuning) rather than a hardware one, and the "fork beats Strata" headline is treated as a claim to check.
- **[01:07–02:51]** The source is one readme table: Strata 0.1.43 at 61.9 tokens/s versus Avalon at 91 tokens/s on a 7900 XT with Qwen 3 8B Flash Next. Strata's own earlier post reported 41.6 tokens/s against 9.1 for tuned llama.cpp on an RTX 3060.
- **[03:28–05:17]** The protocol was reasonably careful (same machine and night, greedy decoding, 512 tokens, median of three runs), but the two engines ran different model files. Avalon's file is about 88 GB against about 78 GB for Strata's format. Avalon is a llama.cpp fork that borrows ideas from several projects, and its readme says the kernels were written by Claude Opus 5.5 with the author steering.
- **[06:26–08:01]** Test hardware: RX 7900 XT (20 GB) on PCIe 3 through a B450 board, Ryzen 7 3800 XT, and 64 GB DDR4-3200 that the author measured at 33–35 GB/s.
- **[08:40–10:13]** Memory math per token: about 1 GB of expert weights are read per token (125B active parameters, 48 layers, 10 of 512 experts per layer). The speaker estimates a RAM-only ceiling of about 34 tokens/s and about 14 tokens/s if experts cross PCIe 3.
- **[10:53–12:22]** Avalon keeps 9–14 GB of experts in leftover VRAM and computes on the GPU while CPU cores handle misses. The speaker reads this as 49 → 62.4 tokens/s (27%) against Strata with no drafting. The cache gain is the speaker's own estimate.
- **[13:07–14:31]** Speculative drafting on a MoE model is costly because each guessed token activates its own experts. Avalon's draft head agreed with the main model on 80.7% of positions and gave about 1.46× with two guesses. A roughly 1.5 GB head versus Strata's 3.4 GB head is the claimed efficiency edge. Combined, 1.27× × 1.15× ≈ 1.47×, the "47%".
- **[15:20–16:35]** Perplexity (lower is better): Avalon's file scored 1.443 vs Strata's 1.469 in English and 1.331 vs 1.338 in code. The speaker notes perplexity is not task performance, and that the 27% base gain is still partly file versus file.
- **[17:12–19:38]** Strata has shipped 14 releases since the table (now 0.2.8). Its reported AMD gains are on RDNA 4 (R9 700), not RDNA 3. Community Strata results on 7900-class cards sit around 59–62 tokens/s, which the speaker takes as evidence the 61.9 figure is fair.
- **[20:00–22:40]** The lead shrinks off the 7900 XT: one RTX 4090 run at 120.5 tokens/s on a short prompt, which the author called "the same speed as Strata for now"; two W7800s ran slower than one. With 32 GB RAM and memory-mapped weights, a 19,000-token prompt ingestion slowed by about 40%.
- **[23:29–24:59]** Practical guidance: RDNA 3 on Linux → Avalon; Nvidia → roughly tied, try Strata; RDNA 4 → Strata; Windows is not supported (no Vulkan backend). An early bug counted expert file size three times (about 150 GB instead of 53 GB), since fixed. A llama.cpp PR from another developer, still in draft, aims to close the gap upstream.
- **[25:47–26:58]** The four questions for any speed table: which engine version, same model files or not, exact hardware (including motherboard and RAM), and who owns that hardware.

## Concepts

- Mixture of experts: active vs stored parameters
- Expert cache and hit rate; memory bandwidth as the decode ceiling
- Speculative decoding on MoE models (the "MoE tax")
- Perplexity vs task benchmarks
- Benchmark provenance: engine version, model file, hardware

## Relevance to the book

This source supports Chapter 03 (Running a Model) on VRAM, system RAM bandwidth, and why the same model can run at very different speeds on different cards. It also supports Chapter 02 (Models) on quantization format differences and on reading benchmark claims. The "every speed table is a photo of one machine" framing fits the book's general caution about benchmark numbers.

## Transcript

The full transcript is
[`transcripts/transcript_0F63pTS8Gt0.md`](transcripts/transcript_0F63pTS8Gt0.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
