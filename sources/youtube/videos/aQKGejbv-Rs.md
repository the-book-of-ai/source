---
video_id: "aQKGejbv-Rs"
title: "Don't Buy a RTX Spark Laptop For Local AI Until You See This"
channel: "Kai"
speaker: null
published: 2026-10-11
url: "https://www.youtube.com/watch?v=aQKGejbv-Rs"
duration: "PT15M59S"
topics:
  - local inference
  - hardware
  - prefill vs decode
  - coding agents
---

# Don't Buy a RTX Spark Laptop For Local AI Until You See This

## One-sentence summary

Kai warns that the 128 GB RTX Spark Surface Laptop Ultra looks ideal for local AI on memory and decode speed, but Microsoft's own figures show slow cold prefill on long prompts — about 170 seconds before the first token at 128K context — so buyers whose work is long-context coding agents should wait for reviews rather than buy on the headline specs.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:39–02:58]** The Surface Laptop Ultra offers 128 GB of unified memory and Nvidia's RTX Spark N1X (20-core Grace CPU, 6,144-core Blackwell GPU, the DGX Spark chip family); Microsoft's MAI-Code 1.1 Flash (137B total, ~6.8B active) compresses to about 53 GB and fits easily.
- **[03:46–05:26]** Local inference splits into compute-bound prefill (reading the prompt) and bandwidth-bound decode (generating); at ~300 GB/s the speaker puts decode's ceiling near 107 tok/s, with Microsoft measuring 63 tok/s on short prompts — so bandwidth comparisons only describe output speed, not input speed.
- **[05:26–07:02]** The DGX Spark desktop runs at 140 W while Nvidia lists the laptop chip at 45–80 W; Microsoft corrected an earlier 110 W figure and still had not published the Surface's exact sustained wattage, which sets clock speed and therefore prefill speed.
- **[07:02–07:59]** Microsoft's developer blog reports prefill of 923 tok/s on a 64K prompt and 769 tok/s on a 128K prompt (llama.cpp, speculative decoding), i.e. about 71 and 170 seconds to first token; a DGX Spark owner reported 2,000–2,477 tok/s, roughly 2.3x faster, though on a different model and engine.
- **[08:23–09:35]** The marketed use case — local coding agents via GitHub Copilot handing off to MAI-Code — repeatedly re-reads growing context, so cold turns (new session, new repo, large log) pay the full prefill cost, while prompt caching only helps warm turns.
- **[09:35–10:56]** Pricing shifted: Nvidia raised the 128 GB DGX Spark to $6,950 on October 2, making the $5,899 laptop cheaper than the box, and Microsoft's 100 W Surface dev box is $5,999; the laptop was out of stock with reported delivery slips toward November 30.
- **[10:56–12:15]** The GPU can address only 110 GB of the 128 GB, and the model alone used 75.5 GB at 256K context, leaving the rest to be shared with Windows, VS Code, browsers and containers; short-prompt chat, private on-device work and cached single-repo sessions are largely unaffected by the prefill problem.
- **[12:44–13:25]** A 128 GB AMD ROG Flow Z13 costs about $3,200, and a $3,099 Bosgame M5 mini PC with the same AMD chip read a similar model at ~1,320 tok/s at 128K (about 99 seconds) — again a different model and engine, offered as direction rather than verdict.
- **[13:25–14:38]** Before buying, the speaker wants four review checks: cold prefill at a real 64K/128K context, the same test after 30 minutes and on battery, the final disclosed wattage, and whether the 128 GB model ships before Thanksgiving given reportedly imminent new MacBook Pros.

## Concepts

- Prefill (compute-bound) vs decode (bandwidth-bound)
- Unified memory and GPU-addressable memory
- Mixture of experts: total vs active parameters
- Power budget (TDP) as the prefill limiter in laptops
- Prompt caching and cold vs warm agent turns
- Time to first token on long prompts

## Relevance to the book

Supports Chapter 03's hardware-sizing guidance — especially that VRAM capacity and memory bandwidth do not predict long-context agent latency — and Chapter 04's account of how agent loops repeatedly reprocess growing context. Prices and the unpublished wattage are as of recording (2026-10-11) and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_aQKGejbv-Rs.md`](transcripts/transcript_aQKGejbv-Rs.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
