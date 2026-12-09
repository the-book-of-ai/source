---
video_id: "3hMEcJCGne0"
title: "What It Actually Costs to Run Xiaomi MiMo V2.6 Pro & Flash Locally?"
channel: "Kai"
speaker: null
published: 2026-09-27
url: "https://www.youtube.com/watch?v=3hMEcJCGne0"
duration: "PT14M30S"
topics:
  - quantization
  - local inference costs
  - mixture of experts
  - hardware sizing
---

# What It Actually Costs to Run Xiaomi MiMo V2.6 Pro & Flash Locally?

## One-sentence summary

Kai argues that Xiaomi's MiMo V2.6 Pro and Flash ship with their experts already at native MXFP4, so there is nothing left to quantize away; once memory traffic, prefill, and API prices are counted, local hardware almost never pays back, and the only real reasons to self-host are data control and latency on long agent jobs.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:50–02:29]** MiMo Pro is just over a trillion parameters in a 573 GB download — already about 4-bit — because Xiaomi trained the experts natively in MXFP4, unlike V2.5 Pro's over-1 TB 8-bit download; community 4-bit and 8-bit MLX builds of Flash both landed at 169 GB.
- **[02:29–03:19]** Going below 4-bit cuts into quality rather than compressing slack: cited perplexity losses are about 2% at 3.5 bits, 7% at 3 bits, and 61% worse at 2 bits.
- **[03:19–04:56]** The KV cache is cheap — most layers retain only the last 128 tokens and only 10 of 70 layers keep long context, about 51 KB/token or roughly 54 GB for a million tokens — but prefill is slow: Flash reportedly took 67 minutes to read a cold million-token prompt on two DGX Sparks.
- **[04:56–06:45]** At 128 GB (DGX Spark about $4,700, Framework Desktop about $3,450) only a 2-bit Flash build (90–108 GB) fits, and one 32k-prompt llama-bench run reportedly froze a machine; at 256 GB, Flash as shipped needs about 190 GB with context, with a 256 GB M5 Ultra Mac Studio at $11,300 or two Sparks at about $9,400, though one Spark-pair owner saw speed fall from 40 to 12 tok/s by 200k context.
- **[06:45–08:18]** Pro loads at about 566 GB, exceeding any single Mac (the official MLX page suggests two 512 GB Macs, a configuration Apple discontinued or has not priced); the machine that holds it is a roughly $40,800 AMD EPYC server with 768 GB DDR5 at 614 GB/s, where most of the cost is memory slots.
- **[08:18–09:39]** The 42B active-parameter figure understates traffic: experts cost about 11 GB per token but 8/16-bit attention about 26 GB, roughly 39 GB per token total, capping that server under 16 tok/s and leaving about 28 GB/token even with 2-bit experts.
- **[09:39–10:28]** Xiaomi charges $0.87 per million Pro output tokens (Flash $0.28, cached input about a third of a cent); the EPYC box at a realistic 9 tok/s spends about $2.90 in electricity per million tokens, so it never breaks even, and an $11,300 Mac Studio running Flash nonstop at 59 tok/s needs about 21 years to recoup against API pricing.
- **[10:28–11:55]** The case for local is speed, not savings: hosted Pro runs 18–40 tok/s and one benchmark prompt took 30 minutes 50 seconds for 6 cents; MiMo also reasons heavily (131,400 tokens on one task versus roughly half for DeepSeek V4.1 Flash), and a two-RTX-Pro-6000 rig at 190 tok/s cut that job to about 11–12 minutes at over $30,000.
- **[11:55–14:00]** The shipped config caps max output at 48 tokens with sampling off, silently truncating reasoning and risking repeat loops, and most reported tool-call problems were serving bugs rather than the model; the overlooked option is the 9B MiMo V2.6 Distill, cited at 61 on SWE-Bench Verified and 47 tok/s on a 12 GB RTX 3060.

## Concepts

- Native MXFP4: quantization baked in during training
- Perplexity loss below 4 bits
- Sliding-window attention and cheap KV cache
- Prefill cost vs decode cost
- Active parameters vs per-token memory traffic
- API price vs electricity-and-hardware payback

## Relevance to the book

Supports Chapter 02's quantization discussion (native low-precision training changes what "just quantize it" can achieve), Chapter 03's hardware sizing and local-vs-cloud cost analysis, and Chapter 05's practical-build guidance, including the shipped-config pitfall that truncates reasoning output.

## Transcript

The full transcript is
[`transcripts/transcript_3hMEcJCGne0.md`](transcripts/transcript_3hMEcJCGne0.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
