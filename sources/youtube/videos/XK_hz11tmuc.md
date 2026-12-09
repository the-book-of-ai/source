---
video_id: "XK_hz11tmuc"
title: "NVIDIA's 4B Model That Re-Runs Its Own Layers"
channel: "Kai"
speaker: null
published: 2026-11-10
url: "https://www.youtube.com/watch?v=XK_hz11tmuc"
duration: "PT31M47S"
topics:
  - looped transformers
  - local inference
  - kv cache
  - benchmarks
---

# NVIDIA's 4B Model That Re-Runs Its Own Layers

## One-sentence summary

Kai argues that NVIDIA's 4B "Dori" model gets its reasoning-benchmark gains by re-running its middle layers one to four times per token from the same 3.7 GB file, not by storing more knowledge. He says the headline "beats 26B Gemma" average depends on a single row, that speed drops 2.3–2.7× at four loops, and that running it well on an 8–12 GB card requires specific settings: two loops, a shared KV cache, full GPU offload, and a context above 4,096.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:53–05:55]** Dori is a 4B NVIDIA model in a 3.7 GB file, released on Hugging Face without a launch event. Its model card lists 61.8% on SWE-bench Verified at four loops. The layers form an 8-layer input block, 20 middle layers, and an 8-layer output block; only the middle block repeats (one to four loops) on the same weights, with the original input passed in on each loop. SWE-bench Verified scores are 50.3, 59.5, and 61.8 at one, two, and four loops. The speaker notes that a Qwen model more than twice its size scores 61% in the same harness.
- **[05:55–08:04]** Training: a standard 4B model was trained on 4.5T tokens in NVIDIA's NVFP4 format; then the three-block split was trained on another 1.5T tokens with a random loop count (one to four) per step, so the output block handles any loop count. Reinforcement learning then routed harder prompts to deeper loops, which the speaker credits for Terminal Bench rising from 14% to 21.4% at four loops.
- **[08:04–10:15]** Reasoning-heavy scores rise with loops: Terminal Bench goes from 12.5 to 22.2, and GDPval from 815 to 967, which the speaker says is within 20 points of a Qwen model with about nine times the parameters. Factual recall does not move: AA-Omniscience stays near 10.0 at every loop count, versus 15.0 for a same-size model without loops and 21.1 for Gemma 26B.
- **[10:15–12:27]** Gemma 26B (A4B) holds about 25B parameters but activates about 3.8B per token. The speaker's reading: Gemma's extra memory stores facts, while Dori's loops buy deliberation, so the loops cannot add knowledge. NVIDIA's headline average at four loops (40.6 vs. Gemma's 36.7) includes a non-hallucination row (79.4 vs. 16.4). Without that row, the speaker recalculates 38.6 for Gemma and 37.1 for Dori.
- **[12:27–15:08]** Speed is limited by memory reads. At Q5 (3.67 GB), each token reads about 3 GB plus roughly 1.3 GB per extra loop, so four loops reads about as much as a dense 9B model. Measured slowdowns from one to four loops are about 2.4× on an RTX 4090 (188 to 78 tok/s), 2.5× on an 8 GB RX 5700 XT (71.5 to 29), and 2.6× on a 24 GB MacBook Air M5 (28 to 11).
- **[15:08–17:48]** For agents, NVIDIA's GDPval data shows that at one loop the model wrote about 212,000 tokens over 116 turns per task, and at four loops about 85,000 tokens over 49 turns. On an RTX 4090 that is roughly the same wall-clock time (about 18–19 minutes) with a higher score. On SWE-bench, four loops takes about 1.8× as long as one loop (about 5.3 vs. 3 minutes) for 11.5 more points. NVIDIA recommends two loops, which the speaker says captures about 80% of the SWE-bench gain and 86% of the GDPval gain.
- **[17:48–21:28]** Each loop keeps its own KV cache by default, so memory grows with loop count. The speaker estimates the 256K-context cache at about 9.8 GB at one loop, 15.2 GB at two, and 26.1 GB at four, and says the model card's vLLM command (two loops, full context, up to 128 concurrent conversations) would overrun a 16 GB card if run unchanged. NVIDIA's "last loop" flag shares one cache across loops, at an accuracy cost the speaker puts between −2.1 and +0.4 points (long-document 72.9 to 70.8). On an 8 GB card, the cache budget supports about 40,000 tokens at four loops without the flag and about 107,000 with it.
- **[21:28–23:54]** Defaults are a trap. The GGUF file's built-in loop count is four, with a cache per loop, so loading it without overrides gives the slowest and most memory-hungry setting. NVIDIA's llama.cpp command sets two loops but also a 4,096-token context. llama.cpp counts each loop as its own layers (113 at two loops), so a setting of 36 GPU layers put only 36 of 113 on the GPU: 6.8 tok/s, vs. 27.3 with all layers on an RTX 3060. The recommended sampling (temperature 1.0, top-K off) produced 122 KB of runaway output in one of three runs.
- **[24:33–26:16]** The model card's benchmarks are for the BF16 file (8 GB), not the Q5 file people will download. NVIDIA's November 2 follow-up gives Q5 Terminal Bench scores of 15.0, 19.2, and 18.3 at one, two, and four loops, so two loops is the best point on Q5. Long-document scores are essentially tied (70.4 vs. 70.1 at two and four loops), while GDPval still climbs.
- **[26:16–31:03]** Standard llama.cpp and vLLM run the loops one token at a time. A GitHub experiment with wavefront decoding and fused kernels raised four loops on an RTX 4090 from 78 to 243 tok/s, against 319 for a tuned one-loop build (about 1.3× penalty instead of 2.4×); a related vLLM pull request was closed on October 26. The speaker's buyer guidance: for 8–12 GB, use two loops, last loop, all layers on GPU, and a context above 4,096; four loops suits long agent runs; for 24 GB, skip Dori and run Gemma 26B (A4B) at 4-bit (about 14 GB), which the speaker says wins on Terminal Bench (35.0 vs. 22.2) and science (80.4 vs. 72.2).

## Concepts

- Looped transformers and loop count
- Mixture of experts vs. looped compute: memory for facts, compute for deliberation
- Memory-bound decoding and per-token weight reads
- KV cache per loop and shared-cache ("last loop") trade-offs
- Non-hallucination benchmarks and how averages can hide a single row
- BF16 vs. quantized (Q5) evaluation
- Wavefront decoding

## Relevance to the book

This source supports Chapter 02 (model families, reading benchmark tables, quantization effects, and how averages can hide a row) and Chapter 03 (VRAM and KV-cache sizing, llama.cpp layer offload and loop flags, and choosing a model for a given card). The agent token-efficiency argument belongs in Chapter 04 (agent loops and cost), and the setup checklist fits Chapter 05. The figures are the speaker's readings of NVIDIA's model card and papers, plus community measurements, as reported in a video published 2026-11-10.

## Transcript

The full transcript is
[`transcripts/transcript_XK_hz11tmuc.md`](transcripts/transcript_XK_hz11tmuc.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
