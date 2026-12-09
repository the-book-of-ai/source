---
video_id: "mED-boddeWI"
title: "You Don't Need an Expensive GPU Anymore (Strata 100 tok/s)"
channel: "Kai"
speaker: null
published: 2026-11-01
url: "https://www.youtube.com/watch?v=mED-boddeWI"
duration: "PT26M48S"
topics:
  - local inference
  - mixture of experts
  - vram
  - inference cost
---

# You Don't Need an Expensive GPU Anymore (Strata 100 tok/s)

## One-sentence summary

Kai tests Strata, a free MIT-licensed local inference engine that spreads a model across GPU, system RAM and SSD. It runs Qwen 3.8 Flash Next at about 94 tok/s on a 12 GB card, but DeepSeek V4.1 Flash only writes at 4–6 tok/s there, so the viral 100+ tok/s figure measured prompt reading, not writing. He concludes that RAM and SSD capacity now matter more than GPU speed, and that for most people renting DeepSeek is cheaper than buying the RAM to run it locally.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:51–02:30]** Strata appeared on GitHub on September 24 under an MIT license, with a desktop app for Windows, Linux and Mac. It claims to run a 763B-parameter model on a 12 GB card. In the 38 days after launch the speaker counts 63 releases and about 37,000 GitHub stars.
- **[02:30–05:23]** The engine launched with Qwen 3.8 Flash Next (125B). In late October it added DeepSeek V4.1 Flash, which the speaker describes as 763B parameters with a 1M-token context. The model has 40 layers of 384 experts, with six experts used per layer per token, plus lookup tables totalling about 196.6B parameters (the Engram tables). Strata keeps the hot core and most-used experts on the GPU, the next tier in RAM, and rarely used parts, including a 110 GB table, on SSD.
- **[05:23–07:59]** The viral number: an October 25 post claimed over 100 tok/s for DeepSeek on a 12 GB RTX 5070. Strata's own table for that card shows about 110 tok/s for prompt reading (prefill) and 4–6 tok/s for writing (decode). Prefill processes the prompt in one batch; decode needs a fresh fetch of experts for every token.
- **[07:59–10:26]** At about 4.7 tok/s, a 1,000-token answer takes around 3.5 minutes; Flash Next at about 94 tok/s takes about 11 seconds. A 30,000-token agent prompt takes over two minutes before DeepSeek writes anything. One creator reported 11 minutes 30 seconds for a simple codebase question on a 12 GB plus 24 GB setup.
- **[10:26–13:31]** Late-October prices, per the speaker: a used RTX 3060 (12 GB) at about $310 (about $26/GB of VRAM); a 64 GB DDR5 kit at about $1,200 (about $19/GB), up from about $191 a year earlier; a 2 TB NVMe drive at about $253 (about 13 cents/GB); a 64 GB DDR4 kit at about $500 (about $7.80/GB), with roughly half the bandwidth.
- **[13:31–16:47]** Strata's own table shows an RTX 3060 PC at 9–11 tok/s on DeepSeek, faster than an RTX 5070 PC at 4–6 tok/s. Likewise a 2018 AMD MI50 (about $700, 32 GB) ran at 22–23 tok/s against 15–25 tok/s for an RTX 5090 ($7,770, 32 GB), with caveats: different context lengths and single runs. The speaker's reading is that when most weights live off-card, how many experts fit on the card (capacity) matters more than the card's speed.
- **[16:47–21:55]** Practical limits: Flash Next runs comfortably on 12 GB; DeepSeek runs at 4–6 tok/s on 12 GB plus 64 GB, and one owner with 128 GB and a 5070 Ti reports 28.8 tok/s on the smallest quantization. A routing shortcut for 12 GB Nvidia cards made code generation 37% faster but failed 4.5 of 10 agent tasks instead of 5.6, and was turned off two days later. On cost, DeepSeek's API charges $0.60 per million output tokens off-peak and $1.20 at peak; the speaker calculates that a $1,200 RAM kit would buy about 2B output tokens, which would take a local 4.7 tok/s setup about 13.5 years. He names privacy-bound work as the case where local is the only option.
- **[21:55–24:08]** By RAM tier: at 16 GB, a low-RAM mode runs Flash Next at about 8 tok/s on a 3060 (one developer), and a community fork reports 22 tok/s. At 32 GB, a reported Q2 build reaches about 30 tok/s on a laptop, and Qwen 3.6 35B measures 59.7 tok/s on a 3060. At 64 GB, Flash Next fits and DeepSeek runs slowly. At 128 GB and up, DeepSeek becomes usable (28.8 tok/s; about 19 tok/s when spilled to SSD).
- **[24:08–26:48]** Buying advice: compare DDR4 and DDR5 by cost per GB; list your GPU, RAM type and SSD; check Strata's performance tables for your tier; do not buy a faster card when RAM is the bottleneck; do not buy more RAM if the model you want already fits. His conclusion is that the expensive GPU is no longer the price of entry, but RAM now carries the cost.

## Concepts

- Mixture of experts: layers, experts per layer, and experts active per token
- Engram lookup tables offloaded to SSD
- Three-tier memory: VRAM, system RAM and SSD
- Prefill (reading the prompt) vs decode (writing the answer)
- Memory capacity vs bandwidth as the bottleneck
- Cost per GB across memory tiers

## Relevance to the book

This source supports Chapter 03 (Running a Model) most directly: memory tiers, offloading to RAM and SSD, mixture-of-experts models on consumer hardware, and the distinction between prefill and decode speeds. It also supports Chapter 02 (Models) on MoE architecture and quantization, and Chapter 05 (Building a Working Stack) on measuring prefill and decode separately. Figures are the speaker's, from late-October 2026 prices and Strata's documentation as he read it. The video gives DeepSeek V4.1 Flash as 763B parameters; the companion video on the same model name gives 552B total. Check the model card before citing either size.

## Transcript

The full transcript is
[`transcripts/transcript_mED-boddeWI.md`](transcripts/transcript_mED-boddeWI.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
