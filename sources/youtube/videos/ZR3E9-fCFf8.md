---
video_id: "ZR3E9-fCFf8"
title: "What Would It Cost to Run GLM 5.3 Locally?"
channel: "Kai"
speaker: null
published: 2026-08-16
url: "https://www.youtube.com/watch?v=ZR3E9-fCFf8"
duration: "PT13M25S"
topics:
  - local inference
  - inference cost
  - hardware
  - mixture of experts
  - glm
---

# What Would It Cost to Run GLM 5.3 Locally?

## One-sentence summary

Kai calculates that GLM 5.3's 743B-parameter MoE base makes local deployment a $10,000–$12,000 Mac Studio running at reading speed or a roughly $20,000-per-month 8x H200 rental, so most users should test the API first and only self-host at very large, sustained volume.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–01:30]** GLM 5.3 launched August 14, 2026 from ZAI (formerly Zhipu AI); the speaker cites CyberGym at 84.5%, a claimed 50% coding jump over GLM 5.2, and ZAI describing coding performance as approaching Claude Fable 5.
- **[01:30–02:14]** GLM 5.3 is post-trained on the same 743B-parameter base as GLM 5.2 with no architecture change; all cited benchmark gains come from scaled post-training, and the speaker says it tops Terminal-Bench 3, CyberGym, Exploit Bench, Automation Bench, and Agent's Last Exam.
- **[02:14–04:11]** The active count of roughly 39–40B parameters per token determines compute speed, not memory: all 743B parameters must stay resident. The speaker sizes the weights at about 1.5 TB in BF16, 755 GB in FP8, 372 GB at INT4, and 239 GB for the most aggressive 2-bit dynamic quant.
- **[04:11–05:49]** A 512 GB M4 Ultra Mac Studio can hold the 239 GB 2-bit build but delivers only about 3–6 tok/s; the required 512 GB configuration costs roughly $10,000–$12,000, and 256 GB or older Ultra machines do not fit it.
- **[05:49–07:54]** On GPUs, five H100s are the bare minimum for INT4 before KV cache and overhead, eight H100s (640 GB) are tight for one user, and eight H200s (1,128 GB) are the production minimum for FP8 with usable context, matching the official vLLM recipe; the full 1M-token context points to eight B200s (1,536 GB).
- **[07:54–09:34]** Renting eight H200s at a mid-range $3.50 per GPU-hour costs $28/hour or $20,160/month for GPUs alone, and over $25,000/month with networking, storage, and engineering; eight B200s at about $8 per GPU-hour run $64/hour or $46,080/month.
- **[09:34–10:24]** Against GLM 5.2 API pricing of about $1.40 input / $4.40 output per million tokens, the speaker estimates a team needs roughly 150–200 million output tokens per month at perfect utilization before self-hosting begins to pencil out.
- **[10:24–12:01]** GLM 5.3's weights were not yet released at recording; ZAI promised a staged release after safety evaluation in late August 2026, so access was API-only. The cheapest credible local path is the $10,000–$12,000 Mac Studio at 3–6 tok/s, versus $280,000-plus to buy or about $20,000/month to rent an 8x H200 node.
- **[12:01–13:10]** The speaker's practical pattern is hybrid: local models for private, repetitive, high-volume work, frontier APIs for heavy lifts — rent and measure on real tasks before buying hardware.

## Concepts

- Mixture of experts: total vs active parameters
- Weight precision: BF16, FP8, INT4, 2-bit quantization
- KV cache and context-window memory overhead
- Unified memory vs discrete VRAM
- Cloud GPU rental economics and utilization
- Break-even token volume for self-hosting
- Hybrid local/API deployment

## Relevance to the book

Supports Chapter 02's GLM model-family coverage, Chapter 03's memory sizing and quantization trade-offs for local inference, and Chapter 05's rent-before-you-buy evaluation workflow. Rental prices and the speaker's break-even estimate date from August 2026 and assume near-perfect utilization; recheck before citing.

## Transcript

The full transcript is
[`transcripts/transcript_ZR3E9-fCFf8.md`](transcripts/transcript_ZR3E9-fCFf8.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
