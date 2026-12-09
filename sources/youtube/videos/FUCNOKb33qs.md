---
video_id: "FUCNOKb33qs"
title: "Grok 4.5 beats Claude and GPT, Seedream 5.0, Reve 2.1,Muse image and Video by Meta | AI News"
channel: "Kai"
speaker: null
published: 2026-07-10
url: "https://www.youtube.com/watch?v=FUCNOKb33qs"
duration: "PT23M15S"
topics:
  - ai news
  - frontier models
  - image models
  - robotics
  - token efficiency
---

# Grok 4.5 beats Claude and GPT, Seedream 5.0, Reve 2.1,Muse image and Video by Meta | AI News

## One-sentence summary

This news roundup covers Meta's agentic Muse Image/Video, xAI's token-efficient Grok 4.5, Ant Group's cross-embodiment LingBot VLA 2.0, NVIDIA's unified AudX 2B audio model, OpenMOSS's single-pass diarized transcription, Alibaba's higher-resolution One Streamer, ByteDance's Seedream 5.0 Pro, Reve 2.1, and the Alaya World interactive world model. The speaker repeatedly flags where numbers are vendor-published without independent evaluation. The strongest book-relevant thread is cost per task: Grok 4.5's claimed advantage comes mainly from using far fewer tokens, not only from lower per-token prices.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:54–04:26]** Meta's Muse Image, from Meta Superintelligence Labs, is described as an agentic system that uses search and code tools, self-refines (a behavior said to have emerged in reinforcement learning), and scales quality log-linearly with test-time compute; it ranked #2 on Arena for text-to-image, single-image, and multi-image editing as of July 5, with a Content Seal watermark said to survive cropping and screenshots, while Muse Video ranked #3 with acknowledged audio-sync and fast-motion gaps.
- **[04:26–07:07]** xAI's Grok 4.5 scored 83.3 on Terminal-Bench 2.1, 29.0 on SWE-Marathon, 62.0 on DeepSWE 1.0, and 64.7 on SWE-Bench Pro in xAI's own published numbers with no independent confirmation yet; it reportedly resolves SWE-Bench Pro tasks with 15,954 average output tokens versus Opus 4.8 Max's 67,020 (4.2× fewer), serves at 80 tok/s, and is priced at $2/$6 per million input/output tokens versus Opus 4.8's $5/$25.
- **[07:07–10:00]** Ant Group's LingBot VLA 2.0 is a 6B Apache 2.0 vision-language-action model built for cross-embodiment generalization, larger action spaces, and predictive-dynamics distillation; it improved GM-100 progress/success to 66.2/34.4 on AgileX CoBot Magic from 58.2/30.0 for v1.0, and runs one inference in about 130 ms on an RTX 4090D.
- **[10:00–13:26]** NVIDIA's 2B AudX 2B unifies speech recognition, diarization, TTS, sound generation, and translation while aiming to preserve text ability (128K context, vLLM/Transformers), but under a non-commercial NVIDIA license; OpenMOSS's 0.9B MOSS Transcribe Diarize (Apache 2.0) transcribes up to 90 minutes with speaker attribution in one pass, reporting 6.97% character error and 2.50% speaker-attribution error on its podcast benchmark.
- **[13:26–17:49]** Alibaba's One Streamer v0.2 raises output from 192×336 to 640×368 (3.3× pixels) at unchanged ~200 ms model-side latency via a thinker/performer split across GPUs, with code not yet public; ByteDance's Seedream 5.0 Pro offers precision editing with up to 10 separable layers and 14-language text rendering at about $0.032–$0.09 per image up to 2048×2048, with no formal benchmarks published at launch.
- **[17:49–22:17]** Reve 2.1, from a roughly 65-person team, builds an editable layout before rendering, jumped 36 Arena points in a month to #2 in text-to-image at 1,306, and is closed-weight; the open-source 15B Alaya World generates navigable 720p/24 FPS worlds with a dual explicit-3D-cache and frame-history memory for consistency when revisiting locations, plus mid-generation text-triggered events.

## Concepts

- Agentic image generation and test-time compute scaling
- Token efficiency vs per-token price
- Cross-embodiment vision-language-action models
- Unified audio models and license restrictions
- Single-pass transcription with diarization
- Layout-first editable image generation
- World models with spatial memory and revisitation consistency

## Relevance to the book

Supports Chapter 02's frontier-model and token-efficiency comparison, Chapter 04's per-task agent cost framing, and Chapter 06's audio/transcription and media tools. Most figures are vendor-published as of 2026-07-10, several explicitly without independent evaluation, and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_FUCNOKb33qs.md`](transcripts/transcript_FUCNOKb33qs.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
