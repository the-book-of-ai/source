---
video_id: "pJcCPsa5IbY"
title: "Gemini 3.6 Flash, 3.5 Flash-Lite, & 3.5 Flash Cyber, Fugu Cyber, Qwen Audio, Audex & More AI News"
channel: "Kai"
speaker: null
published: 2026-07-23
url: "https://www.youtube.com/watch?v=pJcCPsa5IbY"
duration: "PT22M57S"
topics:
  - ai news
  - model releases
  - benchmarks
  - audio models
  - robotics
---

# Gemini 3.6 Flash, 3.5 Flash-Lite, & 3.5 Flash Cyber, Fugu Cyber, Qwen Audio, Audex & More AI News

## One-sentence summary

Kai's weekly roundup covers Google's Gemini 3.6 Flash family, Poolside's Laguna S2.1, Microsoft's MageFlow, Qwen Image 3.0, Sakana's Fugu Cyber, three audio models, a consumer humanoid robot, and Harness VLA, repeatedly flagging which claims are independently measurable and which shipped with no benchmarks or technical report.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:40–02:53]** Gemini 3.6 Flash uses 17% fewer output tokens than 3.5 Flash per Artificial Analysis (up to 65% fewer on DeepSWE per Datacurve), with DeepSWE rising 37% to 49%, MLE-Bench 49.7% to 63.9%, and OSWorld Verified 78.4% to 83.0%, at $1.50 in / $7.50 out per million tokens.
- **[02:53–04:30]** Gemini 3.5 Flash-Lite runs at 350 output tok/s at $0.30 / $2.50 per million and beats the older 3 Flash on SWE-Bench Pro (54.2% vs 49.6%), OSWorld Verified (74.0% vs 65.1%), and Terminal-Bench 2.1 (54% vs 31%); Gemini 3.5 Flash Cyber is limited to governments and trusted partners.
- **[04:30–07:45]** Poolside's Laguna S2.1 is a 118B-total / 8B-active MoE scoring 70.2% on Terminal-Bench 2.1 with thinking on (60.4% off), released with full trial trajectories, and in case studies built an HTML/CSS rendering engine, optimized its own harness (5.2% faster, 70% lower memory allocation), and independently rediscovered a proof of Erdős problem 397 using only Perl.
- **[07:45–10:12]** Microsoft's MageFlow is a 4B image generation and editing stack generating a 1024x1024 image in 0.59s and editing in 1.02s on an A100, beating larger models on the cited benchmarks, with 18–20 GB peak memory and Apache 2.0 weights and code.
- **[10:12–12:12]** Qwen Image 3.0 claims 4,500-token prompts, 10-pixel readable text, and 12 languages, but shipped with no benchmarks, parameter count, model card, or technical report — unlike Qwen Image 1.0 and 2.0 — so the speaker says its gallery examples cannot yet be independently verified.
- **[12:12–13:48]** Sakana AI's Fugu Cyber scores 86.9% on CyberGym and 72.1% on CTI, described as comparable to leading frontier cyber models, but Sakana itself warns a frontier model alone does not solve enterprise security without internal talent and deep code integration; access is by manual application.
- **[13:48–17:29]** In audio, Qwen Audio 3.0 TTS topped the Artificial Analysis text-to-speech leaderboard with a 12.5 Hz tokenizer, 16 languages, and 86 inline control tags; NVIDIA's Audex 30B is a 30B / 3B-active unified audio model under a non-commercial license; ByteDance's Seed Audio 1.0 generates a full audio scene (dialogue, music, effects) in one pass but launched without a paper or benchmarks.
- **[17:29–20:12]** The UWorld U1 humanoid is claimed as the first mass-produced consumer humanoid, from about $17,655 to about $145,000 with 2–4 hours of battery, but live demos showed response times of tens of seconds and slow movement, and many of the 13,000+ launch-day orders came from government and demonstration buyers.
- **[20:12–22:04]** Harness VLA wraps a frozen VLA model in a memory-guided agentic harness with no fine-tuning, reaching 82.4% on LIBERO-Pro versus 50.0% for the base model and 43.8% for the strongest prior baseline, with code and an arXiv paper released.

## Concepts

- Token efficiency as a cost benchmark
- Mixture of experts: total vs active parameters
- Thinking mode on/off deltas
- Releases without benchmarks or technical reports
- Dual-use models and gated access
- Agentic harnesses over frozen models

## Relevance to the book

A dated snapshot useful for Chapter 02's model-family and open-weight tracking and Chapter 07's resources; the speaker's own flags about unverifiable launches (Qwen Image 3.0, Seed Audio 1.0) are a useful caution for citing any of these figures in Chapters 02 or 06.

## Transcript

The full transcript is
[`transcripts/transcript_pJcCPsa5IbY.md`](transcripts/transcript_pJcCPsa5IbY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
