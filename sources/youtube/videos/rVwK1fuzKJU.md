---
video_id: "rVwK1fuzKJU"
title: "SeFI image, Leanstral Beats Every Math AI, Hy3 Challenges GPT, Agents A1 & Bytedance AI News"
channel: "Kai"
speaker: null
published: 2026-07-07
url: "https://www.youtube.com/watch?v=rVwK1fuzKJU"
duration: "PT20M5S"
topics:
  - ai news
  - formal reasoning
  - open-weight models
  - agents
  - 3d generation
---

# SeFI image, Leanstral Beats Every Math AI, Hy3 Challenges GPT, Agents A1 & Bytedance AI News

## One-sentence summary

This news roundup covers Mistral's Leanstral 1.5 formal-reasoning model, Tencent's Hy3, Intern Science's Agents A1, the SeFI/CFI semantic-first image model, ByteDance's Depth Anything 3, and GenRecon 3D scene reconstruction. Kai reports the teams' benchmarks, costs, and release terms, with several models presented as open-weight and runnable or accessible via APIs.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:27–03:41]** Mistral's Leanstral 1.5, a Lean 4 proof-engineering model, is reported to saturate MiniF2F at 100% on validation and test, solve 587 of 672 PutnamBench problems (seven more than Seed Prover 1.5), and reach 87% on FATE-H and 34% on FATE-X, at roughly $4 per problem versus $300+ estimated for Seed Prover 1.5's high setting.
- **[02:50–05:01]** Its test-time scaling is reported as smooth from 25k to 4M tokens per attempt (44 Putnam problems solved at 50k tokens, 244 at 200k, 493 at 1M, 587 at 4M); on real Rust repositories it flagged 47 violated properties across 57 repos, 11 pointing to genuine bugs including five previously unknown.
- **[05:01–06:07]** Leanstral 1.5 has 119B total and 6B active parameters, uses mid-training, supervised fine-tuning, and CISPO reinforcement learning in prover and code-agent environments, and is released under Apache 2.0 on Hugging Face with a free API endpoint, though serving the full checkpoint is described as server-grade/cloud rather than consumer.
- **[06:07–08:51]** Tencent's Hy3 (Hunyuan 3) is a 295B-total / 21B-active model with 256k context and no-think/low/high reasoning modes, rebuilt after Tencent replaced its training infrastructure in February 2026; it scores 74.4% on SWE-bench Verified versus Opus 4.6's 80.8% and GPT-5.4's 78.6% as reported, with cited production time-to-first-token down 54% and Tencent Cloud pricing of 1 yuan per million input / 4 yuan per million output tokens; note the transcript gives conflicting third-party figures — $0.063 per million input tokens in the introduction versus as low as $0.63 via OpenRouter later — so that price needs rechecking.
- **[08:51–11:37]** Intern Science's Agents A1, a 35B MoE agentic model trained via a domain-grounded knowledge-action graph and multi-tier on-policy distillation, is reported at 56.36 on Seal-0, 75.51 on BrowseComp, 44.33 on SCode, 40.0 on Frontier Science Research, and 80.61 on IFBench, with weights, code, and an evaluation framework on Hugging Face.
- **[11:37–14:39]** The SeFI/CFI image model uses semantic-first diffusion, denoising a semantic stream slightly ahead of a texture stream; its 5B version is reported at 0.88 on GenEval and 0.978 on LongTextBench, trained with 125 A800 GPU-hours as stated, in 1B/2B/5B sizes with the smaller ones described as consumer-runnable.
- **[14:39–17:54]** ByteDance's Depth Anything 3, a single vanilla DINOv2-based transformer with a depth-ray representation, is reported to beat VGGT by 35.7% on camera-pose accuracy and 23.6% on geometric accuracy, was accepted as an ICLR 2026 oral, and has community Blender, ComfyUI, ROS2, and WebXR integrations.
- **[17:54–19:50]** GenRecon reconstructs a complete PBR-material 3D mesh of a room from eight photos by treating reconstruction as conditional 3D generation over jointly generated chunks (built on TRELLIS.2 as transcribed), reporting 16% better geometric accuracy than cutting-edge baselines, with code and checkpoints released June 29.

## Concepts

- Formal reasoning and proof engineering in Lean 4
- Test-time scaling with token budgets
- Mixture of experts: total vs active parameters
- Configurable reasoning modes (no-think/low/high)
- Semantic-first diffusion for text-to-image
- Multi-view 3D geometry and depth-ray representations
- Generative priors for 3D scene reconstruction

## Relevance to the book

Supports Chapter 02 (Models) with Leanstral, Hy3, and Agents A1 releases, active-parameter sizing, and benchmark caveats, Chapter 04 (Agents and Harnesses) with long-horizon agentic evaluations, and Chapter 06 (Miscellaneous Tools) with the image and 3D tools. All scores, costs, and prices are team-reported as of 2026-07-07 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_rVwK1fuzKJU.md`](transcripts/transcript_rVwK1fuzKJU.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
