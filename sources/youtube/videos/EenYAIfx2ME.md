---
video_id: "EenYAIfx2ME"
title: "Humanoid GPT, GitHub for Robotics, Sana Real-Time AI Video Editing and D4rt 4D Scene Model AI News"
channel: "Kai"
speaker: null
published: 2026-06-08
url: "https://www.youtube.com/watch?v=EenYAIfx2ME"
duration: "PT20M24S"
topics:
  - ai news
  - robotics
  - video models
  - computer use
  - text-to-speech
---

# Humanoid GPT, GitHub for Robotics, Sana Real-Time AI Video Editing and D4rt 4D Scene Model AI News

## One-sentence summary

This is a news roundup covering NVIDIA's real-time Sana Streaming video editing, Holo 3.1 computer-use models, Stable Audio 3, dots.tts, DeepMind's CVPR best-paper D4RT 4D reconstruction, a robotics sharing platform, markerless motion capture, an open image judge, Microsoft VibeVoice, and Humanoid GPT. Most items are presented from their project pages and papers, with little independent testing by the speaker. The recurring themes are real-time generation on consumer hardware, local/open-weight releases, and models that unify previously separate pipeline stages.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:34–02:51]** NVIDIA's Sana Streaming edits video-to-video in real time at 1,280×704 on a single RTX 5090, using a hybrid diffusion transformer, cycle reverse regularization for temporal consistency, and bounded-memory streaming.
- **[02:51–05:47]** H company's Holo 3.1 improves AndroidWorld from 67% to 79.3% for its 35B model (58% to 71% for the 4B/9B variants), adds function calling, and ships FP8, Q4 GGUF, and NVFP4 quantized weights; NVFP4 is claimed at 1.41× FP8 throughput and to cut DGX Spark step time from 6.8s to 3.3s.
- **[05:47–08:01]** Stability AI's Stable Audio 3 is presented as trained entirely on fully licensed data with three open-weight variants, while Red Note AI Lab's dots.tts drops discrete audio tokens for a continuous autoregressive design and reports SEED-TTS-Eval word error rates of 0.94% (Chinese), 1.30% (English), and 6.60% (Chinese hard set) under Apache 2.0.
- **[08:01–09:54]** Google DeepMind's D4RT, described as CVPR 2026 best paper, unifies depth, motion tracking, and camera estimation to produce 3D tracks for every pixel of a dynamic scene in world coordinates.
- **[09:54–13:47]** Tanker packages robot hardware instructions, software, data, and models in one place, with an AI called Leonardo that turns first-person build video into assembly documentation; MAMMA predicts 512 surface landmarks per person plus uncertainty, visibility, and contact probabilities, trained partly on a 2.5-million-crop synthetic dataset, to handle close multi-person interaction without body interpenetration.
- **[13:47–17:26]** Alibaba's Qwen Image Bench (Q-Judge), built on Qwen 3.5 under Apache 2.0, scores images on quality, aesthetics, alignment, real-world fidelity, and creativity; Microsoft's VibeVoice generates up to 90 minutes with up to four speakers using 7.5 Hz continuous speech tokenizers, though Microsoft temporarily disabled its repo over misuse concerns.
- **[17:26–19:54]** Humanoid GPT, from Tsinghua University and Galbot, was trained on a claimed 2-billion-frame motion corpus (20× the cited Sonic baseline), runs on a Unitree G1 with under 1.5 ms latency on an RTX 4090 via ONNX/TensorRT, and is said to show scaling laws for motion tracking.

## Concepts

- Real-time streaming video editing
- Quantized local inference (GGUF, FP8, NVFP4)
- Continuous vs discrete audio tokens
- Unified 4D scene reconstruction
- Markerless motion capture with contact modeling
- Open judge models for image evaluation
- Motion-tracking scaling and embodiment platforms

## Relevance to the book

Useful as a dated snapshot for Chapter 02's model landscape, Chapter 03's quantized local-inference options (especially Holo 3.1's GGUF/NVFP4 figures), and Chapter 06's miscellaneous tools such as open image judges and transcription/TTS models. All benchmark figures are vendor or paper claims as of 2026-06-08 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_EenYAIfx2ME.md`](transcripts/transcript_EenYAIfx2ME.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
