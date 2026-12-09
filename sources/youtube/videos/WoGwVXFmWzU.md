---
video_id: "WoGwVXFmWzU"
title: "How Fast Is Local AI on Your Mac? (Every Chip, M1 to M6)"
channel: "Kai"
speaker: null
published: 2026-09-30
url: "https://www.youtube.com/watch?v=WoGwVXFmWzU"
duration: "PT16M21S"
topics:
  - apple silicon
  - local inference
  - memory bandwidth
  - llama.cpp
  - mac buying guide
---

# How Fast Is Local AI on Your Mac? (Every Chip, M1 to M6)

## One-sentence summary

Kai argues that headline chip comparisons mislead local-AI buyers because prefill (reading the prompt) is compute-bound while decode (writing the answer) is memory-bandwidth-bound, so the correct buying order is memory capacity first, bandwidth second, chip generation third — with an older Max often beating a newer base chip for chat, and M5-or-later only clearly winning for long-prompt agent workloads.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:38–03:17]** Local inference does two jobs: prefill, which processes the whole prompt at once and speeds up with more math units, and decode, which generates one token at a time and is capped by memory bandwidth divided by model size — for Qwen3 27B at 4-bit (~16 GB) the M6 Mac mini's 170 GB/s gives a ~10.6 tok/s ceiling (9.7 measured) versus the M1 Max's 400 GB/s giving ~25 (19.8 measured).
- **[03:17–05:16]** Popular staircase charts that rank M1 through M6 model rather than measure one speed; in a GitHub llama.cpp thread (opened November 2023) where owners run the same 7B benchmark, an M1 Max writes at 61 tok/s versus a 2024 M4 Pro at 51 tok/s, an M1 Ultra ties an M4 Max, and the M3 Pro writes about 20% slower than the M2 Pro after a bandwidth cut.
- **[05:16–07:14]** The same chip name hides different hardware: an M4 Max is either 410 or 546 GB/s and an M5 Max 460 or 614 GB/s (the cheaper one writes about a quarter slower), a 16 GB M6 runs at 153 GB/s like the M5 and only reaches 170 GB/s at 24/32 GB, and the 32-core M4/M5 Max tops out at 36 GB so it cannot load a 70B model at 4-bit (~40 GB).
- **[07:14–08:36]** The M5's GPU neural accelerators are a genuine prefill leap — 3,220 tok/s versus the M4 Max's 886 tok/s (3.6x) in the same llama.cpp thread, not Apple's cherry-picked 13.5x — but only with software that knows they exist (an old 2023 build ran ~990 tok/s), while decode rose only 25% on a bandwidth bump.
- **[09:15–10:51]** Agents send roughly 30,000 tokens of context per call: a measured 32,000-token prompt took over 500 seconds to first token on an M1 Max with a 27B model versus under a minute on an M5 Max, whereas a 1,000-token question with a 500-token answer took about 10 seconds on the M1 Max versus 17 seconds on a base M5, with the crossover at roughly 30 prompt tokens per answer token.
- **[10:51–11:46]** Memory is the hard gate: a 16 GB Mac gives the GPU about 12.7 GB, so a 16 GB 27B model cannot run at all; 24 GB barely loads it, 32 GB makes it usable day-to-day, and "64 is when it starts being actually useful," including room for 70B models.
- **[11:46–13:18]** Software alone can dwarf hardware differences: on an M6, plain MLX got about 9 tok/s, multi-token prediction 16–19, and an engine called Splash 52 on a short prompt; speculative decoding let one M5 Max hit 144 tok/s against a ~38 tok/s ceiling, but hit rates ranged from 94% of guesses landing on code to 19% on prose, and it slowed one M5 MacBook Air from 7.4 to 3 tok/s.
- **[13:18–15:29]** For real coding-agent sessions the speaker recommends against the M1 Max (half the wall time went to first-token waits despite 95% cache eligibility) and points to the M5 Pro Mac mini at $1,699; for chat, a used 64 GB M1 Max MacBook Pro at about $1,200 offers 2.35x the memory bandwidth of the $1,299 M6 Mac mini with 32 GB.

## Concepts

- Prefill vs decode and their different bottlenecks
- Memory bandwidth as the decode ceiling (bandwidth ÷ model size)
- Unified memory capacity as a hard gate
- Neural accelerators and software support for new hardware
- Speculative decoding and multi-token prediction
- Prompt-to-answer token ratio as the upgrade crossover

## Relevance to the book

Directly supports Chapter 03's hardware-sizing guidance for running models locally on Apple silicon — memory first, bandwidth second, generation third — and its llama.cpp benchmarking advice, including the warning to compare plain against plain and never across speculative-decoding setups. The agent-workload prefill analysis also supports Chapter 04's account of why long-context tool-using sessions feel slow on older hardware. Figures are the speaker's synthesis of community benchmarks as of 2026-09-30 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_WoGwVXFmWzU.md`](transcripts/transcript_WoGwVXFmWzU.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
