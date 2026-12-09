---
video_id: "WVC03w3AG6k"
title: "Microsoft MAI Models, Live AI Characters, 3D from One Image & More AI News"
channel: "Kai"
speaker: null
published: 2026-06-04
url: "https://www.youtube.com/watch?v=WVC03w3AG6k"
duration: "PT16M26S"
topics:
  - ai news
  - microsoft mai
  - streaming avatars
  - 3d reconstruction
  - coding models
---

# Microsoft MAI Models, Live AI Characters, 3D from One Image & More AI News

## One-sentence summary

In this news roundup Kai covers Microsoft's seven-model MAI family unveiled at Build 2026 as a move beyond reselling OpenAI, a streaming system that generates synchronized character audio and video live, a panoramic-image method that reconstructs 3D geometry in one pass, and JetBrains' small open coding model Mellum 2.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:51–01:41]** Microsoft's MAI superintelligence team unveiled seven models at Build 2026 spanning reasoning, image generation, transcription, voice, and code, including MAI Thinking 1 as a direct entry into the reasoning space against models such as o3 and DeepSeek R1, though with few public benchmarks yet.
- **[01:41–02:29]** MAI Image 2.5 launched at number three on the Arena text-to-image leaderboard, with Microsoft claiming a step-change over MAI Image 2 in text rendering, stylized illustration, and commercial and brand imagery.
- **[02:29–03:07]** MAI Transcribe 1.5 is claimed to achieve the lowest word error rate on the Fleurs benchmark across 25 languages against Scribe V2, Whisper Large V3, GPT Transcribe, and Gemini 3.1 Flash Lite, and to run 2.5 times faster than Microsoft's existing Azure fast offering; the speaker highlights its demos in noisy cafe and code-switching office audio.
- **[04:33–05:59]** MAI Voice 2 was announced as the successor to a Voice 1 that could generate 60 seconds of audio in 1 second with voice cloning from a few seconds of audio, MAI Code 1 Flash is already integrated into GitHub Copilot and VS Code, and lighter Flash variants of the image and voice flagships are coming — together read by the speaker as Microsoft building its own full model stack.
- **[05:59–06:48]** StreamChar tackles live AI characters by generating audio and video jointly rather than synthesizing speech then animating a face: a language model handles what to say while a diffusion-transformer backbone handles how it looks and sounds in a single streaming pipeline, enabling continuous synchronized output without a hard time cap.
- **[08:25–09:14]** Using techniques the speaker names as sync chunk memory and online rollout distillation, StreamChar is shown holding character identity, movement, and lip sync across several minutes of continuous output where most video models drift after seconds; it is a research release from the Alibaba Tongyi lab behind Animate Anyone.
- **[09:14–10:38]** The panoramic geometry project (called PAGE in the transcript) projects a 360° image into six cube faces so a model trained on regular photos can process them coherently, producing scale-invariant depth, metric depth, surface normals, and a sky mask in one forward pass, with code, weights, and datasets released.
- **[10:38–11:37]** On the speaker's reported benchmarks, the system reaches 9.67% absolute relative error on Matterport3D-360 against DA Squared at 11.06%, and 9.36% on the outdoor Zurich Pano set where DA Squared falls to 61.22% — roughly a six-times improvement outdoors — while also beating specialist models on surface normals.
- **[12:25–13:40]** JetBrains' Mellum 2 is a 12-billion-parameter mixture-of-experts coding model with 64 experts and only 2.5 billion active parameters per token, a 131,072-token context, and an Apache 2.0 license; its Thinking variant scores 69.9% on LiveCodeBench V6 in the figures quoted.
- **[13:40–15:16]** The speaker reports Mellum 2 Thinking at 69.5% on JetBrains' own IDE-focused pairwise evaluation against Qwen3.5-9B at 56.7%, but flags weaker non-code results — 58.4% on AIME 2025+2026 and 57.6% on GPQA Diamond against Qwen3.5-9B at 81.3% — and notes the base, instruct, and thinking variants are all released on Hugging Face.

## Concepts

- Full-stack first-party model families
- Joint audio-video streaming generation
- Diffusion transformers for characters
- Cube-face projection for panoramas
- Unified depth, normals, and sky-mask prediction
- Small active-parameter coding models
- Thinking modes trained with verifiable rewards

## Relevance to the book

Supports the model-landscape survey in Chapter 02, especially small open coding models and reasoning variants, and the tools coverage in Chapter 06 for transcription, voice, image, and 3D systems. All benchmark figures are vendor or project-page numbers relayed by the speaker and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_WVC03w3AG6k.md`](transcripts/transcript_WVC03w3AG6k.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
