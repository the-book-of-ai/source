---
video_id: "jrJKRYAdh7I"
title: "Knowledge Distillation: How LLMs train each other"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2025-04-30
url: "https://www.youtube.com/watch?v=jrJKRYAdh7I"
duration: "PT16M4S"
topics:
  - knowledge distillation
  - teacher-student training
  - soft labels
  - temperature
  - synthetic data
---

# Knowledge Distillation: How LLMs train each other

## One-sentence summary

Julia Turc traces knowledge distillation from 2006 model compression to LLM
training, and argues that DeepSeek R1's so-called distillation is better
described as behavioral cloning.

## Key claims

These are the speaker's claims, taken from the timed transcript. Her reading
of what each provider does is her interpretation of their publications.
- **[00:02–02:02]** LLMs increasingly learn from each other. Distillation
  helps scale data, by letting strong models generate more data, and
  parameters, by decoupling a large teacher at training from a smaller,
  faster student at deployment. She cites Gemma 2 and 3 distilled from
  Gemini and Llama 4 Scout and Maverick from Behemoth.
- **[02:02–05:15]** She says calling DeepSeek's compression distillation is
  a stretch. In 2006 Cornell researchers compressed ensembles of many
  classifiers, trained for PDAs, into one model trained on the ensemble's
  averaged outputs, called soft labels.
- **[06:04–09:27]** A later Google paper found distillation helps even with
  a single teacher and coined teacher-student terminology. Soft labels carry
  dark knowledge about what an input is not, and temperature, originally
  introduced to amplify that knowledge by dividing logits before softmax,
  smooths the distribution.
- **[09:27–11:02]** Distillation can happen during pre-training, as Llama 4
  seems to do, during post-training, where DeepSeek operates, or both, as
  with Gemma 3.
- **[11:02–12:26]** In proper distillation the student learns from the
  teacher's full probability distribution. DeepSeek R1 instead has the
  teacher generate data and trains the student with one-hot next-word
  prediction, so she calls it behavioral cloning.
- **[12:26–15:54]** Proper distillation requires access to the teacher's
  distributions and is expensive to store, so Gemma sampled 256 tokens from
  the teacher's distribution. Meta's co-distillation trains teacher and
  student together, mixing soft and hard labels because the teacher is still
  learning.

## Concepts

- Model compression and ensembles
- Soft labels and dark knowledge
- Teacher-student distillation
- Temperature
- Pre-training versus post-training distillation
- Behavioral cloning
- Co-distillation

## Relevance to the book

This source clarifies what distillation means across providers and how
smaller models inherit capability, relevant to the model landscape in
Chapter 02 and local models in Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_jrJKRYAdh7I.md`](transcripts/transcript_jrJKRYAdh7I.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
