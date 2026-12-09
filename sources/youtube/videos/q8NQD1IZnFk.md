---
video_id: "q8NQD1IZnFk"
title: "Krea 2 image model, Sakana Fugu beats Fable 5, Seedance 2.5, Seed 2.1 & More AI News"
channel: "Kai"
speaker: null
published: 2026-06-24
url: "https://www.youtube.com/watch?v=q8NQD1IZnFk"
duration: "PT22M56S"
topics:
  - ai news
  - video generation
  - open-weight models
  - image generation
  - agents
---

# Krea 2 image model, Sakana Fugu beats Fable 5, Seedance 2.5, Seed 2.1 & More AI News

## One-sentence summary

This weekly roundup covers ByteDance's Seedance 2.5 and Seed 2.1, Sakana's learned multi-model orchestrator Fugu, Ant Group's trillion-parameter Ring/Ling 2.6, several open image, speech, and video-control releases, NVIDIA's BioNeMo agent toolkit, and Krea's first open-weight image model, with Kai repeatedly flagging which claims are vendor-reported and not yet independently benchmarked.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:50–04:13]** ByteDance's Seedance 2.5, previewed at Volcano Engine Force on June 23rd, claims a full 30-second video in one pass (versus today's 5–15 seconds), up to 50 reference inputs (up from 12 in 2.0), and localized redraw editing, with Seedance 2.0 simultaneously gaining native 4K; it is in enterprise beta with public access targeted for early July 2026, and all claims are ByteDance's own.
- **[04:13–05:52]** Sakana AI's Fugu wraps frontier models behind one OpenAI-compatible API and learns—via the team's ICLR 2026 Trinity and Conductor papers—which model combinations to assemble per task, instead of relying on hand-written routing; it is a paid service with provider opt-outs for privacy or compliance.
- **[05:52–08:27]** Ant Group's Inclusion AI released Ring 2.6 and Ling 2.6, trillion-parameter MoE models (63B active, 262k context) under MIT/public availability; self-reported scores include Ring 2.6 X-High at 66.18 on ARC, 95.83 on AIME 2026, 88.27 on GPQA Diamond, and 87.60 on PinchBench in High mode, with Ling 2.6 scoring 34 on Artificial Analysis at $0.30 per million input tokens.
- **[08:27–10:27]** ByteDance's Seed 2.1 family is positioned for real-world productivity over benchmark optimization: the Pro variant reportedly tops GDPval and ranks in the top tier on the recently released Agent's Last Exam, which Kai notes is a better generalization signal because the model could not have been heavily fine-tuned on it.
- **[10:27–13:27]** Two small-model releases: Boogoo Image 0.1, an Apache-2.0 unified generation/editing family trained on roughly 10x less data than GPT Image 2 (with the caveat that its arena is the team's own), and Inflect Nano, a complete English TTS model of just 4.63M parameters including vocoder producing 24 kHz audio, released under Apache 2.0.
- **[13:27–15:53]** Adobe Research's LooseControl Video directs object motion in generated video from hand-drawn oriented 3D boxes instead of dense depth or flow, reporting 1.2–3x lower trajectory error and 1.5–2x better occlusion accuracy than layout-conditioned baselines on a fine-tuned Wan 2.2 backbone (ECCV 2026, code on GitHub).
- **[15:53–17:30]** UniTemp, a single 1.3B autoregressive video model, generates forward, backward, and in-between from the same network, reportedly matching a strong forward-only baseline (self-forcing) while enabling seamless loops, in-shot transitions, and 120-second stable generation (ECCV 2026, weights on Hugging Face).
- **[17:30–19:55]** NVIDIA's open-source BioNeMo Agent Toolkit packages documented, callable "skills" for biomolecular tasks (structure prediction, docking, sequence design, and more); in NVIDIA's test with Codex CLI on GPT-5.5 Fast, task completion rose from 57.1% to 100% and token efficiency doubled.
- **[19:55–22:00]** Krea 2 is Krea AI's first open-weight image model, a 12B diffusion transformer built from scratch around aesthetic diversity and mood-board/style-reference control; a ContraLabs style-transfer benchmark put it within 0.14 points of GPT Image 2, and it ships as Krea 2 Raw (for fine-tuning/LoRA) and Krea 2 Turbo (~2-second generation) under a custom community license requiring an enterprise license above 50 seats.

## Concepts

- Single-pass long-form video generation with many reference inputs
- Learned multi-model orchestration behind one API
- Trillion-parameter MoE with selectable reasoning effort
- Productivity benchmarks (GDPval, Agent's Last Exam) vs static benchmarks
- Data-efficient open image models and bilingual text rendering
- Sparse 3D-box control for video motion
- Bidirectional/interpolating video generation
- Packaged domain skills for scientific agents

## Relevance to the book

A dated news snapshot useful mainly for Chapter 02's model landscape (Ring/Ling 2.6, Seed 2.1, Krea 2, Boogoo) and Chapter 04's orchestration and domain-skill patterns (Fugu, BioNeMo), plus Chapter 06 candidates among the open tools. Nearly every figure is a vendor or team claim from June 2026 and must be re-verified before any citation.

## Transcript

The full transcript is
[`transcripts/transcript_q8NQD1IZnFk.md`](transcripts/transcript_q8NQD1IZnFk.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
