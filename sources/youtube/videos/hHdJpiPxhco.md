---
video_id: "hHdJpiPxhco"
title: "Qwen 3.8 27B is 3X Faster With MTP"
channel: "Kai"
speaker: null
published: 2026-08-19
url: "https://www.youtube.com/watch?v=hHdJpiPxhco"
duration: "PT14M15S"
topics:
  - qwen
  - multi-token prediction
  - speculative decoding
  - llama.cpp
  - local inference
---

# Qwen 3.8 27B is 3X Faster With MTP

## One-sentence summary

Kai argues that Qwen 3.8 27B's built-in multi-token prediction (MTP) head can multiply local generation speed at no quality cost because the full model verifies every draft token, but only if the model already fits in VRAM, the runtime's current flag spelling is used, and draft depth and temperature are tuned to the hardware and task.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:30]** The same card, model file, and prompt reportedly produced 60 tok/s without MTP and 167 tok/s with it, token-for-token identical output; Qwen released the weights on August 14th with the MTP head already trained in, yet most runtimes leave it off.
- **[01:30–02:43]** Single-token generation is memory-bandwidth-bound: at 80 tok/s the GPU re-reads roughly 18 GB of weights 80 times per second, so MTP attacks wasted passes rather than arithmetic.
- **[02:43–03:44]** MTP is built-in speculative decoding—a trained draft head proposes several tokens and the full model verifies them in about one pass—so wrong guesses are discarded and, Kai argues, quality cannot change; unlike classic speculative decoding it needs no separate draft model and adds essentially nothing to the 18 GB 4-bit download.
- **[03:44–04:47]** Qwen 3.8 27B is dense, not mixture-of-experts, so expert-offload flags do nothing; the right setup is plain layer offload plus the speculative flag.
- **[04:47–05:35]** llama.cpp renamed the speculative-decoding flag on May 13th, 2026, three days before MTP landed on the main branch; the old spelling is still silently accepted, and one write-up measured a 4090 falling from about 140 to about 70 tok/s because of it.
- **[05:35–07:46]** Draft depth is a dial with a middle peak: acceptance fell from 81% at depth two to 56% at five and 40% at eight, yet throughput peaked at 115 tok/s at depth five, while lowering temperature from Qwen's recommended sampler setting raised one researcher's acceptance from about 65% toward the previous release's ~85%.
- **[07:46–09:17]** Headline numbers are task- and hardware-specific: one card measured 167 tok/s on agent turns versus 93 tok/s on standard prompts, the 206 tok/s figure belongs to NVFP4 on Blackwell (RTX 5090) silicon and is unreachable on 3090/4090 cards, and AMD's own launch figures (up to 51.8 tok/s) were measured on Vulkan rather than ROCm.
- **[09:17–10:53]** Context and fit dominate on smaller memory: halving a 16 GB Radeon's context from 128k reportedly raised speed from 32 to 51 tok/s, an Apple-silicon laptop went from 8.3 tok/s at 8-bit to 20.3 tok/s with a ported drafter, but a 12 GB laptop whose model spilled to system RAM got 4.5 tok/s with MTP at 4-bit versus 12.8 tok/s at 2-bit without it.
- **[10:53–12:48]** Four runtimes spell the option differently and none enable it by default—llama.cpp's renamed spec-type flag (builds after May 13th, 2026), a JSON speculative-config key in vLLM, a speculative-algorithm parameter in SGLang, and simply pulling an MTP-tagged model in Ollama—and Kai advises starting at draft depth four or five and sweeping for your own peak.

## Concepts

- Multi-token prediction (MTP)
- Speculative decoding with full-model verification
- Memory-bandwidth-bound decode
- Draft depth and token acceptance rate
- Temperature's effect on draft acceptance
- Silent configuration rot from renamed flags
- VRAM fit before cleverness: offload over PCIe
- Task-dependent throughput ceilings

## Relevance to the book

Directly supports Chapter 03's local-inference tuning material (llama.cpp, Ollama, VRAM sizing, and quantization trade-offs) and Chapter 02's coverage of speculative decoding in modern open-weight releases. All speeds are third-party measurements on specific cards and tasks as reported by the speaker and should be re-measured before citing.

## Transcript

The full transcript is
[`transcripts/transcript_hHdJpiPxhco.md`](transcripts/transcript_hHdJpiPxhco.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
