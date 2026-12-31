---
video_id: "P26xOoUuef4"
title: "Tülu 3 from AI2: Full open-source fine-tuning recipe for LLMs"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2025-02-23
url: "https://www.youtube.com/watch?v=P26xOoUuef4"
duration: "PT13M48S"
topics:
  - Tülu 3
  - post-training
  - supervised fine-tuning
  - DPO
  - reinforcement learning with verifiable rewards
  - synthetic data
---

# Tülu 3 from AI2: Full open-source fine-tuning recipe for LLMs

## One-sentence summary

Julia Turc walks through AI2's fully open Tülu 3 post-training recipe:
instruction fine-tuning, preference fine-tuning with DPO, and reinforcement
learning with verifiable rewards, plus its synthetic data generation.

## Key claims

These are the speaker's claims, taken from the timed transcript. Evaluation
results are as she reports them.
- **[00:02–02:29]** Tülu 3 from the Allen Institute for AI is fully open
  source, releasing datasets and code for training, evaluation, and
  infrastructure. She describes failing to reproduce a reported 2% gain from
  fine-tuning and says Tülu 3 offers transparency about methodology and
  hyperparameters. It starts from Llama 3.1, but the recipe is base-model
  agnostic.
- **[02:29–05:41]** Instruction fine-tuning uses public and synthetic
  instruction-response data, flattened with a chat template, and trains with
  next-token prediction. She notes models are sensitive to chat-template
  details, such as replacing a final newline with an end-of-sentence token.
- **[05:41–09:00]** Preference fine-tuning uses instructions with two
  responses and a preference, trained with DPO to raise the probability of
  the chosen response and lower that of the rejected one. Off-policy
  responses come from external models, while on-policy responses are sampled
  from the model and judged by an external LLM; Tülu 3 used a mixture.
- **[09:00–10:35]** Reasoning fine-tuning applies reinforcement learning to
  verifiable tasks such as math, code, and logic, rewarding correct answers
  with one and wrong ones with zero, using PPO. She notes PPO is expensive
  partly because it trains additional reward and value models.
- **[10:35–12:12]** Public datasets cannot supply the roughly one million
  fine-tuning examples she says are needed, so synthetic data is required.
  Prompting a model directly leads to repetitive prompts, so Tülu 3 uses
  personas to generate diverse instructions and GPT-4o to answer them, and
  decontaminates training data against evaluation sets.
- **[12:12–13:48]** She says each post-training stage improves average
  benchmark performance, and Tülu 3 is competitive with older versions of
  Llama 3.1 Instruct and DeepSeek V3, though still behind proprietary
  models.

## Concepts

- Open post-training recipes
- Instruction fine-tuning and chat templates
- Direct preference optimization
- Off-policy versus on-policy preference data
- Reinforcement learning with verifiable rewards
- Persona-based synthetic data
- Decontamination

## Relevance to the book

This source documents a transparent fine-tuning pipeline, relevant to
adapting models in Chapter 03 and to post-training methods in Chapter 02.

## Transcript

The full transcript is
[`transcripts/transcript_P26xOoUuef4.md`](transcripts/transcript_P26xOoUuef4.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
