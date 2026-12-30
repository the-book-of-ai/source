---
video_id: "cQ8J0gvWbn8"
title: "Hierarchical Reasoning Model: Substance or Hype?"
channel: "Julia Turc"
speaker: "Julia Turc; Yacine Mahdid"
published: 2025-09-08
url: "https://www.youtube.com/watch?v=cQ8J0gvWbn8"
duration: "PT27M50S"
topics:
  - Hierarchical Reasoning Model
  - recurrence
  - reasoning
  - ARC-AGI
  - Transformer limitations
---

# Hierarchical Reasoning Model: Substance or Hype?

## One-sentence summary

Julia Turc and neuroscience researcher Yacine Mahdid walk through Sapient
Intelligence's Hierarchical Reasoning Model, a small recurrent model, and
question how much its ARC-AGI results show.

## Key claims

These are the speaker's and guest's claims, taken from the timed transcript.
Benchmark results and the cheating allegation are as they describe them.
- **[00:00–01:27]** Sapient Intelligence's Hierarchical Reasoning Model has
  27 million parameters, uses 1,000 training data points, and has no
  pre-training, yet appears on the ARC-AGI benchmark alongside OpenAI and
  Anthropic models, drawing both buzz and backlash. Turc invites Yacine to
  explain the architecture.
- **[01:27–04:05]** Turc argues Transformers have fixed computational depth
  and cannot execute reasoning paths longer than their layer count, which
  stops them being Turing-complete. Chain-of-thought uses output tokens as
  an external scratch pad at a cost in inference time, while HRM moves the
  loop into latent space.
- **[04:29–08:03]** Yacine describes an encoder-only model with standard
  components such as rotary positional encoding, gated linear units,
  RMSNorm, and Adam. Latent recurrence, dating back to the Universal
  Transformer, reuses the same parameters for more depth, and recurrent
  networks with recall help them run for more steps.
- **[08:03–12:22]** Inspired loosely by theta-gamma coupling in the rat
  hippocampus, HRM splits its 27 million parameters into two identical
  modules, a fast low-level L module and a slower high-level H module. The L
  module iterates for T cycles before feeding the H module. He says a
  participation-ratio analysis shows the modules specialize into lower- and
  higher-level processing after training.
- **[12:22–19:23]** Training uses a one-step gradient approximation instead
  of backpropagation through time. Outer segments repeat the process with
  deep supervision, updating parameters after each segment, and a Q head on
  the H module state enables adaptive computation time by deciding whether
  to continue.
- **[19:23–22:53]** Because the model is not pre-trained, data augmentation
  expands a few hundred examples with translations, rotations, flips, and
  color permutations, and a puzzle embedding tells the model which task it
  is solving. At test time, augmented outputs are reversed and the most
  common configurations are chosen.
- **[22:53–24:25]** On Sudoku, Turc says a standard Transformer plateaus
  around 60% accuracy while HRM reaches near-perfect accuracy, but she
  objects that the Sudoku dataset was published in the same paper as the
  model.
- **[24:25–27:31]** She says humans score 98% on ARC-AGI and HRM lands
  between o3-mini-high and Claude 3.7 despite being about 20 times smaller
  than its neighbors. ARC's creators briefly accused HRM of cheating because
  evaluation examples were augmented into training data and task embeddings
  were trained, which she says obeys the rules but not their spirit. In
  ARC's reproduction, a same-size Transformer trailed HRM by less than five
  percentage points, and she sees HRM as passing a unit test that justifies
  scaling it up.

## Concepts

- Fixed-depth Transformers and Turing completeness
- Chain-of-thought as an external scratch pad
- Latent recurrence
- Hierarchical low- and high-level modules
- Deep supervision
- Adaptive computation time
- Data augmentation and puzzle embeddings
- ARC-AGI evaluation

## Relevance to the book

This source examines an alternative to scaling Transformers for reasoning
and how benchmark results can mislead, relevant to model evaluation in
Chapter 02.

## Transcript

The full transcript is
[`transcripts/transcript_cQ8J0gvWbn8.md`](transcripts/transcript_cQ8J0gvWbn8.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
