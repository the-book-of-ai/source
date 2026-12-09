---
video_id: "m0VHx73SAG0"
title: "The New Way to Run 125B Models 6× Faster Than llama.cpp (Strata)"
channel: "Kai"
speaker: null
published: 2026-10-02
url: "https://www.youtube.com/watch?v=m0VHx73SAG0"
duration: "PT17M29S"
topics:
  - local inference
  - mixture of experts
  - expert cache
  - llama.cpp
  - quantization
---

# The New Way to Run 125B Models 6× Faster Than llama.cpp (Strata)

## One-sentence summary

Kai argues Strata's real speedup over llama.cpp for Qwen's Flash Next is roughly 2–2.5x rather than the headline 6x, achieved by an expert cache that splits work in parallel between GPU and system RAM on a model Qwen designed for offloading — worthwhile if you already own 64 GB of DDR5, questionable if you must buy it.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:37–02:48]** Strata runs Qwen 3.8 Flash Next, 354 GB at full precision (roughly 29x the test GPU's memory), installs with one double click on Windows or one script on Linux, downloads about 70 GB, opens a chat window, and serves OpenAI- and Anthropic-style API endpoints so tools such as Claude Code can point at it; it gained nearly 4,900 GitHub stars in eight days.
- **[02:48–04:22]** The fastest two-bit Q2 build is a 66 GB file; its 48 layers hold 512 experts each (24,576 total), each token picks 10 plus one shared per layer (480 of 24,576, about 2%), and one token touches roughly 4 GB of the file — about 0.66 GB of experts plus 3.5 GB always-on — which is what six billion active parameters means.
- **[04:22–05:58]** About 29 GB of the file is a 51B-parameter lookup table indexed by the last three tokens, left on SSD because only 16 rows (about 23 KB) are read per token; 36 of 48 layers use constant-size attention and the other 12 look back at most about 2,048 positions, so the model was designed for offloading.
- **[05:58–07:26]** Strata's expert cache holds about 4,500 of 24,576 experts in 12 GB of VRAM, runs cached experts on the GPU and the rest on the CPU in system RAM simultaneously (about 34 ms per pass, split roughly 15 ms GPU and 13 ms CPU), and adapts from a profile-based hit rate near 50% to around 72% for a specific conversation.
- **[07:26–08:43]** Multi-token prediction lets a small draft layer guess up to three tokens that the full model verifies, yielding 2.4–3.2 tokens per pass and lifting the test machine from 47–57 to 82–92 tok/s; Strata's paper is cited as confirming token-identical output, with an asterisk that IQ builds can diverge slightly due to GPU/CPU rounding while matching llama.cpp's chosen token at 97.5–99% of positions.
- **[09:14–11:02]** The 6x headline divides Strata's 93 tok/s on the 2-bit build by a 15 tok/s 3-bit llama.cpp-based run (6.2x); 3-bit to 3-bit it is 2.1x, and a user's RTX 3090 comparison gave 31 tok/s for llama.cpp against Strata's 74 (2.4x) without llama.cpp's equivalent guessing enabled. The speaker puts the realistic gain at about 2–2.5x.
- **[11:02–12:41]** The CPU side is limited by RAM bandwidth (about 42 GB/s pulled for the 2-bit build, roughly all DDR5 gives; DDR4 about half), enabling XMP/EXPO is free speed, and 64 GB of RAM is the real threshold (34 GB for experts plus about 10 GB for the OS); an RTX 5090 held 17,463 experts and reached 179 tok/s versus the 12 GB RTX 5070's 79.
- **[12:41–14:06]** Quantization costs quality on LiveCodeBench: full precision scores 87.4, the 2-bit Q2 build 81.1 (about six points lower), and the 3-bit IQ3 build 86.3 at 62 tok/s — so the speaker recommends 3-bit for coding and 2-bit for chatting, noting Flash Next's full-precision SWE-Bench Pro lead over the 27B model is under a point (62.5 vs 61.7).
- **[13:17–14:44]** 64 GB of DDR5-6000 was listed at $913 in late September (all-time low $159, more than an RTX 5070); at Qwen's hosted 47 cents per million output tokens, $913 buys about 1.9 billion tokens, which a local PC at 93 tok/s running around the clock would need about 242 days to write — so buy RAM only after pricing the hosted API.
- **[14:44–16:59]** llama.cpp merged multi-token prediction for this model on October 1 (28 to 44 tok/s with the model fully in VRAM, though it can slow machines spilling into RAM), its expert cache remains a draft pull request (18.4 to 24.2 tok/s in its author's test), and Strata is partly built from llama.cpp's code — a lead being chased in public rather than a replacement. Verdict: install Strata if you already have 64 GB DDR5 and an Nvidia card with 12 GB or more.

## Concepts

- Expert cache across VRAM and system RAM
- Active vs total parameters and bytes moved per token
- Embedding/lookup-table offloading to SSD
- Multi-token prediction (draft and verify)
- RAM bandwidth as the local-inference bottleneck
- Quantization quality vs speed (2-bit vs 3-bit)

## Relevance to the book

Directly supports Chapter 03's local-inference material on llama.cpp, offloading, VRAM/RAM sizing, and quantization trade-offs, and Chapter 02's mixture-of-experts explainer. The headline-vs-fair-baseline analysis is a useful worked example for Chapter 05's evaluation guidance; all speeds and prices are as of 2026-10-02 and should be rechecked.

## Transcript

The full transcript is
[`transcripts/transcript_m0VHx73SAG0.md`](transcripts/transcript_m0VHx73SAG0.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
