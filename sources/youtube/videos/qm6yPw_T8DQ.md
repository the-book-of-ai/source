---
video_id: "qm6yPw_T8DQ"
title: "What It Really Costs to Run a 1TB AI Model at Home"
channel: "Kai"
speaker: null
published: 2026-11-16
url: "https://www.youtube.com/watch?v=qm6yPw_T8DQ"
duration: "PT32M51S"
topics:
  - open-weight models
  - inference cost
  - mixture of experts
  - cloud vs local
  - hardware
---

# What It Really Costs to Run a 1TB AI Model at Home

## One-sentence summary

Kai prices out running three open-weight models of roughly one terabyte (Muse Spark Open, Mistral Large 4, and Kimi K3.1 Pro) on owned hardware and argues that, at realistic utilization, the per-token cost of owned Mac Studios and other setups is several times the hosted price, because memory bandwidth and the mixture-of-experts design limit speed. He concludes that a terabyte-class box is a poor buy for most people, with the exceptions being data that legally cannot leave the building, shared team use, and fine-tuning.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[02:09–03:58]** Muse Spark Open has 816B total and about 42B active parameters (1,644 GB at full precision, 533 GB at 4-bit). Mistral Large 4 is about 1T with 52B active (1,060 GB at 8-bit). Kimi K3.1 Pro has 2.78T total and 104B active (1,561 GB at 4-bit). Kai notes that "TB" mixes parameter and storage units, and that Apple's binary gigabytes give about a 7% gap against Hugging Face's decimal sizes.
- **[04:23–06:12]** The case for owning is no silent model changes, data that stays local, and permissive licenses (Kai says Kimi's license fully permits personal use). Nvidia's 128 GB DGX Spark rose from $3,999 at launch to $6,950 in October. Kai's counterpoint is that owned hardware still charges per token, through its cost and electricity.
- **[06:46–08:48]** Mixture-of-experts models must keep all experts in fast memory, but each token reads only a few. Kai frames memory bandwidth as a loading dock: a cloud provider amortizes one warehouse over many users, while a single owner pays for the whole warehouse for personal use.
- **[09:15–16:11]** Hardware routes and Apple's benchmarks: two 512 GB M5 Ultra Mac Studios cost $44,598 and are what Meta recommends for Muse Spark Open. macOS by default lets the GPU use only about three-quarters of memory, so some community builds need a `sysctl` change that resets on reboot. Apple measured 24.99 tokens per second on two Macs and 36.73 on four, with time to first token of 8.2 seconds on an 8,000-token prompt.
- **[16:11–19:43]** Over three years of nonstop running, Kai's arithmetic gives about 2.36 billion tokens and $48,240 total cost, or about $20.40 per million output tokens, against a hosted price of $4.25 per million (4.8×). A 58,000-token benchmark task costs $2.02 rented but takes about 38 minutes at home, and breaking even on two Macs would take about 1.6 years of continuous use.
- **[19:43–21:25]** Kai reports Artificial Analysis scores: Claude Opus 5.5 leads at 58, the Muse Spark-class and Mistral Large 4 options score 25 and 26 (the transcript names the first "Mixtral 8x7B"), and DeepSeek V4.1 Flash scores 32 and fits on one 512 GB Mac. Kimi K3.1 Pro, at 46, is the top open model Kai tested.
- **[21:25–23:48]** Kimi K3.1 Pro needs four 512 GB Macs ($89,196) and has no published measured speed there. Kai estimates about 15 tokens per second by scaling Apple's number, which gives about $68 per million tokens and roughly 3.7 years to break even against $3.68 per rented task.
- **[23:48–26:48]** Cheaper routes trade time for money: DDR4 server RAM (about $4,700 per TB, single-digit tokens per second), SSD streaming (about one-third of a token per second, days per benchmark task), TinyCorp's $30,000 tinybox claim of 40 tokens per second (unmeasured, with one analysis estimating a ceiling near 4), a 1-bit Kimi build that matches predictions 78.9% of the time at 594 GB, and 16 DGX Sparks giving about 21–30 tokens per second, limited by the network.
- **[28:33–30:06]** Ownership can make sense when data legally cannot leave the building, when a team batches many users (one benchmark showed 16 users producing about 4.5× the total output of one user on four DGX Sparks), when fine-tuning requires weights, and when hosted prices could rise.
- **[30:37–31:57]** Kai's test: rent the exact model for a month of real work, then divide the hardware price by the monthly invoice to get payback months. By that test, the terabyte is a prestige purchase for Muse Spark Open and Mistral Large 4, and Kimi K3.1 Pro cannot close the gap with hosted pricing before the hardware is obsolete.

## Concepts

- Mixture of experts: stored vs. active parameters
- Memory-bound decoding and bandwidth as the speed limit
- Total cost of ownership per token (hardware, power, utilization)
- Prefill and cached input in agentic workloads
- Open-weight licenses and provider competition
- macOS GPU memory limits and unified memory

## Relevance to the book

This source supports Chapter 02 (model families, parameter counts, quantization, and open-weight licensing) and Chapter 03 (hardware sizing, unified memory, and the gap between sticker memory and usable memory). It also supports Chapter 05 on measuring cost per task before buying hardware. Most figures are the speaker's arithmetic on vendor and third-party numbers as of November 2026, and several are estimates the speaker labels as such, so recheck before citing.

## Transcript

The full transcript is
[`transcripts/transcript_qm6yPw_T8DQ.md`](transcripts/transcript_qm6yPw_T8DQ.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
