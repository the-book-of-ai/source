---
video_id: "gacMZf5rqYA"
title: "Model Distillation: How to Steal a Billion-Dollar AI"
channel: "Kai"
speaker: null
published: 2026-07-26
url: "https://www.youtube.com/watch?v=gacMZf5rqYA"
duration: "PT10M2S"
topics:
  - distillation
  - open-weight models
  - training data
  - model economics
---

# Model Distillation: How to Steal a Billion-Dollar AI

## One-sentence summary

Kai argues that black-box distillation through a public API lets a small student model copy much of a frontier teacher's behavior at a tiny fraction of its training cost, which undermines the teacher's moat, while stressing that the student inherits the teacher's ceiling, stays brittle outside the copied patterns, and may breach the teacher provider's terms.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:11]** A student model can be trained on a teacher's API outputs without ever seeing its weights; the idea traces to a 2015 paper by Hinton, Vinyals, and Dean, whose "dark knowledge" is the teacher's full probability distribution, illustrated as 90% cat, 9% dog, 1% car.
- **[01:11–02:48]** Reading those internal probabilities (white-box distillation) requires owning the model; everyone else gets only API text (black-box distillation), a weaker signal that the speaker says still transfers the teacher's habits across 100,000 examples.
- **[02:48–03:53]** DeepSeek said R1's base model cost about $5.6 million in GPU rental, while SemiAnalysis put its all-in hardware spend north of $500 million; Nvidia then lost close to $600 billion in market value in one session, and OpenAI and Microsoft accused DeepSeek of training partly on ChatGPT outputs, which OpenAI's terms prohibit.
- **[03:53–05:22]** DeepSeek distilled R1 into smaller open Qwen models; per DeepSeek's paper, the 32B student scored 72.6 on AIME 2024 and 94.3 on MATH 500 against OpenAI o1-mini's 63.6 and 90.0, and the 7B version still cleared 55% on AIME 2024.
- **[05:22–06:39]** The speaker cites the 14B distilled variant at about 8.5 GB of VRAM and the 32B at Q4 at roughly 17.5 GB, then Berkeley's Sky-T1 matching o1-preview for under $450 and Stanford/Washington's S1 matching reasoning benchmarks for under $50 using about 1,000 Gemini-answered questions and a "Wait" prompt trick, reproducible for about $20 of compute.
- **[06:39–07:56]** Against billion-dollar teacher runs, the gap remains: the full R1 scores 79.8 on AIME 2024 versus the 32B student's 72.6, a cited analysis found the distilled model 14.7% lower on medical tasks, and distilled models dropped 6 to 14 percentage points when problem phrasing was altered slightly.
- **[07:56–08:56]** The student cannot exceed the teacher, whose cross-domain generalization came from full reinforcement learning; meanwhile OpenAI, Anthropic, and Google terms prohibit training competitors on their outputs, and Anthropic reported three Chinese labs running more than 16 million harvesting conversations through roughly 24,000 fake accounts against Claude.
- **[08:56–09:36]** Labs are responding with behavioral fingerprints, classifiers for reasoning-harvesting prompts, and identity checks, but the speaker concludes that every API query is a lesson and the product and the liability are the same door.

## Concepts

- Teacher/student distillation
- Soft labels and dark knowledge
- White-box vs black-box distillation
- Chain-of-thought harvesting
- Teacher ceiling and cross-domain generalization
- Terms-of-service limits on training from outputs

## Relevance to the book

Supports the model-training and open-weight economics discussion in Chapter 02 (Models) and the practical case for running small distilled models locally in Chapter 03 (Running a Model). Most figures are the speaker's retelling of lab papers, vendor pages, and reported accusations as of 2026-07-26 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_gacMZf5rqYA.md`](transcripts/transcript_gacMZf5rqYA.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
