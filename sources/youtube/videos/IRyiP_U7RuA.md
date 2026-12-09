---
video_id: "IRyiP_U7RuA"
title: "Don't Buy a Mac Mini For Local AI (Do This)"
channel: "Kai"
speaker: null
published: 2026-09-23
url: "https://www.youtube.com/watch?v=IRyiP_U7RuA"
duration: "PT16M10S"
topics:
  - local inference
  - apple silicon
  - hardware sizing
  - mixture of experts
---

# Don't Buy a Mac Mini For Local AI (Do This)

## One-sentence summary

Kai argues that most buyers should not buy the maxed-out Mac mini for local AI: the useful configuration costs far more than the headline price and still hits a memory ceiling, so they should first switch inference server, try sparse mixture-of-experts models, and rent the model they want before buying hardware.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:14–03:28]** The $899 base Mac mini is irrelevant for local AI because many worthwhile models will not load in 16 GB; stepping up through 24 and 32 GB reaches $1,299, and 64 GB on the M5 Pro reaches $2,699. He says Apple charges exactly $25 per GB across four chips and seven upgrade tiers, so the $1,800 gap is soldered memory.
- **[03:28–05:06]** There is no M5 Mac mini: the cheaper machine uses the newer M6 (153 GB/s memory bandwidth), while the M5 Pro is the older professional chip (up to 307 GB/s, Thunderbolt 5, up to 64 GB). Because token generation reads the weights for every token, he says the Pro's roughly double bandwidth matters more than CPU or neural-engine cores.
- **[05:06–06:51]** Even 64 GB is a ceiling: GPT-OSS 120B needs about 66 GB at 4-bit and reportedly sits at 64–65 GB on 128 GB machines, and a 70B model's KV cache is about 10 GB at 32k context and 40 GB at 128k. Stepping to 128 GB means a different computer, Apple's cheapest being a $5,099 Mac Studio M5 Max.
- **[06:51–09:00]** Apple charged the same $25/GB in 2024, but DRAM spot prices have since risen roughly 700% year over year as AI data centres bought up supply, with the squeeze possibly lasting past 2030. Alternatives were hit harder: the Framework Desktop went from $1,999 to $3,449 in 19 months, Nvidia's DGX Spark is $4,699, and an RTX 5090 has a $1,999 sticker and a street price above $4,000 for 32 GB.
- **[09:30–10:53]** The free fix is the inference server: one user reporting 57 tok/s was actually getting 3 tok/s end-to-end at 8k context because prefill ate 94% of response time, and switching server on the same machine, model and quantization cut prefill at that context from 49 seconds to 1.7 seconds while generation speed did not move.
- **[10:53–12:16]** Sparse models change the sizing maths: on the same M4 Pro, a 35B mixture-of-experts model with about 3B active parameters ran at 78.8 tok/s versus 14.7 tok/s for a dense 27B, and the sparse model at 4-bit (about 17 GB) fits in 24 GB with room for context.
- **[12:16–13:54]** Buy the 64 GB M5 Pro at $2,699 only if a model you already run and depend on needs 50–60 GB, or if data legally cannot leave the building; he also cites a Mac mini idling at about 2.6 W versus near 870 W under load for a two-card GPU rig. For everyone else, the buy is the M6 at 32 GB for $1,299.
- **[13:54–15:03]** He specifies 32 GB because 24 GB leaves only about 19 GB usable after macOS, and advises buying the 24 GB base chip (170 GB/s) and upgrading it to 32 GB rather than upgrading the 16 GB model (153 GB/s) — the same memory and price with 11% more bandwidth. Then rent the target model from a host for a month and let actual usage decide.

## Concepts

- Memory bandwidth as the decode bottleneck
- Memory capacity vs KV-cache growth over context
- Prefill / time to first token vs generation speed
- Mixture of experts: active vs stored parameters
- Soldered, non-upgradable unified memory
- DRAM/HBM supply squeeze from AI data centres

## Relevance to the book

Directly supports Chapter 03 on hardware sizing, unified memory and the prefill/decode distinction for local inference, and the sparse-model discussion in Chapter 02. The pricing and DRAM-market figures are the speaker's as of the video date and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_IRyiP_U7RuA.md`](transcripts/transcript_IRyiP_U7RuA.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
