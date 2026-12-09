---
video_id: "12lxN9NHuHc"
title: "Apple Just Made the Best Local AI Hardware. Do Not Buy It Yet."
channel: "Kai"
speaker: null
published: 2026-09-06
url: "https://www.youtube.com/watch?v=12lxN9NHuHc"
duration: "PT9M28S"
topics:
  - apple silicon
  - local inference
  - mlx
  - llama.cpp
  - hardware
---

# Apple Just Made the Best Local AI Hardware. Do Not Buy It Yet.

## One-sentence summary

Kai argues the M5 Ultra's silicon — neural accelerators in all 80 GPU cores and up to 512 GB of unified memory — is the best local-AI hardware shipped, but the software most people run disables those accelerators, the 512 GB configuration has no price yet, and memory prices are rising too fast to order blind. Most buyers should wait the roughly six weeks for long-context prefill measurements; a few, whose models already fit and are measured, should order anyway.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:51–01:39]** The base M5 Ultra is $5,499 with 96 GB of unified memory at 1.2 TB/s bandwidth, 50% more than the M3 Ultra, with 36 CPU cores and 80 GPU cores each carrying a matrix unit; 256 GB costs $9,499, and Apple claims four Thunderbolt 5 / RDMA-linked boxes run inference up to 3x a single machine.
- **[01:39–02:27]** Prefill is compute-bound and decode is bandwidth-bound, and the new accelerators only touch prefill, while bandwidth rose 50% rather than 400%; Apple's "up to 4x faster prompt processing" is its own July testing with model, quantization and context length unstated, and no generation multiplier is advertised.
- **[02:27–03:57]** The only independent M5 number the speaker cites is from a laptop: an M5 Max with 128 GB ran a 4-bit Qwen 3.5 122B at 881 tok/s prefill and 65.9 tok/s generation on a 4,000-token context, while an RTX Pro 6000 Blackwell read prompts 3.46x faster at 4K context and wrote 50–65% more tokens per second; nobody outside Apple had measured an M5 Ultra before its September 22nd ship date.
- **[03:57–04:29]** Since June 11th (LM Studio issue 2040) the bundled llama.cpp runtime on every M5 Mac fails a Metal tensor test at startup, reports the tensor API unsupported and switches the neural accelerators off — a packaged-runtime fault, since upstream llama.cpp reports the API working, and the issue remained open with no assignee.
- **[04:29–05:18]** Measured both ways, GPT-OSS 120B prefill went from 877 to 1,833 tok/s with accelerators on while generation barely moved (104.9 to 105.1), and a Step 3.7 build from 342 to 833; on a 100,000-token context that gap is about two minutes before the first word instead of one, while the MLX build was never affected.
- **[05:18–06:21]** A July 21st runtime, BaseRT, with handwritten Metal kernels aimed at the M5's matrix units read prompts up to 6.4x faster than llama.cpp and 3.9x faster than MLX on one M5 Pro across 15 configurations up to 35B parameters — evidence, the speaker argues, that the gap between silicon and software exceeds the gap between chip generations, though BaseRT is still a paper rather than the runtime coding agents load.
- **[06:21–07:08]** Everything except the 512 GB configuration ships September 22nd; the 512 GB model arrives late October with no price, expected well above $10,000 — and it matters because Kimi K3 as released is 1.5 TB, so 256 GB holds it only at roughly 1.5 bits per weight, a class of build its makers say not to use for agentic work.
- **[07:08–08:27]** Waiting carries its own risk: DRAM contract prices rose 98% in Q1 and roughly quadrupled across three quarters, Apple already raised Mac prices up to 20% in June and previously pulled the 512 GB Mac Studio option over the same shortage, so the configuration could get pricier or disappear again.
- **[08:27–09:04]** Buy on the 22nd anyway if 96 or 256 GB already holds a model measured on M5 silicon, if code legally cannot leave the building, or for overnight jobs indifferent to first-token latency; everyone else should load models through the unaffected MLX build or upstream llama.cpp, verify the startup line says the tensor API is on, and wait for prefill measured at 32,000 tokens and up before ordering.

## Concepts

- Prefill (compute-bound) vs decode (bandwidth-bound)
- Neural accelerators in Apple GPU cores
- Unified-memory pricing per gigabyte
- Packaged runtime vs upstream llama.cpp and MLX
- Long-context prefill as the buying metric
- Memory-price inflation ("memflation") timing risk

## Relevance to the book

Directly supports Chapter 03's hardware sizing for local inference — bandwidth vs compute, unified memory, and runtime choice — and Chapter 05's advice to measure your own model and context length before buying. Prices and measurements are as reported on 2026-09-06, ahead of the hardware's release, and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_12lxN9NHuHc.md`](transcripts/transcript_12lxN9NHuHc.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
