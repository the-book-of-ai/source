---
video_id: "ni5P3gT8OXo"
title: "What Would It Cost to Run Kimi K3 Locally?"
channel: "Kai"
speaker: null
published: 2026-07-29
url: "https://www.youtube.com/watch?v=ni5P3gT8OXo"
duration: "PT7M47S"
topics:
  - kimi k3
  - local inference
  - hardware sizing
  - datacenter cost
---

# What Would It Cost to Run Kimi K3 Locally?

## One-sentence summary

Kai does the memory arithmetic for running the 2.8-trillion-parameter Kimi K3 locally and concludes it is a datacenter project, not a desktop one: a single Mac Studio or four H100s cannot hold the weights, one B300 server might load it, Kimi recommends 64 or more accelerators for efficient inference, and most organisations are better served by a smaller private model plus cloud models for the hardest work.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:27–02:33]** Kimi K3 is a mixture-of-experts model with 2.8 trillion parameters, 896 experts of which 16 are active per token, and a 1-million-token context window. Active-expert sparsity cuts compute but not storage: all experts must stay available, and at the official 4-bit MXFP4 format (half a byte per parameter) the raw weights alone come to about 1.5 terabytes, before format overhead, runtime, conversations or safety margin.
- **[01:55–02:33]** The largest Mac Studio offers 512 GB of unified memory, so it cannot hold the model; even a hypothetical 2-bit version would need about 700 GB of raw weights.
- **[02:33–03:44]** Four 80 GB H100s give 320 GB, less than that Mac Studio. A DGX B200's 1.44 TB of GPU memory reaches the arithmetic floor but leaves only about 40 GB for the 4-bit format, runtime, context and serving software, while a DGX B300's roughly 2.3 TB leaves about 900 GB of headroom — the speaker cautions that real weights and benchmarks are still needed before claiming speed.
- **[03:44–04:33]** Kimi's own launch material recommends a supernode of 64 or more accelerators — at least eight eight-GPU servers — for efficient inference. That is a recommendation, not a minimum to start the model, but the speaker reads it as evidence that one server is not the full answer.
- **[04:33–05:08]** Serving 100 users is not 100 parallel requests: if 100 employees each send one request every 10 minutes and each answer occupies the system for 30 seconds, the evenly spread average is about five active requests. Agents running several jobs at once, prompt length and answer speed all change the requirement, and the 1-million-token window is a maximum rather than a normal target.
- **[05:08–06:14]** The physical footprint is easy to underestimate: one DGX B300 is 10 rack units at a listed 14.5 kW, so eight total roughly 116 kW before cooling, plus high-speed networking, storage, monitoring and operators. Multiplying public eight-B200 node prices by eight nodes gives a rough $313,000–$577,000 per month for the computers alone.
- **[06:14–07:10]** Drawing on the Reddit threads discussed, the speaker's practical answer is hybrid: a smaller, scalable private model for document search, extraction, classification and routine coding, with the hardest tasks still going to Claude or GPT, and renting hardware for a couple of weeks to test with real users before buying.
- **[07:10–07:34]** Recap: a single Mac Studio and four H100s are not enough, an eight-GPU B200 only meets the raw weight requirement, efficient inference points to 64 or more accelerators, and the answer for 100 employees depends on how many requests are actually active at once.

## Concepts

- Total vs active parameters in mixture-of-experts models
- Weight memory at 4-bit precision
- Memory headroom beyond raw weights
- Users vs concurrent requests
- Power, rack and rental cost of multi-server inference
- Hybrid local-plus-cloud deployment

## Relevance to the book

Supports Chapter 03's hardware-sizing method — start from parameter count and precision, then add runtime and context headroom — and its local-versus-cloud trade-off, with a concrete frontier-scale example. All prices and the 64-accelerator recommendation are as stated by the speaker in July 2026 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_ni5P3gT8OXo.md`](transcripts/transcript_ni5P3gT8OXo.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
