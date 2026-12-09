---
video_id: "ibGW_YqQmLg"
title: "Claude Fable 5, Grok imagine 1.5, Gemini Live Translate, HumanEgo Robot, Mirage World Model AI News"
channel: "Kai"
speaker: null
published: 2026-06-10
url: "https://www.youtube.com/watch?v=ibGW_YqQmLg"
duration: "PT21M52S"
topics:
  - ai news
  - frontier models
  - open-weight models
  - robotics
  - world models
---

# Claude Fable 5, Grok imagine 1.5, Gemini Live Translate, HumanEgo Robot, Mirage World Model AI News

## One-sentence summary

A weekly news roundup led by Anthropic's Claude Fable 5 / Mythos 5 launch claims (including Stripe's one-day, 50-million-line migration), followed by xAI's Grok Imagine 1.5, the open-weight N2 Pro and Quasar models, Meta's LeVar camera re-rendering, vLLM Omni, the HumanEgo robot-learning result, SCAIL2 character animation, Gemini Live Translate, and Microsoft's Mirage world model — all vendor/paper claims relayed without independent testing.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:51–03:20]** Anthropic's Claude Fable 5 reportedly tops Cognition's Frontier Code benchmark; Stripe says it migrated a 50-million-line Ruby codebase in one day versus 2+ months by hand; it rebuilds web-app source from screenshots, beats Pokémon Fire Red with a minimal vision-only harness, and in Slay the Spire, persistent file memory improved it 3x more than the same treatment improved Opus 4.8. Sibling model Mythos 5 reportedly accelerated protein design ~10x, with strong candidates on 9 of 14 targets.
- **[03:20–04:08]** Structurally, Fable 5 is the safeguarded release: sensitive queries (mainly cybersecurity, <5% of sessions) route to Opus 4.8, while Mythos 5 lifts those safeguards for vetted defenders via Project Glasswing. Pricing is $10 per million input / $50 per million output tokens, less than half the Mythos preview price.
- **[04:08–04:50]** xAI's Grok Imagine 1.5 animates a single image plus a natural-language motion/camera prompt into up to 720p video, aiming to preserve the source frame's lighting and detail so shots can be chained into consistent sequences; the API is live.
- **[05:41–08:29]** N2 Pro (SI AI, Shanghai) is a 397B-parameter MoE (17B active) on a Qwen 3.5 base with "adaptive thinking" that toggles reasoning by task complexity (claimed ~20% token savings). Relayed scores: SWE-bench Verified 80.8 (GPT-5.5 82.9, Opus 4.7 87.6), Terminal-Bench 2.1 75.3 — beating Opus 4.7's 69.7 — and BrowseComp 83.7. Pro and the 35B-A3B Mini are open-weight on Hugging Face.
- **[09:01–10:24]** Quasar (SILX AI) is a 3B MoE / 1B-active preview using linear attention (linear rather than quadratic scaling with sequence length) and trained entirely on Bittensor's decentralized compute network (subnet 24); weights are on Hugging Face under Apache 2.0.
- **[10:24–12:26]** Meta Reality Labs' LeVar (CVPR 2026) re-renders video from new camera angles by conditioning on the latent geometric knowledge of a pretrained 4D reconstruction model instead of a rendered point cloud, reportedly beating RecamMaster, Gen-3C, and TrajectoryCrafter on consistency and camera-trajectory accuracy.
- **[12:26–13:34]** The vLLM team launched vLLM Omni, extending the widely used open-source serving framework from text-only to omnimodal models (audio, video, images — e.g. Gemma 4 12B, Qwen 2.5 Omni) with its continuous batching and KV-cache optimizations.
- **[13:34–16:16]** HumanEgo (University of Maryland) trains robot policies from egocentric human video (Meta Aria glasses: 6-DoF SLAM, 3D hand pose) via "interaction-centric tokens," reporting 92.5% average success across four real tasks from 30 minutes of human video per task (75% at 15 minutes), beating ACT trained on 30 minutes of robot teleoperation with only 8 minutes of human data, and zero-shot transfer across robot arms, cameras, and environments. Dataset (122 recordings) is on Hugging Face.
- **[16:16–18:27]** SCAIL2 (Tsinghua / ZAI) drops the skeleton intermediate in character animation, concatenating the driving video's latent tokens directly; trained on the 60,000-pair MotionPair dataset, it reportedly handles close multi-character interactions where skeleton methods tangle limbs and generalizes zero-shot to animal-driven and egocentric driving sources.
- **[18:27–21:36]** Google's Gemini 3.5 Live Translate (announced June 9) does near-real-time spoken translation preserving intonation and pacing, live in AI Studio, Translate, and Meet via the Gemini Live API. Microsoft's Mirage stores scene content as 3D latent tokens (never rendering to RGB), claiming 10.57x faster generation, 55x lower 3D-cache memory, and a 70.36 WorldScore — the benchmark's highest — versus Spatia, Voyager, Gen-3C, and VMem.

## Concepts

- Adaptive (task-dependent) reasoning in MoE models
- Linear vs softmax attention for long context
- Decentralized training on Bittensor
- Interaction-centric tokens and the embodiment gap
- Skeleton-free character animation via latent concatenation
- Latent spatial memory for world models
- Omnimodal serving with vLLM Omni

## Relevance to the book

A dated news snapshot useful mainly for Chapter 02 (new model families, open weights, agentic benchmark claims), Chapter 06 (vLLM Omni and translation/video tools), and Chapter 07 (projects and papers to follow up). Every figure is a launch or paper claim from the week of 2026-06-10 and must be re-verified before any use in the book.

## Transcript

The full transcript is
[`transcripts/transcript_ibGW_YqQmLg.md`](transcripts/transcript_ibGW_YqQmLg.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
