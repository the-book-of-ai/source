---
video_id: "fXWFSTSvnVM"
title: "What Would It Cost to Run Claude Fable 5 Locally?"
channel: "Kai"
speaker: null
published: 2026-07-21
url: "https://www.youtube.com/watch?v=fXWFSTSvnVM"
duration: "PT8M33S"
topics:
  - local inference
  - hardware sizing
  - kimi k3
  - frontier models
---

# What Would It Cost to Run Claude Fable 5 Locally?

## One-sentence summary

Kai uses the published size of Kimi K3 as a stand-in for the undisclosed Claude Fable 5 and argues that running a model in that class is a data-center project, not a desktop one: a single Mac Studio or four H100s cannot hold it, and Kimi itself recommends 64 or more accelerators for efficient inference.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–01:22]** Anthropic does not publish Fable 5's parameter count, architecture, or weights, so anyone giving an exact GPU count for it is guessing; Kimi K3, at a published 2.8 trillion parameters and 1 million token context, provides something real to calculate with.
- **[01:22–02:11]** K3's launch materials compare it directly with Fable 5 on coding and agent benchmarks, but Kimi's own blog says K3 still trails the strongest proprietary models overall, and a benchmark score is not the same as doing a user's actual work well.
- **[02:11–02:44]** K3 is a mixture-of-experts model with 896 experts, only 16 active per token; that reduces computation per token but all experts must remain available, and the weights use the 4-bit MXFP4 format.
- **[02:44–03:54]** At half a byte per parameter, 2.8 trillion parameters need about 1.4 TB for the raw weights alone; the largest Mac Studio's 512 GB is not enough, a hypothetical 2-bit version would still need about 700 GB, and four 80 GB H100s give only 320 GB.
- **[03:54–04:47]** An eight-GPU DGX B200 has 1.44 TB of GPU memory, leaving only about 40 GB beyond the 4-bit estimate for format overhead, runtime, and context; a DGX B300, at about 2.3 TB, leaves roughly 900 GB of headroom, while Kimi recommends a supernode of 64 or more accelerators for efficient inference.
- **[04:47–06:19]** 100 users is not 100 parallel requests: in the speaker's example of one request per user every 10 minutes taking 30 seconds, the average is about five active requests, though agents and long contexts raise that; eight DGX B300s at 14.5 kW each would draw about 116 kW before cooling.
- **[06:19–06:57]** Multiplying public eight-B200 node rental prices by eight nodes puts the computer alone at roughly $313,000 to $577,000 per month, leading the speaker to quote a practitioner that a good-enough scalable model beats a supermodel that serves only a couple of people.
- **[06:57–08:23]** The practical pattern is hybrid: smaller private models for document search, extraction, classification, and routine coding, cloud frontier models for the hardest tasks, and renting hardware for a couple of weeks to test with real users before buying.

## Concepts

- Mixture of experts: active vs stored parameters
- Memory floor from parameter count and bits per weight
- Concurrency vs headcount when sizing serving hardware
- Context length and runtime memory beyond the weights
- Power, cooling, and operations as part of local inference cost
- Hybrid local/cloud model routing

## Relevance to the book

Supports the memory-sizing and hardware discussion in Chapter 03 (Running a Model), especially the gap between loading a model and serving it usefully, and the open-weight model context in Chapter 02 (Models). The figures are the speaker's arithmetic on Kimi's published specs and public prices as of 2026-07-21 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_fXWFSTSvnVM.md`](transcripts/transcript_fXWFSTSvnVM.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
