---
video_id: "3P1VIw47tgQ"
title: "What It Actually Costs to Run Qwen 4 Locally?"
channel: "Kai"
speaker: null
published: 2026-12-04
url: "https://www.youtube.com/watch?v=3P1VIw47tgQ"
duration: "PT28M54S"
topics:
  - local inference
  - inference cost
  - hardware sizing
  - mixture of experts
---

# What It Actually Costs to Run Qwen 4 Locally?

## One-sentence summary

Kai argues that the real cost of running the new 35B-class Qwen model locally depends less on whether it fits in memory than on how fast the hardware reads prompts, because agent workloads re-read long conversations on every turn. On his electricity-only arithmetic, a 24 GB card that holds the whole model beats hosted per-task pricing, while smaller cards mostly do not, and counting the reading cuts his RTX 3090 payback estimate from about 1.8 years to 7–9 months of heavy use.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:59]** Speed figures usually quote writing (decode) only. On the day-one Artificial Analysis run the model read 16.4 billion tokens and wrote 175 million, about 94 tokens read per token written, so reading speed is the number that drives the bill.
- **[01:59–03:53]** The model is a mixture of experts: 256 experts, 8 routed plus 1 shared per token, so about 3B of 35B parameters are active. The speaker cites an Artificial Analysis intelligence index of 25, the top open model under 150B parameters and 5 points ahead of Inkling 2 Mini, while the larger Flash Next scores 28 at roughly three times the disk size. Unsloth had 4-bit and 3-bit quantized files within minutes of launch, and mainline llama.cpp support landed before release.
- **[03:53–06:47]** The download is larger than a 35B model should be: 113.7 GB at full precision, with a 2B draft head for speculative decoding and a 20B n-gram lookup table; Artificial Analysis totals 57B parameters. The n-gram table can sit in system RAM or on SSD; one test on an NVIDIA DGX Spark reported about a 1.5% speed cost for SSD offload and 5.3x more context. KV cache is about 20 KB per token, so a 128K-token conversation needs about 2.5 GB.
- **[06:47–08:59]** Hosted pricing from Artificial Analysis is 6¢ per million tokens read and 36¢ per million written, about 55¢ per benchmark task, but the speaker notes there is no public API yet. Of that 55¢, about 7¢ is writing (~205,000 tokens) and about 48¢ is re-reading (~19 million tokens), because the agent resends its growing conversation every turn.
- **[08:59–11:56]** Prefill and decode behave differently. On a 24 GB card reading is about 27x faster than writing. Owner-reported day-one writing speeds range from 28.2 tokens/s (RTX 3060 12 GB with 64 GB RAM) to 278 (M5 Ultra with draft head), roughly 10x; reading ranges from 102.8 to over 10,000 tokens/s, roughly 100x.
- **[12:27–15:29]** On an RTX 3060 12 GB (about $319), a 64K-token repo takes about 10.4 minutes before the first word. Electricity for that card works out to about 8.3¢ per million tokens read, about 1.4x Alibaba's price. Raising the micro-batch from 512 to 2048 on an RTX 3080 10 GB reportedly lifts reading to about 740 tokens/s, and an RTX 4080 Super with an open-PR expert cache reported 98% cache hits and 3,094 tokens/s reading.
- **[15:29–20:05]** Cards that hold the whole model do much better: an RX 7900 XTX (about $1,244) reported 118 tokens/s writing and over 3,200 reading, and an RTX 3090 (about $1,557) about 124 writing. On the speaker's electricity math the 3090 beats hosted on writing (about 14¢ vs 36¢ per million tokens) and the 7900 XTX beats it on reading (about 0.5¢ vs 6¢), which he calls the first rig class to beat hosted on both. An M4 Pro Mac mini with 64 GB reads at about 1,000 tokens/s; the RTX 5090 writes fastest (about 175 tokens/s) but costs about four times as much and does not win per token.
- **[21:10–24:49]** Payback for a $1,557 RTX 3090: writing alone needs about 7.2 billion tokens (about 1.8 years flat out). Counting the reading, with only 1 in 20 tokens treated as new, a task takes 32–44 minutes and 3–5¢ of power, saving about 51¢ each, so the card pays back after about 3,000 tasks, or 7–9 months at 8 hours a day.
- **[24:49–26:11]** Three caveats: the benchmark ran at the highest thinking setting (X High) rather than default High; the 94:1 ratio belongs to one benchmark suite; and home numbers are single-owner day-one posts, with engines still improving.
- **[26:11–28:02]** Even an 8 GB card reports about 95 tokens/s with the expert cache. Local runs keep files private and the model is Apache 2.0 licensed. For agent work, the speaker recommends a 24 GB card that holds the whole model or a 64 GB Mac, and advises against buying about $947 of DDR5 just for offloading.

## Concepts

- Mixture of experts: active versus stored parameters
- Prefill versus decode in agent workloads
- Speculative decoding with a draft head
- N-gram lookup table offload to RAM or SSD
- KV cache and cross-turn prompt caching
- Micro-batch size and expert cache
- Per-token versus per-task cost; hardware payback

## Relevance to the book

Supports Chapter 03 (llama.cpp, VRAM sizing, offloading, and the reading-versus-writing bottleneck), Chapter 02 (mixture-of-experts architecture, quantization, and benchmark settings such as reasoning effort), and Chapter 04 (token economics for agents, including re-reading and caching). Most figures are the speaker's arithmetic on third-party benchmarks, day-one owner reports, and prices as of early December 2026; recheck them before citing.

## Transcript

The full transcript is
[`transcripts/transcript_3P1VIw47tgQ.md`](transcripts/transcript_3P1VIw47tgQ.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
