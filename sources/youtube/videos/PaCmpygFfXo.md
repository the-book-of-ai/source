---
video_id: "PaCmpygFfXo"
title: "The spelled-out intro to language modeling: building makemore"
channel: "Andrej Karpathy"
speaker: null
published: 2022-09-07
url: "https://www.youtube.com/watch?v=PaCmpygFfXo"
duration: "PT1H57M45S"
topics:
  - character-level language models
  - bigram models
  - negative log likelihood
  - gradient descent
---

# The spelled-out intro to language modeling: building makemore

## One-sentence summary

Karpathy builds makemore, a character-level language model trained on about
32,000 names, first as a bigram model based on counts and then as a
single-layer neural network trained by gradient descent, and shows that the
two approaches arrive at the same model.

## Key claims

These are the speaker's claims, taken from the timed automatic-caption
transcript. Loss values are as stated in the video. They have not been checked
by rerunning the code.

- **[00:02–02:03]** makemore learns from a dataset of about 32,000 names and
  generates new name-like strings. It is a character-level language model that
  predicts the next character in a sequence. He says the series will go from
  bigram models through multilayer perceptrons and recurrent networks to a
  transformer similar to GPT-2.
- **[22:30–24:18]** He counts every pair of consecutive characters, including
  a start and end token placed at index zero, in a 27 by 27 table.
- **[26:59–28:35]** He samples names by drawing from each row's normalized
  counts with torch.multinomial, using a seeded generator so results are
  reproducible.
- **[45:14–48:00]** Normalizing without keepdim=True silently normalizes
  columns instead of rows, because broadcasting aligns dimensions from the
  right. He uses this as a warning about broadcasting bugs.
- **[55:09–59:59]** He derives the negative log likelihood as a loss and
  averages it over the data. The count-based bigram model scores about 2.45 on
  the full training set.
- **[1:00:24–1:02:36]** A bigram that never appears in the data, such as JQ,
  gets probability zero and an infinite loss. Adding fake counts, called model
  smoothing, fixes this, and adding more counts makes the model more uniform.
- **[1:08:58–1:11:10]** He recommends torch.tensor over torch.Tensor because
  of how each infers the data type, and encodes character indices as one-hot
  vectors before feeding them to the network.
- **[1:23:08–1:24:50]** The single linear layer outputs logits, which are
  exponentiated and normalized with softmax into probabilities. All of these
  operations are differentiable.
- **[1:31:32–1:33:44]** Randomly guessing weights is not optimization. He
  instead minimizes the loss with gradient descent, as in micrograd.
- **[1:36:31–1:42:25]** The vectorized loss starts at about 3.76 for a random
  weight matrix and falls step by step as the weights are updated against the
  gradient.
- **[1:46:32–1:48:55]** Later, more complex networks will still output logits
  and be trained the same way. Multiplying a one-hot vector by the weight
  matrix picks out one row, so the neural bigram works like a lookup table.
- **[1:50:15–1:55:50]** Penalizing the squared weights pushes them toward
  zero, which makes predictions more uniform and acts like smoothing. The
  trained neural network reaches the same loss and samples as the count-based
  model.
- **[1:55:50–1:57:23]** The gradient-based approach is more flexible, because
  the network can take more context and grow more complex while the loss and
  optimization stay the same.

## Concepts

- Character-level language models
- Bigram count tables
- Sampling with torch.multinomial
- Broadcasting and keepdim
- Negative log likelihood loss
- Model smoothing
- One-hot encoding and softmax
- Gradient descent
- L2 regularization

## Relevance to the book

The lecture explains the next-character prediction objective and loss used to
train language models, which is background for Chapter 02. It is a teaching
source rather than guidance on current agent tooling.

## Transcript

The full transcript is
[`transcripts/transcript_PaCmpygFfXo.md`](transcripts/transcript_PaCmpygFfXo.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes are in
[`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
