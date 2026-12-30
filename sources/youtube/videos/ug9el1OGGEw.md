---
video_id: "ug9el1OGGEw"
title: "This question inspired LoRA fine-tuning"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2026-10-25
url: "https://www.youtube.com/watch?v=ug9el1OGGEw"
duration: "PT21M6S"
topics:
  - fine-tuning
  - LoRA
  - parameter-efficient fine-tuning
  - intrinsic dimension
  - query routing
---

# This question inspired LoRA fine-tuning

## One-sentence summary

Julia Turc explains why LoRA can fine-tune large models with a very small
rank by linking it to the intrinsic dimension of tasks, and shows in her own
demo that rank 1 matched rank 16 for a query-routing classifier.

## Key claims

These are the speaker's claims, taken from the timed transcript. Fireworks
sponsors the video. Her demo results are her own measurements on one dataset
and, as she notes, validation accuracy. Automatic-caption spellings of model
names are unreliable.
- **[00:02–01:07]** She asks whether recognizing handwritten digits or
  teaching a simulated humanoid to walk is harder, and says a 2018 measure
  of task difficulty explains why LoRA can adapt a very large model by
  training a small fraction of its weights.
- **[01:07–03:28]** Fine-tuning still matters when prompting is unreliable.
  She cites a study in which reordering a scoring guide changed a small
  model's answers for 35% of queries, or 46% in descending order.
  Fine-tuning learns from examples and pays the training cost once, unlike
  in-context examples that are paid for on every query; she says Cursor
  trained its router on more than 600,000 live requests.
- **[03:28–05:03]** Full fine-tuning moves the weights by an adaptation
  vector and must store gradients, plus optimizer state, for every weight.
  She says full fine-tuning of a 2.8 trillion parameter model takes at least
  30 terabytes of GPU memory, which motivated parameter-efficient methods.
- **[05:03–06:52]** LoRA applies to each weight matrix separately and
  constrains its adaptation to the product of two thin matrices with inner
  dimension R. For R = 10 she says this cuts one 242 million value matrix to
  about 400,000 trainable values, under 0.2%.
- **[06:52–10:00]** Geometrically, LoRA restricts updates to a set of
  learned directions, with R as an upper bound on the rank of the
  adaptation. In a long, narrow valley almost any line eventually reaches
  the solution, so even random directions can work.
- **[10:00–13:27]** A 2018 paper measured a task's intrinsic dimension as
  the fewest random directions, with trained coefficients, needed to reach
  90% of full-training performance. She reports values such as 4 for an
  inverted pendulum, 750 for MNIST, and 700 for the humanoid, and cautions
  that the numbers depend on architecture and loss.
- **[13:27–15:16]** A 2020 paper found an intrinsic dimension of 322 for
  fine-tuning RoBERTa large, about a millionth of its 355 million
  parameters. LoRA makes the directions learnable and applies them per
  matrix, so even R = 1 gives more freedom than those random directions.
- **[15:16–18:49]** In her demo, fine-tuning Qwen3.8-27B as a query router,
  prompting baselines scored 26% and 48.5% depending on score order and
  59.5% with in-context examples, against a 50% majority-class baseline.
  LoRA reached about 76% validation accuracy with no meaningful difference
  between R = 1 and R = 16, at about two to three dollars per run.
- **[18:49–20:56]** Across 448 adaptation matrices from the R = 16 run, the
  stable rank mostly fell between one and seven with a median of three,
  which she reads as evidence that R = 16 is unnecessarily large.

## Concepts

- Full fine-tuning versus parameter-efficient fine-tuning
- Low-rank adaptation and rank R
- Intrinsic dimension
- Stable rank and singular value decomposition
- In-context learning versus fine-tuning
- Query routing

## Relevance to the book

This source supports the fine-tuning and distillation section of Chapter 02,
explaining when adapting a model beats prompting and why LoRA is cheap.

## Transcript

The full transcript is
[`transcripts/transcript_ug9el1OGGEw.md`](transcripts/transcript_ug9el1OGGEw.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
