---
video_id: "4TlbzLB3IgE"
title: "Bonsai runs on iPhone, Claude Browser ,Muse Spark, ARDY by Nvidia, 1X Robot Hand & More AI News"
channel: "Kai"
speaker: null
published: 2026-07-16
url: "https://www.youtube.com/watch?v=4TlbzLB3IgE"
duration: "PT21M15S"
topics:
  - ai news
  - quantization
  - on-device models
  - computer use
  - robotics
---

# Bonsai runs on iPhone, Claude Browser ,Muse Spark, ARDY by Nvidia, 1X Robot Hand & More AI News

## One-sentence summary

Kai rounds up a week of releases spanning Meta's Muse Spark 1.1 and a Claude Code browser, extreme 1-bit quantization that puts a 27B-class model on a phone, real-time video and unified vision models, and Nvidia and 1X robotics work, repeatedly noting which numbers are vendor claims rather than independent results.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:34–03:50]** Meta's Muse Spark 1.1, from Meta Superintelligence Labs, adds a self-managing 1M-token context, zero-shot use of new tools, MCP servers and skills, multi-agent orchestration, computer use and stronger coding, via a new Meta Model API in public preview; Kai notes there are no external public benchmarks, only internal comparisons and partner quotes.
- **[04:13–05:28]** Claude Code gains a tabbed browser in Claude Desktop's code tab (Cmd/Ctrl+Shift+B), with sign-in including Google OAuth; safety classifiers review every write action on external pages and a domain allow-list prompt applies in most modes.
- **[05:28–08:32]** Prism ML's Bonsai 27B uses ternary weights (-1/0/+1, 1.71 effective bits, 5.9 GB) or 1-bit weights (1.125 bits, 3.9 GB) to fit a phone; Kai cites 80.5 and 76.1 overall against 85.0 full precision across 15 tasks, 163/134 tok/s on an RTX 5090, vision, 262K context, and an Apache 2.0 release, while noting tool calling drops to 66.0 at 1-bit.
- **[08:32–11:24]** Open Moss's 11B real-time video model interleaves frames, questions and answers in one token sequence, using a silence token, decoupled cross-attention, frame timestamps and X-RoPE to answer anytime, stay proactively silent, or correct itself mid-sentence; released under Apache 2.0.
- **[11:24–13:33]** SenseNova Vision, a 7B model with no task-specific heads, handles ten vision tasks including detection (56.6 mAP, tied first as reported), depth (98.1 Delta 1) and referring segmentation (81.3) through text/image outputs; it is CC BY-NC 4.0, not commercial Apache 2.0.
- **[13:33–15:12]** StepFun's StepEdge is a 1+N on-device family (text/vision core plus audio, GUI-agent and image modules) claimed competitive with Qwen3-VL 4B and Gemma 4 E 4B, ahead of Claude Haiku 4.5 on OSWorld Verified, with tool-call latency under 100 ms; Kai stresses these are StepFun's internal benchmarks and weights are not all public.
- **[15:12–17:48]** Nvidia's ARDY, shown at SIGGRAPH 2026, is an autoregressive diffusion motion generator steerable mid-animation by text, mouse waypoints, kinematic constraints or future keyframes, using a hybrid root-plus-latent representation and a two-stage denoiser; model and inference code are released.
- **[17:48–20:37]** 1X's NEO hands have 25 degrees of freedom (22 in fingers/palm, 3 wrist) on quasi-direct-drive tendons at roughly 5:1–15:1, giving force transparency, tactile slip sensing, up to 45 N distal flexion and ±0.2 mm accuracy; hundreds are built, with 10,000 targeted this year.

## Concepts

- Ternary and 1-bit quantization vs 4-bit builds
- Agentic context management and multi-agent orchestration
- Computer-use safety: write-action classifiers and domain allow lists
- Streaming video understanding: silence tokens and mid-sentence correction
- Unified vision models without task-specific heads
- On-device multimodal model families
- Interactive motion generation with long-horizon constraints
- Force-transparent, back-drivable robot hands

## Relevance to the book

Supports Chapter 02 on new model families and extreme quantization, Chapter 03 on what on-device inference actually fits and how fast it runs, and Chapter 04 on computer-use agents and their safety checks. Most benchmark figures here are vendors' own as of 2026-07-16 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_4TlbzLB3IgE.md`](transcripts/transcript_4TlbzLB3IgE.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
