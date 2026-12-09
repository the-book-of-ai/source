---
video_id: "kQh9Hhr_eK0"
title: "Grok Imagine Video 1.5, Qwen-VLA, NVIDIA Cosmos3-Nano, MiniMax M3, Bernini AI, Stax & More AI News"
channel: "Kai"
speaker: null
published: 2026-06-02
url: "https://www.youtube.com/watch?v=kQh9Hhr_eK0"
duration: "PT17M47S"
topics:
  - video generation
  - open-weight models
  - robotics
  - multimodal models
  - ai news
---

# Grok Imagine Video 1.5, Qwen-VLA, NVIDIA Cosmos3-Nano, MiniMax M3, Bernini AI, Stax & More AI News

## One-sentence summary

Kai rounds up a week headlined by Grok Imagine Video 1.5 topping the image-to-video leaderboard with one-pass audio, MiniMax M3 combining open weights with a 1M-token context and frontier coding scores, NVIDIA Cosmos 3 Nano and Qwen-VLA pushing robot world models, and a tail of video-editing, 3D, OCR, speech, and evaluation tools.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:42–03:41]** xAI's Grok Imagine Video 1.5 preview took first place on the 720p image-to-video arena (Elo 1,473, a 52-point jump over the prior version, ahead of Seedance 2, Happy Horse, and Google Veo), generating synchronized dialogue, music, effects, and ambience in one pass at 720p/24fps for 6–15 second clips, priced at $0.14/second (480p $0.08/second) via the xAI API versus roughly $12/minute for Veo 3.1 with audio.
- **[03:41–06:11]** MiniMax M3 is presented as the first open-weight model combining frontier coding (59% on SWE-Bench Pro, ahead of the cited GPT-5.5), a 1M-token context via MiniMax Sparse Attention at roughly 1/20 the per-token compute, and native multimodality (83.5 on BrowseComp); the speaker cites 12-hour paper-replication and 24-hour GPU-kernel autonomous runs, API pricing of $0.30/$1.20 per million input/output tokens versus Opus 4.7's $5/$25, and weights to be published shortly.
- **[06:11–07:43]** NVIDIA Cosmos 3 Nano is a 16B omnimodal model using a mixture-of-transformers design (autoregressive tower for discrete outputs, diffusion tower for video/image/audio) that watches a robot, predicts what happens next, generates video and audio, and outputs action commands in fractions of a second; checkpoints and training code are available for commercial and non-commercial use.
- **[07:43–08:58]** Alibaba's Qwen-VLA (vision-language-action) scores 97.9% on LIBERO, 87.2% on RoboTwin Hard, 76.9% average out-of-distribution success on real ALOHA hardware, and 26.6% zero-shot on unseen dynamic manipulation, fully open source under Apache 2.0.
- **[08:58–10:11]** ByteDance's Bernini plans with a multimodal LLM before rendering with a diffusion-transformer renderer, unifying video-to-video editing, reference-guided editing, content insertion, and reference-to-video generation (up to five reference images) in one model, with code and weights public.
- **[10:11–12:22]** VAST AI's TripoSR converts a single image into variable-density 3D Gaussian Splats viewable in real time, and Kwai's KVL-2 is a 30B sparse MoE vision-language model activating only 3B parameters per token, multilingual and Apache 2.0.
- **[12:22–14:55]** PaddleOCR 1.6 (ERNIE 4.5 backbone) unifies text spotting, layout, tables, formulas, charts, and seal detection, topping the cited open-source OmniDocBench results with a 0.9B local variant; pyannote speaker diarization 3.1 reports 18.8% error on AMI and 11.2% on VoxConverse, with community-1 and premium tiers improving on those figures.
- **[14:55–16:18]** OpenMOSS's MOSS-TTS 1.5 supports 31 languages with more stable voice cloning, explicit pause markers, long-reference cloning, and punctuation-following prosody, under Apache 2.0.
- **[16:18–17:08]** Google Labs' Stax is a free evaluation toolkit for building product-specific evals — custom datasets and evaluators across experiment, evaluate, and analyze stages — pitched as a replacement for vibe checks and generic leaderboards.

## Concepts

- Image-to-video generation with native synchronized audio
- Sparse attention for million-token context
- Mixture of transformers (autoregressive + diffusion towers)
- Vision-language-action models and cross-embodiment transfer
- Plan-then-render video editing
- 3D Gaussian Splatting from a single image
- Sparse MoE: total vs active parameters
- Product-specific evaluation (Stax)

## Relevance to the book

Supports Chapter 02's open-weight and multimodal model survey (MiniMax M3, Qwen-VLA, KVL-2), Chapter 04's agent/evaluation framing via Stax, and Chapter 06's tools for OCR, diarization, and TTS. Vendor benchmarks and prices are as reported on 2026-06-02 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_kQh9Hhr_eK0.md`](transcripts/transcript_kQh9Hhr_eK0.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
