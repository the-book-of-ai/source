---
video_id: "aGseXhwqiLg"
title: "Midjourney full body scanner, VibeThinker, Qwen-Robots, Happy Oyster & More | AI News"
channel: "Kai"
speaker: null
published: 2026-06-20
url: "https://www.youtube.com/watch?v=aGseXhwqiLg"
duration: "PT23M4S"
topics:
  - ai news
  - small reasoning models
  - robotics models
  - world models
  - text-to-speech
---

# Midjourney full body scanner, VibeThinker, Qwen-Robots, Happy Oyster & More | AI News

## One-sentence summary

A weekly AI news roundup covering Weibo's 3B VibeThinker reasoning model, Midjourney's ultrasonic full-body scanner, Alibaba's three Qwen Robot foundation models, two explorable world models (Dream X World and Happy Oyster), Boson AI's Higgs Audio V3 TTS, Allen AI's MoMo Motion, the Apadex deep-research agent, and Kling's Omni Director camera control — with the speaker repeatedly flagging self-reported benchmarks pending independent verification.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:41–03:30]** Weibo AI's VibeThinker, a 3B reasoning model, scores 94.3 on AIME 2026, 89.3 on HMMT 2025, 93.8 on BruMo 2025, and 80.2 on LiveCodeBench V6 — claimed comparable to DeepSeek V3.2 (671B) and Kimi K2.5 (over 1T), roughly 200x smaller — plus a 96.1% acceptance rate on fresh 2026 LeetCode contest problems, above GPT-5.2 and Claude-4.6 on that set. The speaker notes pushback (no DeepSWE benchmark, possible training-data leakage) and that Weibo positions it as a specialist for verifiable reasoning, not tool calling or agents; it is MIT-licensed and runs on consumer GPUs.
- **[03:30–07:24]** Midjourney announced Midjourney Medical: an ultrasonic CT full-body scanner using a ring of half a million sensors in a shallow pool, generating terabytes of data per second, reconstructing sub-millimeter 3D maps in a scan of no more than 60 seconds, with no radiation. It is not a product yet and not FDA-approved for diagnostics; the first Midjourney Spa is planned for end of 2027 in San Francisco, with a stated goal of 50,000+ scanners doing a billion scans a month by 2031.
- **[07:24–10:13]** Alibaba's Qwen Robot Suite comprises Qwen Robot Nav (built on Qwen 3VL, five navigation tasks in one model, 76.5% success on VLN), Qwen Robot Manip (built on Qwen 3.5, trained on 38,100+ hours of robot/human/synthetic video, unified state-action space across morphologies, first on Robo Challenge Table 30), and Qwen Robot World (natural language as the action interface, first on EWMBench and DreamGen Bench). Nav and Manip ship with public GitHub repos; World is paper-only for now.
- **[10:13–12:17]** Dream X World generates interactive, explorable worlds navigable in real time, using a progressive training pipeline (world dynamics and camera control, then open-ended events, then RL for action-following and consistency) and a world-memory mechanism so revisited locations stay spatially consistent. Code, paper, and weights (5B) are released.
- **[12:17–14:19]** Boson AI's Higgs Audio V3 is a conversational TTS model with inline tokens controlling 21+ emotions plus styles (singing, shouting, whispering) and sound effects; it claims single-digit word error rate on 100 of 111 languages on its internal benchmark and macro-averaged single-digit error on Seed-TTS, CV3, and MiniMax benchmarks. Weights are available under a research/non-commercial license.
- **[14:19–16:20]** Allen AI's MoMo Motion predicts 3D point trajectories from an image, marked points, and a text instruction, in autoregressive (smoother when the path is clear) and flow-matching (multi-outcome) versions, beating pixel-space video generators, parametric 3D methods, and constant-velocity extrapolation on the new Point Motion Bench (2,700 human-validated clips, 111 categories). Weights, the 1M-video training set, and the benchmark are openly released.
- **[16:20–18:45]** Apadex 1 is a deep-research agent using an orchestrator spinning up specialized sub-agents in parallel with a separate global verifier (up to 150 sub-agents across 15,000 steps), scoring 90.3 on BrowseComp, 94.4 on Deep Search QA, 60.8 on text-only Humanity's Last Exam with tools, 46.7 on Frontier Science Research, and 87.4 on Frontier Science Olympiad; heavy-duty mode alone lifts the base model 14.8 points on BrowseComp. These are self-reported numbers. An open-sourced model family (0.8B–35B) accompanies it, whose 4B version reportedly outperforms every open-source 30B-class model on BrowseComp.
- **[18:45–20:31]** Alibaba's Happy Oyster (previously Happy Horse 1.0) is a hosted real-time interactive world engine with directing mode (up to 3 minutes of 720p) and first-person wandering mode (up to 1 minute at 480p), with native synchronized audio; it is not open source.
- **[20:31–22:43]** Kling's Omni Director clones extreme camera moves (underground dives, Hitchcock dolly zoom, bullet time) from a reference video onto any image using a camera-grid representation, supports multi-shot sequences, and shows better control stability and less distortion than competing methods in the speaker's comparisons; code is on GitHub.

## Concepts

- Small specialist reasoning models vs frontier scale
- Ultrasonic computed tomography
- Robotics foundation models: navigation, manipulation, world models
- Interactive world models and world memory
- Conversational TTS with inline emotion control
- 3D motion prediction
- Multi-agent deep research with verification

## Relevance to the book

A dated news snapshot useful mainly for Chapter 02 (Models) on small reasoning models and robotics/world-model families, Chapter 04 (Agents and Harnesses) on multi-agent research systems, and Chapter 07 (Resources) as a pointer list. All benchmark figures are vendor- or self-reported as of 2026-06-20 and must be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_aGseXhwqiLg.md`](transcripts/transcript_aGseXhwqiLg.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
