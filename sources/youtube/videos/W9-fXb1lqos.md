---
video_id: "W9-fXb1lqos"
title: "Radiance Made AMD's 32GB GPU Run LLM 4x Faster!"
channel: "Kai"
speaker: null
published: 2026-11-23
url: "https://www.youtube.com/watch?v=W9-fXb1lqos"
duration: "PT27M50S"
topics:
  - amd gpus
  - inference engines
  - speculative decoding
  - hardware pricing
---

# Radiance Made AMD's 32GB GPU Run LLM 4x Faster!

## One-sentence summary

Kai argues that AMD's Radeon AI Pro R9700 was underperforming under llama.cpp mainly in prefill, the step that reads a prompt, which used roughly one-eighth of the card's rated AI math throughput. The Linux-only Radiance engine fixes much of this, with about 3–4x faster prompt reading and 2.5–2.9x faster structured-output writing via speculative decoding. On full real-world jobs he measured about 2x, so he advises expecting roughly two times rather than four, and pricing the card at current market rates rather than launch.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–06:56]** The R9700 (RDNA 4, 32 GB GDDR6, 640 GB/s, launched October 27 at $1,299) runs a 6-bit-class Qwen 3.8 27B (about 24 GB) with about 8 GB left for context. On llama.cpp, prefill ran 888 tok/s at a 16K prompt, using about 48 trillion operations per second against AMD's 383 TOPS rating. Decode ran 33–47 tok/s, near the ~45 tok/s ceiling for a 4-bit 27B at 640 GB/s.
- **[07:41–10:23]** Radiance is a C++/HIP engine written mostly by one developer (transcribed as "still dead code") on Codeberg, starting from hand-tuned RDNA 4 kernels in a library called Liber 4D. Version 1 shipped October 4; there were 41 tagged versions in 46 days, over 1,100 commits from 58 contributors, a Docker image of about 423 MB, and Apache 2.0 licensing. It runs on Linux only. Several projects use the Radiance name, and the widely cited 3,900 tok/s figure came from a community vLLM image benchmark. Against the reference stack on the same card, that image was 4.5% faster to 0.7% slower on prompt reading, and tied on writing.
- **[11:07–13:30]** On the same card and model, with speculative decoding on both, a Vienna developer measured prefill of 720 vs 3,002 tok/s at 1K tokens (4.2x), 888 vs 2,868 at 16K (3.2x), and 691 vs 2,045 at 100K (about 3x). A 32K prompt dropped from 36.5 to 11.6 seconds. On a second turn over the same prompt, both engines answered in about 1.05 seconds, because of prefix caching. A fresh 4,000-token turn took 4.4 s vs 1.3 s.
- **[14:31–16:37]** Speculative decoding: a small drafter proposes seven tokens and the 27B verifies them in one pass. Reported gains: JSON 46.6 to 135.7 tok/s (2.9x), code 44.3 to 124.6 (2.8x), math about 2x, translation about 1.8x, and prose 33 to 44.6 (1.4x). Another engine reportedly produced byte-identical output with and without speculation.
- **[16:37–18:44]** BizFlow AI ran the same 12 business tasks on llama.cpp (November 16) and Radiance 2.2 (November 22). Total time fell from 125.5 to 61.7 minutes, both scored 100/100 on human review, and per-job speedups ranged from 1.2x to 2.9x. The comparison is not clean: the model changed from a 12 GB 3.4-bit file to an 18.7 GB 4.8-bit file, and output rose 19% (258,541 to 306,666 tokens).
- **[18:44–19:52]** A second card barely improves single-user speed (about 130 tok/s on a two-card guide setup vs 124.6 on one card for short code prompts). It helps concurrency: eight simultaneous requests reached 596 tok/s total, about 75 each. The inter-card link ran at about 5% utilization on a PCIe 4.0 x4 slot.
- **[20:18–21:56]** Radiance v2 (November 14) replaced command-line flags with a YAML config and refuses the block FP8 and MXFP4 model files used in the most popular setup guide. Options are to pin version 1.17 or use IQ8R or IQRV4 files. The speaker cites Radiance's own measurement that IQRV4 is about 24% closer to full precision than Qwen's official FP8 at 55% of the size.
- **[21:56–23:36]** The R9700 went from $1,299 at launch to $1,999 by October 28 (per one owner), and was listed at $2,307 at Newegg on November 9 and $1,999.99 at Micro Center on November 15. The RTX 5090 shortage is also a factor. At $2,000 the card is 54–77% above launch price, and the speed gains are already "in the price."
- **[24:22–26:24]** Fit: Radiance is Linux only; WSL2 patches exist but none come from the main repository. Strata shipped a Windows package for this card on November 21 at about 62 tok/s. Prose-heavy use gains only 1.4x. RX 7900 XTX support began October 31 and is early.
- **[26:24–27:41]** Conclusion: the 4x is real on cold reads of large prompts and at session starts, fading to about 3x at very long prompts. Across full jobs the speaker's realistic figure is about 2x, with total time halved. He suggests timing one daily task before and after.

## Concepts

- Prefill (compute-bound) vs decode (memory-bound)
- Prefix (KV) caching across turns
- Speculative decoding: draft, verify, accept
- Matrix-math units and kernel quality
- Inference engine choice as a performance variable
- Tokens per job vs tokens per second
- Engine release cadence and version pinning

## Relevance to the book

This source supports Chapter 03 (Running a Model) on hardware sizing, engine choice, and the difference between prefill and decode. It informs Chapter 04 (Agents and Harnesses) on agent workloads that resend the same context and benefit from prefix caching. It supports Chapter 05 (Building a Working Stack) on benchmarking whole sessions and before/after job timings, and Chapter 06 (Miscellaneous Tools) as a tool entry for Radiance. Most numbers come from vendor, community, and single-card tests, and the speaker warns that they change with each release.

## Transcript

The full transcript is
[`transcripts/transcript_W9-fXb1lqos.md`](transcripts/transcript_W9-fXb1lqos.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
