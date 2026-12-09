---
video_id: "sUamCGBjWkM"
title: "Kimi K3 Fable 5 & GPT 5.6 Sol Killer, Inkling, Xiaomi Robotics U0, MobileWan, Needle & More AI News"
channel: "Kai"
speaker: null
published: 2026-07-20
url: "https://www.youtube.com/watch?v=sUamCGBjWkM"
duration: "PT16M5S"
topics:
  - open-weight models
  - ai news
  - robotics
  - on-device models
  - function calling
---

# Kimi K3 Fable 5 & GPT 5.6 Sol Killer, Inkling, Xiaomi Robotics U0, MobileWan, Needle & More AI News

## One-sentence summary

Kai's weekly roundup covers Moonshot's 2.8-trillion-parameter Kimi K3 and Thinking Machines' fine-tuning-oriented Inkling alongside robotics and small specialist models, repeatedly noting which benchmark claims are the makers' own and flagging that K3's positioning awaits independent evaluation once its weights ship.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:39]** The week's headlines: Kimi K3 as the first open model in the 3-trillion-parameter class, Inkling fine-tuning itself, Sunday AI's ACT-2 at 99.1% zero-shot laundry folding, Xiaomi Robotics U0, Qualcomm's on-phone MobileWan, Ovis OCR-2 topping OmniDocBench at 96.58, and Cactus Compute's 26M-parameter Needle at 6,000 tok/s.
- **[01:39–02:53]** K3 is a 2.8T-parameter Moonshot model using Kimi Delta Attention, attention residuals, scaled MoE sparsity activating 16 of 896 experts, and stable latent MoE, claimed to give about 2.5x better scaling efficiency than Kimi K2.
- **[02:53–03:41]** In Moonshot's own evaluations K3 trails only Claude Fable 5 and GPT 5.6 Sol overall and was competitive with Fable 5 on four 24-hour GPU kernel-optimization tasks; an early K3 reportedly did most of the team's own kernel work, it has native vision and a 1M-token context, and open weights were due by 27 July 2026 — with the speaker cautioning these are internal comparisons.
- **[04:10–05:45]** Thinking Machines Lab's Inkling is a 975B-total / 41B-active MoE trained from scratch on 45 trillion multimodal tokens with 1M context, positioned explicitly not as the strongest model but as an open-weight base for fine-tuning under Apache 2.0; it demoed fine-tuning itself in OpenCode via the Tinker API to become a lipogram model that never uses the letter E, and a 12B-active Inkling Small preview shares the recipe.
- **[06:33–08:08]** Sunday AI's ACT-2 reportedly reached 99.1% zero-shot success folding laundry in unseen homes, with the claimed finding that beyond a pre-training scale threshold a single fine-tuning example teaches a behavior that transfers to new homes, letting Sunday patch failures with one example before beta-home deployment this year.
- **[08:08–09:45]** Xiaomi Robotics U0 is a 38B autoregressive world model unifying text-to-image, image editing, multi-view scene generation, embodied transfer, and video generation to synthesize robot training data, with its Flash inference system cutting 1024x1024 generation from 450 seconds to 5.44 seconds, about an 83x speedup; weights and code are released openly.
- **[09:45–11:21]** Qualcomm's MobileWan puts a 5B video diffusion model entirely on a phone, generating 5-second 480x832 video at 16 fps in 20 seconds with a VBench score of 83.79 and an 80% user preference over the prior on-device best, via chunk-wise autoregressive conversion, causal linear attention, head pruning, and step distillation; weights and recipes are released.
- **[11:56–13:07]** Ovis OCR-2, a 0.8B end-to-end document parser outputting markdown in one pass, scored 96.58 on OmniDocBench v1.6 — the first end-to-end model to top a leaderboard previously dominated by multi-step pipelines — and is released under Apache 2.0.
- **[13:30–15:32]** Cactus Compute's Needle is a 26M-parameter attention-and-gating-only function-calling specialist with no FFN layers, pre-trained on 200B tokens and post-trained on 2B synthetic tokens, reportedly beating models up to 350M on single-shot function calling at 6,000 tok/s prefill and 1,200 tok/s decode on consumer devices under an MIT license.

## Concepts

- Mixture-of-experts sparsity and scaling efficiency
- Models used to optimize their own training kernels
- Open-weight bases designed for fine-tuning
- Self-fine-tuning agents and synthetic training data
- World models generating robotics training data
- On-device video diffusion via compression
- End-to-end versus pipeline document parsing
- Specialist function-calling models without FFN layers

## Relevance to the book

Supports Chapter 02's model-family survey with K3 and Inkling's scale, licensing, and fine-tuning positioning, Chapter 04 with Needle's case that tool routing is a retrieval task a tiny specialist can own, and Chapter 03 with MobileWan's on-device compression techniques. Most numbers are vendor-reported as of 2026-07-20 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_sUamCGBjWkM.md`](transcripts/transcript_sUamCGBjWkM.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
