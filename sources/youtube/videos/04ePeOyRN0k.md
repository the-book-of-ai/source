---
video_id: "04ePeOyRN0k"
title: "What It Actually Costs to Run DeepSeek V4.1 Flash Locally?"
channel: "Kai"
speaker: null
published: 2026-09-13
url: "https://www.youtube.com/watch?v=04ePeOyRN0k"
duration: "PT15M27S"
topics:
  - deepseek
  - local inference
  - mixture of experts
  - hardware costs
  - quantization
---

# What It Actually Costs to Run DeepSeek V4.1 Flash Locally?

## One-sentence summary

Kai argues that DeepSeek V4.1 Flash is a genuinely strong MIT-licensed model, but its headline active-parameter count hides roughly 510 GB of resident weights, so for most people the hosted API is far cheaper and faster than buying hardware to run it. Local deployment only clearly wins where data cannot leave the building or the hardware is already owned. Size a machine for what stays resident, not for what activates per token.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:38–02:53]** On the Deep SWE v1.1 agentic coding benchmark the speaker cites V4.1 Flash at 74.2, ahead of Claude Opus 5 at 74.0, under a real MIT license permitting commercial use.
- **[02:53–03:34]** DeepSeek retired its 1.6-trillion-parameter V4 Pro flagship, routing V4 Pro API calls to V4.1 Flash from September 14th, which the speaker reads as the lab saying the small model won.
- **[03:34–04:44]** A reported run on a 16 GB Mac Mini using uncompressed weights generated at 23 seconds per token, with the first word after 108 seconds; at that speed a 150-word paragraph would take over an hour.
- **[04:44–06:13]** The quoted 8B active parameters when reading and 16B when writing mislead: each layer has 384 routed experts plus a shared expert, six picked per token, and all experts must stay resident because selection is dynamic — selective computation is not selective storage.
- **[06:13–07:29]** The new Engram conditional-memory table adds 196B parameters in a lookup table across two of 40 layers; the full Hugging Face download is 48 files and roughly 510 GB (about 475 GB as an OS reports it), which explains SSD-streaming setups collapsing to seconds per token.
- **[07:29–08:59]** Quantization cannot rescue the size: expert weights already ship at FP4, below 4-bit the builders of compressed releases say builds are unsuitable for agentic work, and converting the 8-bit Engram table to 4-bit only cuts the total to roughly 385 GB, versus 128 GB for the previous V4 Flash.
- **[08:59–10:24]** The one published working setup the speaker found uses four DGX Sparks at $4,699 each ($18,796 before networking and drives) under vLLM, reaching about 70 tok/s on code and HTML, 45 on JSON and 30 on prose, against over 300 tok/s on DeepSeek's own API.
- **[11:11–12:47]** At off-peak API prices ($0.15 per million input, $0.60 per million output tokens) a job of 1M tokens in and 100K out costs $0.21, so the cluster needs about 89,500 such jobs — roughly four years of continuous generation, plus about $5,300 of electricity — to break even, by which time it would be generations old.
- **[12:47–14:05]** The arithmetic is irrelevant where data legally cannot leave the building, and the speaker argues the open release itself caps what any provider can charge; if suitable hardware is already owned, the experiment costs only electricity and an afternoon.
- **[14:05–15:01]** The model was designed for data-center shape: its KV cache is down to 890 bytes per token, about a quarter of the previous Flash, which matters at thousands of concurrent sessions but not to a lone local user who still pays for all 510 GB.

## Concepts

- Mixture of experts: active vs resident parameters
- Engram conditional-memory lookup tables
- FP4 weights and the limits of further quantization
- Tokens per second vs seconds per token off SSD
- Hardware payback period against API pricing
- KV cache size in many-session serving

## Relevance to the book

Directly supports Chapter 02's treatment of mixture-of-experts models and open-weight licensing, and Chapter 03's hardware sizing and local-vs-cloud cost analysis, especially the rule that resident memory, not active parameters, sizes a machine. Most figures are the speaker's arithmetic on reported runs as of 2026-09-13 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_04ePeOyRN0k.md`](transcripts/transcript_04ePeOyRN0k.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
