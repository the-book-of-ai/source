---
video_id: "dlyic4oco4s"
title: "Mac Studio vs AMD AI PC: Don't Buy Before Watching This"
channel: "Kai"
speaker: null
published: 2026-09-16
url: "https://www.youtube.com/watch?v=dlyic4oco4s"
duration: "PT17M35S"
topics:
  - mac studio
  - amd ryzen ai max
  - local inference
  - prefill vs decode
  - hardware sizing
---

# Mac Studio vs AMD AI PC: Don't Buy Before Watching This

## One-sentence summary

Kai argues that tokens-per-second benchmarks mislead local-AI buyers because they measure decode (memory-bandwidth-bound, where the Mac Studio wins) while most real waiting is prefill (compute-bound, where the cheaper AMD Ryzen AI Max+ 395 box trades blows), so for the mixture-of-experts models and multi-model workflows most people actually run, the AMD machine — correctly configured and in a known-good variant — is the better-value purchase.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:34–02:48]** The Mac Studio M5 Ultra moves 1.2 TB/s of memory bandwidth and the M5 Max 614 GB/s; at 128 GB of unified memory an AMD Ryzen AI Max+ 395 box runs about $3,999 against $5,399 for the Mac Studio — a $1,400 gap and a roughly 2.4:1 bandwidth ratio are the two numbers most comparisons stop at.
- **[02:48–03:38]** Every response has two phases: prefill, where the model reads the whole prompt and is bottlenecked by GPU compute, and decode, where it generates token by token and is bottlenecked by memory bandwidth; published tokens-per-second figures measure only decode.
- **[04:27–04:51]** In a cited M1 Max test with a 35B model, prefill was 94% of total waiting time at 8,500 tokens of context, so the decode number the speaker bought a machine around accounted for about 6% of the actual experience.
- **[04:51–06:15]** Apple's bandwidth lead is largest on dense models (a measured 2.26x lead on a dense 12B Gemma 4), but shrinks on mixture-of-experts models — 1.6x on GPT-OSS 120B (about 5.1B active parameters) and effectively 25% on Qwen 3.6 35B (about 3B active) — and MoE is what most models worth running on 128 GB now are; on prefill the two machines trade blows, with AMD sometimes ahead.
- **[06:52–07:38]** The AMD chip's measured bandwidth is about 212 GB/s against a 256 GB/s spec, and its GPU delivered under 5 TFLOPS (under 9% of its 59-TFLOP peak) without the right software stack but 36 TFLOPS with hipBLASLt — the software stack matters on AMD in a way it does not on Apple.
- **[08:26–09:30]** Four documented configuration changes (headless operation, raised GPU allocation, a performance daemon, one kernel command-line entry) raised prefill about 12–13%, and community flash-attention support for the iGPU more than doubled decode and tripled prefill, cutting a 16,000-token prompt plus 1,000-token answer from 147 to 58 seconds — free gains from a git pull rather than a new chip.
- **[10:05–10:50]** A realistic 128 GB workflow is a constellation — a 27–30B coding model surrounded by small routing, summarisation, vision/OCR and checking models, several resident at once at 30–60 tok/s per session across three or four concurrent sessions — making 128 GB a capacity purchase, not a bandwidth purchase, that both machines deliver.
- **[10:50–11:28]** Power differs sharply: the Mac Studio draws up to 480 W continuously while the AMD box ran a 35B model under 100 W in total; the speaker cites 46.9 tok/s on a 120B model on AMD against 13.77 tok/s on a dual-3090 Ti tower behind a 1,500 W supply.
- **[11:51–13:28]** Cheap Ryzen AI Max+ 395 mini PCs are traps: some ship with the memory bus firmware-capped at about 117 GB/s against the platform's roughly 215 GB/s, others ship with broken ROCm; the variants the community reports working (the speaker names the Minisforum MSS-1 Max and Framework Desktop) cost $600–$1,000 more.
- **[13:28–15:32]** Buy the Mac Studio for dense models, image/video tooling maturity, more than 128 GB (up to 512 GB on M5 Ultra) or use as a workstation (about 27% faster single-core, llama.cpp compiled about a third quicker); buy the AMD box for MoE local inference if you will spend a Saturday configuring it and accept an earlier-stage, faster-improving platform.

## Concepts

- Prefill (compute-bound) vs decode (bandwidth-bound)
- Memory bandwidth vs model capacity as the buying criterion
- Dense vs mixture-of-experts models and active parameters
- Software-stack maturity: hipBLASLt, ROCm and flash attention
- Multi-model constellations resident in unified memory
- Power draw and always-on running cost
- Firmware-capped hardware variants

## Relevance to the book

Core material for the hardware-sizing and local-inference guidance in Chapter 03, especially prefill/decode bottlenecks, MoE active-parameter effects and unified-memory capacity planning, with supporting workflow detail for Chapter 05. Prices, bandwidth figures and community benchmarks are the speaker's as of 2026-09-16 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_dlyic4oco4s.md`](transcripts/transcript_dlyic4oco4s.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
