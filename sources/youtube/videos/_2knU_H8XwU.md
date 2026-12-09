---
video_id: "_2knU_H8XwU"
title: "Local AI Just Hit the Tipping Point (Colibri)"
channel: "Kai"
speaker: null
published: 2026-07-13
url: "https://www.youtube.com/watch?v=_2knU_H8XwU"
duration: "PT9M5S"
topics:
  - open-weight models
  - mixture of experts
  - local inference
  - disk streaming
---

# Local AI Just Hit the Tipping Point (Colibri)

## One-sentence summary

Kai argues that Colibri, a roughly 1,300-line C engine, exploits mixture-of-experts sparsity to run the 744B-parameter GLM 5.2 on a 25 GB laptop by streaming experts from NVMe, trading speed for a frontier-class open model that previously needed hundreds of gigabytes of fast memory.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–00:50]** GLM 5.2, from ZAI/Zhipu AI, shipped 2026-06-13 and was released three days later under MIT with no revenue, attribution, or regional carve-outs, despite Zhipu being on the US entity list since January 2025.
- **[00:50–02:03]** The speaker cites GLM 5.2 at 62.1% on SWE-Bench Pro versus GPT 5.5's 58.6, an Artificial Analysis index of 51, and 99.2% on AIME 2026, while noting Opus 4.8 still leads on the hardest agentic reasoning and GLM 5.2 burns about 42,000 tokens per task versus GPT 5.5's 10,000.
- **[02:03–03:28]** Conventional local options need about 240 GB for a 2-bit Unsloth build; Colibri instead keeps the 9.9 GB dense part resident and streams 21,504 routed experts (370 GB on disk) through a per-layer LRU cache, with only about 40B of 744B parameters active per token.
- **[03:28–04:51]** A cold decode costs roughly 11 GB of disk reads per token, giving 0.05–0.1 tok/s on the author's 25 GB WSL2 laptop, scaling to a claimed 0.5–1 tok/s on PCIe 4 NVMe, 2–4 tok/s on PCIe 5/RAID, and 5–15 tok/s on 128–256 GB workstations.
- **[04:51–05:39]** Multi-token prediction measured 2.0 tokens per forward pass, but only at INT8 (39–59% acceptance); at INT4 acceptance collapses to 0–4%. A learning cache pins frequently routed experts in spare RAM across sessions.
- **[05:39–06:28]** The single-file C engine (GCC, OpenMP, AVX2, no GPU) was validated token-exact against a Transformers oracle at 32/32 on teacher forcing, and a similar disk-streaming approach (DS4) was built independently at the same time.
- **[06:28–08:05]** Setup converts the FP8 checkpoint shard-by-shard (about 400 GB peak NVMe, never the full 756 GB at once) or uses a prebuilt INT4 checkpoint; the speaker warns the Ollama `GLM 5.2 cloud` tag routes to ZAI's API rather than local inference, and llama.cpp still lacks the DSA sparse-attention path in mainline.
- **[08:05–08:54]** Continuous full-duty NVMe reads can heat soldered SSDs, so an external or replaceable drive is the saner setup; the conclusion is structural — when only about 5% of parameters activate per token, you need the right 5% fast, on demand.

## Concepts

- Mixture of experts: dense backbone vs routed experts
- Disk-streamed experts with LRU and OS page cache
- Active vs stored parameters (40B of 744B)
- Multi-token prediction / speculative decoding acceptance rates
- Learning cache that pins hot experts per workload
- NVMe random-read throughput as the decode bottleneck

## Relevance to the book

Supports Chapter 02's discussion of MoE model architecture and open-weight licensing, and Chapter 03's coverage of local inference, quantization, and hardware sizing, where Colibri is a concrete case that disk bandwidth and caching — not just VRAM — set the floor for running very large models.

## Transcript

The full transcript is
[`transcripts/transcript__2knU_H8XwU.md`](transcripts/transcript__2knU_H8XwU.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
