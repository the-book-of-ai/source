---
video_id: "DX4kW1vdTXc"
title: "Real-time Voice cloning, Kimi K2.7 CODE, GLM 5.2 and 3D reconstruction | AI News"
channel: "Kai"
speaker: null
published: 2026-06-16
url: "https://www.youtube.com/watch?v=DX4kW1vdTXc"
duration: "PT19M2S"
topics:
  - ai news
  - open-weight models
  - coding agents
  - computer use
  - robotics
---

# Real-time Voice cloning, Kimi K2.7 CODE, GLM 5.2 and 3D reconstruction | AI News

## One-sentence summary

This weekly roundup covers open voice cloning, three large open-weight model releases, motion generation, a small computer-use agent, and robotics tools from Nvidia and university researchers. Kai reports vendor and independent benchmark figures where available and flags releases, such as GLM 5.2, that shipped with claims but no benchmark numbers.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:37–02:53]** Zyphra's Zonos 2 is presented as the first open-source text-to-speech model using a mixture-of-experts architecture, with 8B total and 900M active parameters, strong speaker-similarity and prosody results, and an Apache 2.0 release.
- **[02:53–04:38]** MiniMax M3 is described as the first open-weight model combining frontier-level coding and agentic performance, a 1M-token context via MiniMax Sparse Attention, and native multimodal support for images, video, and desktop computer use.
- **[04:38–06:43]** Moonshot's Kimi K2.7 Code uses about 30% fewer thinking tokens than K2.6 and improves on Kimi Code Bench V2 by 21.8%, Program Bench from 48.3 to 53.6, and MLS-Bench Lite from 26.7 to 35.1; at 62.0 on Kimi Code Bench V2 it remains behind GPT 5.5 (69.0) and Claude Opus 4.8 (67.4), and scores 76.0 on MCP Atlas against 79.4 and 81.3.
- **[06:43–08:50]** Z.ai's GLM 5.2 raises usable context from 200k to 1M tokens on the same 744B MoE architecture and adds two thinking-effort levels, but launched with no benchmark numbers at all; Kai notes the predecessor GLM 5.1's claimed 58.4 on SWE-bench Pro and that MIT-licensed weights were only promised for the following week.
- **[08:50–10:26]** Nvidia's Motion Bricks generates motion across more than 350,000 skills from one neural backbone at 15,000 frames per second with 2 ms latency, composing reusable smart primitives zero-shot without fine-tuning or hand-authored transitions.
- **[10:26–13:08]** Microsoft's Fara is a 7B computer-use model scoring 73.5% on WebVoyager versus 65.1% for GPT-4o as a computer-use agent, 26.2% on DeepShop, and 38.4% on the new WebTailBench; it averages about 16 steps per task versus 41 for UI-TARS 1.5 at an estimated 2.5 cents per task versus roughly 30 cents, with MIT-licensed weights released.
- **[13:08–14:47]** Nvidia's Soma provides one canonical body topology and rig acting as a universal pivot between incompatible body models such as SMPL, SMPL-X, and MHR, end-to-end differentiable and GPU-accelerated through Nvidia Warp under Apache 2.0.
- **[14:47–16:25]** Nvidia's Universal Manipulation Exoskeleton adds real-time haptic torque feedback to robot teleoperation so operators feel contact forces; demonstrations include unsheathing a sword blindfolded, but the code was listed as coming soon.
- **[16:25–18:03]** SurfLo encodes a variable number of unposed images into a fixed 128-token global latent and decodes a 3D surface at arbitrary resolution via flow matching; the researchers claim parity or better against feed-forward baselines at an order of magnitude faster than optimization methods, though Kai notes the abstract publishes no specific numbers table.

## Concepts

- Mixture-of-experts text-to-speech
- Sparse attention for million-token context
- Thinking-token efficiency in coding agents
- Small specialized computer-use models
- Modular motion primitives
- Haptic feedback in teleoperation training data
- Fixed-size global latents for 3D reconstruction

## Relevance to the book

Supports Chapter 02's model-family coverage (MiniMax M3, Kimi K2.7 Code, GLM 5.2) and Chapter 04's agent discussion through Fara's computer-use benchmarks and Kimi's MCP Atlas results. The robotics, motion, and 3D items fit Chapter 06. Vendor benchmark claims and the benchmark-free GLM 5.2 launch should be rechecked before citing in the book.

## Transcript

The full transcript is
[`transcripts/transcript_DX4kW1vdTXc.md`](transcripts/transcript_DX4kW1vdTXc.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
