---
video_id: "iCwvGys_iM4"
title: "8 Timeless tips for training LLMs | Become a better ML engineer"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2025-02-17
url: "https://www.youtube.com/watch?v=iCwvGys_iM4"
duration: "PT15M52S"
topics:
  - model training
  - evaluation
  - validation loss
  - experiment design
  - fine-tuning
---

# 8 Timeless tips for training LLMs | Become a better ML engineer

## One-sentence summary

Julia Turc shares practical tips for training and fine-tuning models: start
from sound evaluation, avoid notebook state bugs, read training and
validation loss correctly, change one thing at a time, check boundary
conditions, and be patient.

## Key claims

These are the speaker's recommendations, taken from the timed transcript.
- **[00:52–04:05]** Start from evaluation, because a bad evaluation set
  misleads. A spam classifier that always says not spam can reach 99%
  accuracy, and on the Stanford NLI dataset a model seeing only the
  hypothesis scored 67% by exploiting negation words. She recommends
  community benchmarks with established metrics and code.
- **[04:05–07:18]** Never start from scratch; begin from reputable code.
  Notebooks manage state in ways that can taint experiments, as when
  rerunning only the training cell continues from a previous checkpoint, so
  she recommends moving to a Python script that starts fresh each run.
- **[07:18–09:44]** Training loss is computed on different batches, so it
  jitters and should be judged in aggregate, with smoothing. It should not
  go to zero, because that means memorization and possible catastrophic
  forgetting.
- **[09:44–12:11]** A validation set of 5 to 10% of the data, never trained
  on, tracks progress on the same data each time and reveals overfitting
  when validation loss flattens or rises. Stop when validation loss stops
  improving.
- **[12:11–13:49]** Change one thing at a time so experiments can be
  compared; she shows a learning rate of 1e-4 training properly while 5e-4
  overfits. Experiments can still run in parallel.
- **[13:49–15:52]** To tell a bug from bad hyperparameters, check boundary
  conditions; setting dropout to one drove gradients to zero, confirming
  dropout was applied. Be patient, since training rarely works on the first
  run, and be skeptical of tutorials that do not show improvement over the
  base model.

## Concepts

- Evaluation sets and benchmark artifacts
- Notebook state and reproducibility
- Training loss variance
- Overfitting and validation loss
- Controlled experiments
- Boundary-condition checks

## Relevance to the book

This source offers practical guidance for evaluating and fine-tuning models
reliably, relevant to running and adapting models in Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_iCwvGys_iM4.md`](transcripts/transcript_iCwvGys_iM4.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
