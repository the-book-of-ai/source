---
video_id: "0ixklwdIsuY"
title: "China Just Open-Sourced 6 Ways to Speed Up Your AI Inference (Tencent AngelSpec)"
channel: "Kai"
speaker: null
published: 2026-09-01
url: "https://www.youtube.com/watch?v=0ixklwdIsuY"
duration: "PT15M54S"
topics:
  - speculative decoding
  - inference optimization
  - tencent
  - vllm
  - serving
---

# China Just Open-Sourced 6 Ways to Speed Up Your AI Inference (Tencent AngelSpec)

## One-sentence summary

Kai walks through Tencent's AngelSpec, a training framework for speculative-decoding drafters rather than an inference engine, and argues its real lesson is systemic: once the drafter is good enough, the verifier becomes the bottleneck, so adaptive verification beats drafting more tokens. He also stresses that the published numbers are Tencent's own, that block drafters lose in some regimes, and that configuration mistakes can make serving slower.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:12–02:22]** AngelSpec is not a drop-in replacement for an inference engine; it is a training framework that builds the small drafter model used in speculative decoding, where a cheap model guesses tokens ahead and the large model verifies them in roughly one pass at no quality cost.
- **[02:22–03:56]** The six methods split into two schools: autoregressive drafters (MTP, native to Tencent's Hy3, and Eagle 3, which reads the target model's internal state) and block-diffusion drafters that emit a whole block in one pass (DFlash from UC San Diego, DFlare from Peking University and Tencent, DSpark from DeepSeek's serving team, and DFly, Tencent's own contribution).
- **[03:56–04:33]** On Hy3's 21B-active model the speaker reports acceptance of about 3 tokens per pass for MTP, 3.69 for DFlash and 4.79 for DFly — nearly 60% above the autoregressive approach.
- **[04:33–06:00]** Block drafting decays within the block because later tokens are written without knowing earlier ones; vLLM data on DeepSeek V4 shows survival falling from over 70% for the first token in a seven-token block to under 10% by the seventh, which DFly's added sequential head tries to fix.
- **[06:00–06:27]** Tencent's own ablation moves acceptance from 3.77 (DFlash backbone) to 4.40 (new backbone), 4.56 (sequential head), 4.60 (hidden-state correction) and 4.75 after adding 700,000 code and math training prompts — the data bought 0.15 tokens with almost no engineering.
- **[07:08–08:31]** Offline, DFly at block length 8 benchmarks 1.98–2.40x faster than plain decoding at 4–32 concurrent users (Tencent's numbers on Tencent hardware), but under live load throughput flatlines — 860, 858 and 848 tok/s at 48, 56 and 64 users — because the verifier is saturated.
- **[08:31–10:09]** DCut, the sixth component, spends the verification budget adaptively by stopping verification when a draft looks shaky; at 64 users it lifts throughput from about 848 to 981 tok/s, roughly 16% more, for a small drop in acceptance rate.
- **[09:20–10:40]** The same idea appeared as DeepSeek's confidence-scheduled verification on July 6th, weeks before AngelSpec, and vLLM shipped it upstream on August 14th crediting DeepSeek — the version that reached the engine everyone runs was not Tencent's.
- **[10:40–11:30]** Tencent publishes where it loses: on MT-Bench plain MTP beats both block drafters (2.08x vs 1.89x base decoding at 64 users), and drafters trained on non-thinking output drop from 4.79 to 3.29 accepted tokens, a 31% fall, in thinking mode.
- **[11:30–13:34]** Prebuilt drafters are on Hugging Face under Angel Slim for Tencent's and Alibaba's target models; for anything else the usable output is vLLM's method flags, with adaptive verification currently limited to DSpark, an FP8 KV cache and full CUDA graphs, and incompatible with pipeline parallelism, LoRA and logprobs — and the speaker warns a misconfigured dynamic schedule in an open vLLM issue cut throughput from 232 tok/s to 24–157.
- **[13:34–14:48]** The work was benchmarked on eight export-restricted H20 GPUs (about 296 TFLOPS vs an H100's 1,979), which the speaker uses to explain the efficiency push, the ecosystem play of giving away a trainer that makes Hy3 the default target, and AngelSpec's custom license versus Hy3's Apache 2.0.

## Concepts

- Speculative decoding and draft acceptance rate
- Autoregressive vs block-diffusion drafting
- Verifier-bound throughput at high concurrency
- Adaptive verification (DCut / confidence-scheduled verification)
- Architecture gains vs training-data gains
- Concurrency-dependent serving configuration

## Relevance to the book

Supports Chapter 03's coverage of inference optimization and serving stacks, and Chapter 05's practical guidance on evaluating vendor benchmarks and testing configuration changes before production. Acceptance and throughput figures are Tencent's as reported on 2026-09-01 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_0ixklwdIsuY.md`](transcripts/transcript_0ixklwdIsuY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
