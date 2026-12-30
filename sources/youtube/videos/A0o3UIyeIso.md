---
video_id: "A0o3UIyeIso"
title: "How does DeepSeek actually work? | Full technical review"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2025-01-30
url: "https://www.youtube.com/watch?v=A0o3UIyeIso"
duration: "PT15M29S"
topics:
  - DeepSeek R1
  - reinforcement learning
  - reasoning models
  - GRPO
  - distillation
---

# How does DeepSeek actually work? | Full technical review

## One-sentence summary

Julia Turc reviews DeepSeek R1's technical report, focusing on scaling with
compute through reinforcement learning and chain-of-thought, efficient RL
without a value model, and distillation into smaller models.

## Key claims

These are the speaker's claims, taken from the timed transcript. Cost and
benchmark comparisons are reported claims.
- **[00:01–01:39]** She says DeepSeek R1 reached parity with OpenAI's o1 at
  a fraction of the cost, was open-sourced with a technical report, and
  coincided with a one-day $1 trillion loss in the US stock market. She
  cites reported training costs of under $6 million for R1 versus $80 to
  $100 million for GPT-4.
- **[01:39–04:03]** With internet data largely consumed, progress needs new
  dimensions, and she says OpenAI began promoting scaling with compute with
  o1. R1 starts from DeepSeek V3 Base, and its core philosophy is to replace
  human annotators with AI-generated training data.
- **[04:03–08:06]** Reasoning-oriented reinforcement learning rewards
  verifiable outcomes, such as code passing unit tests. She says R1-Zero,
  trained with RL alone, reached performance on par with or better than o1
  on math benchmarks, which she calls a big moment for science. The final
  data generator also used cold-start supervised fine-tuning before RL.
- **[08:06–10:30]** The generator produced 600,000 reasoning examples, and
  V3 generated 200,000 non-reasoning examples, giving 800,000 for
  instruction fine-tuning. A second RL stage uses a reward model for human
  preferences and V3 as a judge for non-reasoning tasks.
- **[10:30–12:08]** R1 also uses chain-of-thought at inference. Training
  data and prompts include reasoning within think markers, and because RL
  rewards only correct final answers, she says the model is not rewarded for
  good-sounding but unhelpful explanations.
- **[12:08–15:23]** Instead of training a value function as large as the
  policy, DeepSeek samples several responses per instruction and uses their
  average reward as the baseline, saving parameters. R1 is a
  671-billion-parameter mixture of experts, and DeepSeek distilled it into
  dense Llama and other students from 1 billion to 70 billion parameters.
  She concludes DeepSeek made genuine innovations.

## Concepts

- Scaling with compute
- Reasoning-oriented reinforcement learning
- R1-Zero
- Cold-start fine-tuning
- Chain-of-thought
- Group-based baseline instead of a value function
- Mixture of experts
- Distillation

## Relevance to the book

This source explains how reinforcement learning and distillation were used
to build an open reasoning model, relevant to model training in Chapter 02
and open models in Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_A0o3UIyeIso.md`](transcripts/transcript_A0o3UIyeIso.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
