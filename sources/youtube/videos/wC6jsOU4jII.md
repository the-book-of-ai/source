---
video_id: "wC6jsOU4jII"
title: "Basalt Runs Qwen 3.8 Flash Next At 224 Token/sec"
channel: "Kai"
speaker: null
published: 2026-11-18
url: "https://www.youtube.com/watch?v=wC6jsOU4jII"
duration: "PT26M13S"
topics:
  - local inference
  - mixture of experts
  - inference engines
  - hardware requirements
---

# Basalt Runs Qwen 3.8 Flash Next At 224 Token/sec

## One-sentence summary

Kai argues that Basalt's faster tokens-per-second numbers for Qwen 3.8 Flash Next are real but overstate the gain: Basalt only runs on RTX 50-series main cards under Linux, its job-time advantage is closer to 25%, and the bigger quality problem is an expert-skipping default in Strata that can be disabled with one config line.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:27–04:17]** Qwen 3.8 Flash Next is a 125B mixture-of-experts model that runs on consumer GPUs by keeping most weights in system RAM. Strata (released September 24) is the original engine; Basalt is a fork rewritten for Nvidia's Blackwell cards. Akita's benchmarks show Basalt faster on the 3-bit file (223–231 vs 158–208 tok/s) and the 2-bit file (377–400 vs 223–259 tok/s), with lower RAM use on an RTX 5070 Ti (about 53 GB vs 69 GB).
- **[04:17–05:37]** Basalt requires an RTX 50-series card as the main GPU, plus CUDA 13 and an R580-branch driver or newer. RTX 40 cards can only be a secondary GPU; RTX 30, AMD, Intel, and Mac are excluded. A community fork, Adamant, targets RTX 30/40 but is unvalidated. A 218.6 tok/s row is from an RTX 5080, not a 3080.
- **[06:42–08:50]** Strata's "root tail skip": when an expert that is not on the GPU ranks seventh or lower for every word in a drafted batch, Strata leaves it out, so a word may come from six experts instead of ten. It has been on by default for Nvidia cards since engine 0.1.42 (October 10), and for Radeon RX 9000 and RX 9700 the next day. It is off when all experts fit on the card or 90% or more do.
- **[09:37–11:19]** In one owner's case (RTX 5080, Ryzen 9 5950X, 128 GB DDR4-3200, Windows), Basalt ran at 80–90 tok/s, about the same as Strata. Turning Strata's skip off dropped Strata from 80 to 66 tok/s. Full-model runs compare as 93 vs 66 tok/s (1.41×), larger than the 1.15× first seen; with its own skip enabled, Basalt reached 120 tok/s.
- **[11:19–14:22]** Quality is measured as KL divergence from an 8-bit reference (lower is better). Unsloth's 111 GB UD Q4 scores 0.056 with nothing skipped, 0.086 with the skip and all experts in RAM, and 0.115 in the RAM-limited mode; a smaller 94 GB file scores 0.101 with nothing skipped. Basalt's developer ran a control test on a 5090 capped to 16 GB: speed rose from 192 to 299 tok/s (+56%) while a chained-reasoning score fell 5.2 points. The speaker notes this test also included a routing bias Strata had enabled for two days, so the skip alone costs less.
- **[14:22–16:26]** The speaker's fix: set the root tail skip to zero in Strata's config (on Windows, set the environment variable before launch). On the 5080 this cost about 17% speed (80 to 66 tok/s), which he calls borrowed speed. He also recommends pinning the engine version, with `strata components rollback` for going back. Engine 1.58 reportedly pushed RAM use during load from 68 GB to almost 115 GB; 1.57 fixed it.
- **[16:26–18:26]** On a coding task (small Python project, four turns, 36 hidden tests, both engines passed all 36), average job time was 7.2 min on Strata and 5.4 min on Basalt, about 25% less. A 3-bit run went from 12.1 to 9 min, and other owners reported roughly 7–10%. Token generation is only part of wall-clock time because tool calls and tests run at the same speed on both.
- **[18:26–21:50]** Basalt's weak spots: on Windows, a 5070 Ti went from 124 tok/s on a tagged release to 17.7 on a November 13 build (unresolved), and another owner saw about 25 vs 100 tok/s; on battery power profiles a laptop fell to 16–17 tok/s vs 24–27 on Strata; and eight parallel 127k-token requests took 352 s together vs 187 s one at a time. Its default NVFP4 pack ran at 107.5 tok/s on a 16 GB card, below the 3-bit IQ3 pack at 137 tok/s. Basalt uses its own pack format, not GGUF, and comparing both needs over 200 GB of SSD space.
- **[21:50–24:08]** Strata has about 45,000 GitHub stars and a larger team; Basalt has about 1,200 stars, one main developer, and nine releases between October 29 and November 16, with no backward-compatibility shims. The speaker's verdict: turn off Strata's skip first; consider Basalt only with an RTX 50-series main card on Linux and spare RAM; measure on your own workload in minutes, not tokens per second.

## Concepts

- Mixture of experts and expert offloading (GPU hits vs. CPU or PCIe misses)
- Root tail skip: dropping low-ranked experts for speed at a quality cost
- KL divergence against a reference model
- Memory-bound decoding: tokens per second vs. job completion time
- Vendor pack formats (NVFP4, IQ3) vs. GGUF
- Version-0 inference software and engine version pinning

## Relevance to the book

This source supports Chapter 03 (running a model: VRAM, expert offloading, driver and GPU requirements, and choosing an engine for a given card) and Chapter 02 (quantization effects, and why a faster number may not be the same model). Its push to measure real job time and to check for silent quality loss also fits Chapter 05's evaluation practice, and the parallel-request results bear on Chapter 04 agent workloads. The figures are the speaker's readings of other people's benchmarks and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_wC6jsOU4jII.md`](transcripts/transcript_wC6jsOU4jII.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
