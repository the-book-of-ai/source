---
video_id: "H_jD5xa1nRg"
title: "Inside a Neuron: The Building Blocks of a Neural Network & AI"
channel: "IBM Technology"
speaker: "Legare Kerrison"
published: 2026-02-09
url: "https://www.youtube.com/watch?v=H_jD5xa1nRg"
duration: "PT5M53S"
topics:
  - neural networks
  - artificial neurons
  - weights and biases
  - activation functions
  - model training
  - experiment tracking
---

# Inside a Neuron: The Building Blocks of a Neural Network & AI

## One-sentence summary

Legare Kerrison explains how a single artificial neuron turns a vector of
numerical features into a weighted sum, applies a bias and activation function,
and produces a signal that lets stacked neurons learn patterns during training.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:52]** Every neural network is a collection of neurons, each
  making small mathematical decisions. A neuron takes a vector as input and
  outputs a signal; a vector is an ordered list of numerical features, such as
  normalized housing features used in the speaker's example.
- **[00:52–01:44]** During training, the network learns weights that represent
  feature importance. In the housing example, square footage might be
  multiplied by 0.9 while bathrooms are multiplied by 0.2, and these weighted
  values are summed.
- **[01:44–02:40]** Every neuron in a layer sees the same input vector but has
  its own weights, so neurons can specialize. If a neuron consistently helps
  reduce loss by attending to a pattern, it learns to detect that pattern more
  strongly over time.
- **[02:40–03:35]** A raw weighted sum can be any number, so the speaker uses
  sigmoid to compress it between 0 and 1. He notes that most neural networks
  use ReLU instead for efficiency, and describes the bias term as shifting the
  activation threshold so the neuron can fire even when inputs are small.
- **[03:35–04:33]** Activation functions make a neural network nonlinear;
  without them, stacking neurons would produce another linear model. The
  neuron's output is its activation level, indicating how strongly the pattern
  it represents is present in the input.
- **[04:33–05:24]** A single neuron can capture only one relationship, while
  stacking many neurons lets the network learn combinations. Neurons connect
  to every neuron in the next layer with tweakable weights and biases, and
  training is described as finding the ideal configuration of those dials.
  The speaker says tools such as MLflow can log and compare runs and visualize
  parameter changes during training.
- **[05:24]** During training, the network adjusts weights and biases to reduce
  prediction error, which the speaker identifies as backpropagation and defers
  to another time.

## Concepts

- Artificial neuron
- Input vectors and feature normalization
- Weights and bias
- Weighted sum
- Sigmoid and ReLU activation functions
- Nonlinearity
- Neuron specialization
- Backpropagation
- MLflow experiment tracking

## Relevance to the book

This source supports Chapters 01 and 02 by grounding the book's model
foundations in the mechanics of a single neuron: feature vectors, learned
weights, bias, activation, and training as parameter adjustment. Its brief
mention of MLflow also connects to experiment tracking and evaluation
discussions in Chapter 05.

## Transcript

The full transcript is
[`transcripts/transcript_H_jD5xa1nRg.md`](transcripts/transcript_H_jD5xa1nRg.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
