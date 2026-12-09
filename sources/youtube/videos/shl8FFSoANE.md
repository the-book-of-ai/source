---
video_id: "shl8FFSoANE"
title: "llama.cpp Just Made 125B MoE Models 4× Faster!"
channel: "Kai"
speaker: null
published: 2026-10-22
url: "https://www.youtube.com/watch?v=shl8FFSoANE"
duration: "PT28M32S"
topics:
  - mixture of experts
  - llama.cpp
  - vram
  - local inference
---

# llama.cpp Just Made 125B MoE Models 4× Faster!

## One-sentence summary

Kai argues that the "4×" headline for running a 125B mixture-of-experts model in llama.cpp is real but measured against a weak baseline. The gain comes from caching individual experts in VRAM, and by Kai's own apples-to-apples estimate it is roughly 1.5–2.2× against a well-tuned whole-layer setup. The cache only pays off when VRAM holds enough experts to reach a high hit rate (about 85% is the speaker's break-even), and on small cards or slow PCIe links it can make generation slower.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–03:01]** On a 24 GB RX 7900 XTX, a 125B MoE model ran at 9.7 tokens/s until a llama.cpp pull request (number 29887, merged October 7) lifted it to 37.2 tokens/s on the same card and quantization, a 3.8× gain the video rounds to "4×".
- **[03:01–07:16]** Qwen 3.8 Flash Next has 48 layers of 512 experts each, and a router activates 10 per layer per token (480 of 24,576 experts, about 2%). With experts in system RAM, each layer's work crosses PCIe, which the speaker estimates at roughly 470 handoffs per second and about half of generation time. The older workaround, moving whole expert layers onto the GPU, is described as all-or-nothing and wasteful of VRAM.
- **[07:16–09:52]** The new design keeps a VRAM pool (16 GB in the example) of recently used individual experts, copying missing ones from RAM on demand (about 2.9 MB each at 4-bit). It works because routing is local: the same experts recur across tokens. The speaker calls the hit rate, the share of expert requests served from VRAM, the single most important number, above teraflops, RAM speed or quantization level.
- **[09:52–13:14]** The 4× compares a 24 GB card with all expert layers on the CPU against one with about 16 GB of experts cached. Against llama.cpp's default whole-layer placement, llama.cpp's own documentation reports 2.2× on an RTX 5090 server. An experimental branch measured 1.55× faster than the merged version, which the speaker attributes to pinned host memory (copy speed 9 GB/s unpinned vs 24 GB/s pinned; decode 49.4 → 58.1 tokens/s) and to per-layer CPU round trips (13–14 ms of a 17–19 ms token). A separate Nvidia fix (PR 30449, October 16) raised one Windows RTX 5090 multi-token-prediction run from 37.76 to 62.73 tokens/s.
- **[13:14–16:48]** The cache hurts small cards. The speaker's rule of thumb is that roughly a quarter of expert weights (about 16 GB for ~65 GB of experts at 4-bit) must fit after attention and context. Reports cited: an 8 GB RTX 4060 laptop fell from 23.4 to 15 tokens/s with a 1.5 GB cache; a 12 GB RTX 3060 fell from 32 to 12 tokens/s with an 8 GB cache; a 12 GB RTX 4070 Super fell from 14.8 to 12.9 tokens/s with a 4 GB cache.
- **[16:48–19:47]** Cache misses cross the PCIe bus. A x16 Gen 4 slot (about 31.5 GB/s) has headroom, but a x4 chipset-wired slot (about 7.9 GB/s) caps the estimate near 58 tokens/s at a 90% hit rate. On PCIe 3.0 x16, a 2080 Ti owner found whole-layer placement faster (58.5 vs 53 tokens/s; 70.9 vs 46.1 with MTP). The cache runs only during decode on small batches, and the VRAM it takes is unavailable to prompt processing: on two RTX 4090s, decode rose 1.85× while prompt reading fell to 0.73× of baseline.
- **[20:12–21:48]** Speculative decoding and MTP compound the problem, because each speculated token selects its own experts and can flood a cache sized for one token. One developer measured MTP making the model 27% slower with experts in RAM; the branch's 20% MTP gain appeared only with a large enough cache. A 5090 owner also reported repetition loops with the cache on across four runs. The speaker says the cause is unproven and suggests disabling the cache first when a model loops.
- **[21:48–24:00]** A 15-minute self-benchmark: update to build b11480 or newer; tune a whole-layer split and record decode and prompt speeds; enable the cache with most but not all free VRAM after two or three warm-up prompts; read the hit rate at log level 4. The speaker's bands: under 85% the cache costs speed, 85–90% is a gray zone, above 90% it pays, and 95% or more is strong. Compare against the tuned whole-layer split, not against zero.
- **[24:00–25:32]** For Qwen 3.8 Flash Next specifically, a runtime the captions call "Strata" is said to be much faster: a 12 GB RTX 5070 reached 62 tokens/s, and in one same-machine test it hit 85.8 tokens/s with MTP against 58.1 for the best llama.cpp setup, with prompt reading at 2,320 vs 451 tokens/s. The trade-off the speaker names is that Strata covers one model family while llama.cpp supports most new models quickly.
- **[25:32–27:27]** Verdict: the 4× holds only against an empty-VRAM baseline; against tuned whole-layer placement the speaker estimates 1.5–2.2×, depending on hardware, PCIe slot and workload. Big-VRAM cards in fast slots doing generation-heavy work benefit most; small-VRAM cards, slow slots and prompt-heavy workflows lose. The branch with on-GPU routing is not merged or Windows-stable, and the full head-to-head has not been rerun since October 16.

## Concepts

- Mixture of experts: total vs active parameters
- Expert cache and hit rate
- Whole-layer offload (`n-cpu-moe`) vs per-expert caching
- PCIe bandwidth and pinned host memory
- Speculative decoding and multi-token prediction (MTP)
- Prefill vs decode in long-prompt workloads

## Relevance to the book

This source fits Chapter 03 (Running a Model) most directly, covering llama.cpp offloading, VRAM sizing, PCIe limits and a method for measuring hit rate and prompt speed. It also supports Chapter 02's discussion of MoE architecture and how benchmark baselines can inflate speedup claims. Most figures are single-run community measurements from a fast-moving pull-request thread, so they should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_shl8FFSoANE.md`](transcripts/transcript_shl8FFSoANE.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
