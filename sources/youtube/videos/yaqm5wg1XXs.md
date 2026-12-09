---
video_id: "yaqm5wg1XXs"
title: "Why Is the M1 Still So Good For Local AI?"
channel: "Kai"
speaker: null
published: 2026-12-01
url: "https://www.youtube.com/watch?v=yaqm5wg1XXs"
duration: "PT28M55S"
topics:
  - apple silicon
  - local inference
  - memory bandwidth
  - hardware prices
---

# Why Is the M1 Still So Good For Local AI?

## One-sentence summary

Kai argues that high-memory M1 Max/Ultra machines remain competitive for local AI because memory capacity and bandwidth barely improved across five Apple generations while RAM prices exploded — making a used M1 effectively a bundle of scarce fast memory — though its slow prompt processing makes it a poor choice for heavy coding-agent use.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:34–02:51]** The relevant comparison is not M1 vs M5 but M1 vs the price of RAM: a 128 GB laptop memory kit rose from $280 in May to over $2,300, close to the ~$3,900 used price of an entire 128 GB M1 Ultra Mac Studio.
- **[02:51–04:30]** Only M1 Max (400 GB/s, up to 64 GB) and M1 Ultra (800 GB/s, up to 128 GB) matter here; the base M1 (68 GB/s, 16 GB max) and M1 Pro (200 GB/s, 32 GB) are not local-AI machines in this sense.
- **[04:56–06:38]** Local generation is memory-bound: a 16 GB 4-bit 27B model on an M1 Max has a ceiling near 25 tok/s (400 GB/s ÷ 16 GB), so capacity first, bandwidth second, and chip generation a distant third determine usefulness.
- **[07:04–08:37]** Used 64 GB M1 Max prices rose from about $900 last December to $1,500 in October and $1,899 from a dealer with warranty, against a $3,899 original price.
- **[08:37–10:55]** Bandwidth barely moved across generations: Max went 400 GB/s (M1/M2) to 614 GB/s (M5 Max), about 1.5x in 4.5 years, and an M1 Ultra writes at 113.8 tok/s vs the M5 Max's 119.9 tok/s in the same llama.cpp test — 95% of current flagship speed.
- **[10:55–13:26]** Apple itself constrained new supply, removing high-memory configurations during 2026, and now charges about $25/GB for memory upgrades (up to ~$37/GB at the top tier) versus $12.50/GB in 2021; a used M1 Max at $1,500 works out to $23.44/GB with the computer included.
- **[15:07–16:39]** The used market prices memory over generation: a 128 GB M1 Ultra holds 81% of its launch price after nearly five years, and an older 128 GB M1 Ultra ($3,900) costs $1,100 more than a newer 64 GB M2 Ultra ($2,800).
- **[17:14–19:41]** Modern MoE models suit this hardware — a 35B model activating ~3B parameters runs at 144 tok/s on short prompts on a 64 GB M1 Max — and software fixes for the M1's missing bfloat16 more than doubled one engine's speed to ~40 tok/s.
- **[20:06–22:32]** Prompt processing is the real weakness: an M1 Ultra reads prompts at 37% of an M5 Max in the same test, and a 32K-token prompt took 511 seconds on an M1 Max versus under a minute on M5 Max, which matters most for coding agents.
- **[23:22–26:44]** On cost, owning an M1 Max three hours a day roughly ties standard rental pricing and loses to the cheapest provider; it only wins at nearly six hours of daily generation, and buyers should skip it for all-day agent work, Thunderbolt 5 clustering, or warranty needs.

## Concepts

- Unified memory: capacity and bandwidth over chip generation
- Memory-bound decode vs compute-bound prefill
- Resale value tracking memory scarcity
- MoE fit for high-capacity, modest-compute hardware
- Engine/software support (bfloat16, speculative decoding) as a performance factor
- Prompt-processing cost in agent workloads

## Relevance to the book

Supports Chapter 03's Apple Silicon and memory-sizing guidance and its local-vs-cloud cost framing. Prices and resale figures are as of December 2026 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_yaqm5wg1XXs.md`](transcripts/transcript_yaqm5wg1XXs.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
