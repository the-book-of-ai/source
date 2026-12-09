---
video_id: "CSRrqRC9QJA"
title: "10 GPUs You Should Get for Local AI Before Qwen 4's Release!"
channel: "Kai"
speaker: null
published: 2026-11-25
url: "https://www.youtube.com/watch?v=CSRrqRC9QJA"
duration: "PT31M18S"
topics:
  - gpu buying
  - multi-token prediction
  - local inference
  - cost per token
---

# 10 GPUs You Should Get for Local AI Before Qwen 4's Release!

## One-sentence summary

Kai ranks ten GPUs for local AI by today's price divided by plain (non-speculative) decode speed on Qwen 3.8 27B, because the widely quoted higher speeds depend on multi-token prediction support that is stuck in an unmerged llama.cpp pull request and that Qwen 4 may not get in time. On that basis two RTX 3060 12 GB cards are the cheapest per token, an RTX 3090 is the safest single card, and the RTX 5090 and Arc Pro B70 rank worst on value, while software support, prompt-reading speed and split-mode settings can change the picture for any particular buyer.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–02:07]** Many published GPU speeds (for example 63 tok/s on an RTX 3090 and 155 on a 5090) come from the faster column of one GitHub table, which assumes multi-token prediction (MTP) and has been unmerged for about 90 days as of November 25, 2026. All of these numbers were measured on Qwen 3.8 27B. As of the recording, Qwen 4 small models have no released weights, size or date, so the speaker ranks by the plain column.
- **[02:07–05:20]** Decode speed is capped by memory bandwidth: the RTX 3090's 936 GB/s over a 16.56 GB 4-bit file gives a ceiling of about 57 tok/s, and plain llama.cpp reaches 41, about 73% of it. MTP lets a small head guess two or three tokens for one pass through the weights, lifting the 3090 to 63 tok/s, above that ceiling. The Qwen 4 architecture runs several residual streams, and the MTP draft PR has stalled, with its last update on October 2 and a second attempt closed on October 1. Serving frameworks such as vLLM already handle MTP for the earlier Flash Next model on NVIDIA cards.
- **[05:20–07:27]** Method: price divided by plain tokens per second. The RTX 3090 at $1,445 (three cheapest listings) gives about $35 per token/s; it reads a 64K prompt at about 767 tok/s, roughly 85 seconds. An RTX 4090 at $3,166 is 2.2 times the price for about 15% more plain speed.
- **[07:57–12:14]** Two RTX 3060 12 GB cards cost $616 and give about 34 tok/s in tensor split at 131K context with a 4-bit KV cache, or about $18 per token/s, the cheapest on the list. Prompt reading is slow: one owner measured about 4.5 minutes for a 129K prompt. Two RTX 5060 Ti 16 GB cards ($1,586 new) went from 22.1 tok/s with llama.cpp's default layer split to 37–38.3 tok/s with tensor split, a gain the speaker calls 68%; the same pair at 64K prefill takes about 91 seconds.
- **[12:50–14:48]** Two RTX 5070 Ti 16 GB cards ($2,626 at the speaker's average) reached 69.7 tok/s in one owner's own, non-standard test, about $38 per token/s. The 600 W combined draw and 2x8 PCIe slots are requirements. The speaker notes this is 91% of a 5090's plain speed for about 43% of its market price.
- **[14:48–18:46]** AMD: the RX 7900 XTX (24 GB, $1,291 now after a 39% rise) ranged from 28.8 to 41 tok/s across three owners and two backends, which the speaker attributes to software; about $31 per token/s at its best. The AI Pro R9700 (32 GB, about $1,943 at one retailer, $65 per token/s) is worth it only with the Radiance engine, which the speaker says was three to 4.2 times faster on cold prompt reads on Linux.
- **[18:46–21:58]** Intel Arc Pro B70 (32 GB) runs 21.41 tok/s on llama.cpp SYCL and 16.02 on Vulkan, but 84.56 tok/s with a community patch on vLLM with MTP; that patch is not updated for Qwen 4 and can crash with overlapping requests, so the speaker rates it about $84 per token/s. The NVIDIA Tesla V100 32 GB (about $981) gives 33.3 tok/s, about $29 per token/s, but CUDA 13 dropped Volta, so new engine releases may leave it behind.
- **[21:58–24:40]** Two Tesla P100 16 GB cards ($352 for the pair) give 17.5 tok/s on stock llama.cpp, about $20 per token/s, or 32.6 tok/s on a community fork (about $11 per token/s). Prompt reading at 65K context runs at 101–119 tok/s, so the first word arrives after roughly 9–11 minutes, and vLLM does not support them.
- **[25:21–28:06]** The RTX 5090 at a $6,133 average (3.1 times MSRP) gives 76.9 tok/s on a short prompt, about $80 per token/s. The speaker cites a Hardware Connor run at real context lengths: 74.83 tok/s at 4K, 26.22 at 64K and 22.79 at 128K. He says a 3090 writes about 29% faster than the 5090 at 64K, but the transcript never gives the 3090's 64K figure, so that comparison cannot be checked from the video.
- **[28:06–30:55]** Ranking, cheapest first: 2x 3060 ($18), 2x P100 ($20, or $11 on the fork), V100 ($29), RX 7900 XTX ($31), RTX 3090 ($35), 2x 5070 Ti ($38), 2x 5060 Ti ($41), R9700 ($65), RTX 5090 ($80), Arc Pro B70 ($84). Two filters change the order: prompt size (the P100 pair's long waits) and software support windows (V100, B70, R9700). The speaker advises buying for the plain column, checking tensor split before judging a card, and waiting for Qwen 4 weights.

## Concepts

- Multi-token prediction (MTP) and speculative decoding
- Memory-bandwidth ceiling for decode
- Prefill (prompt reading) vs decode (writing)
- Tensor split vs layer split across GPUs
- KV cache at long context
- Price per plain token per second as a buying metric
- Software support windows (CUDA, ROCm, Vulkan, SYCL)

## Relevance to the book

This source supports Chapter 03 (hardware sizing, VRAM budgets, multi-GPU setup, and prefill cost), Chapter 02 (why benchmark columns and methods need checking before citing, and what MTP changes), and Chapter 05 (engine and configuration choices such as split mode). Prices are the speaker's averages of listings as of late November 2026, and several benchmarks come from single owners, so treat the ranking as indicative.

## Transcript

The full transcript is
[`transcripts/transcript_CSRrqRC9QJA.md`](transcripts/transcript_CSRrqRC9QJA.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
