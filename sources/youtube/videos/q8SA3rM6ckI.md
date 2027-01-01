---
video_id: "q8SA3rM6ckI"
title: "Building makemore Part 4: Becoming a Backprop Ninja"
channel: "Andrej Karpathy"
speaker: null
published: 2022-10-11
url: "https://www.youtube.com/watch?v=q8SA3rM6ckI"
duration: "PT1H55M24S"
topics:
  - backpropagation
  - tensor gradients
  - batch normalization
  - cross entropy
---

# Building makemore Part 4: Becoming a Backprop Ninja

## One-sentence summary

Karpathy replaces PyTorch's loss.backward() in the makemore multilayer
perceptron with a manual backward pass over tensors, checks each gradient
against PyTorch, derives shorter backward formulas for cross entropy and batch
normalization, and trains the model using only the manually computed
gradients.

## Key claims

These are the speaker's claims, taken from the timed automatic-caption
transcript. They have not been checked by rerunning the code.

- **[00:00–03:09]** He calls backpropagation a leaky abstraction: stacking
  differentiable pieces does not guarantee good training, and debugging
  problems such as saturated units, dead neurons, and vanishing or exploding
  gradients requires understanding it. He points to a code example that clips
  the loss when it meant to clip gradients. micrograd worked on scalars, so
  this lecture works on tensors.
- **[07:11–12:01]** The plan has four exercises: backpropagate through every
  small operation, derive the cross-entropy gradient with respect to the
  logits directly, do the same for batch normalization, and then train the
  two-layer MLP without loss.backward().
- **[16:52–20:55]** He starts from the gradient of the loss, checks each
  manual gradient against PyTorch, and explains that backpropagating through
  the log boosts the gradient of examples the network currently gives a low
  probability.
- **[20:55–26:11]** He backpropagates through the numerically stabilized
  softmax. He notes that a value reused across a dimension, such as a bias,
  means summing the gradients over that dimension in the backward pass.
- **[38:27–41:40]** The backward pass through the row-wise max scatters the
  gradient back to the positions where each maximum occurred, which he
  implements with one-hot vectors.
- **[45:46–53:48]** For matrix multiplication, he works out the gradients by
  matching tensor shapes, which leaves only one arrangement of the
  multiplications and transposes.
- **[59:53–1:07:29]** He splits batch normalization into small steps. He
  discusses Bessel's correction, dividing by n minus 1 instead of n, and says
  the original paper uses the biased estimate during training and the
  unbiased one at inference, which he finds confusing.
- **[1:16:24–1:18:52]** Because the batch mean depends on every example, its
  gradient contributes a second term to the input gradient. He finishes the
  batch normalization backward pass and moves to the first linear layer.
- **[1:25:58–1:27:36]** Exercise two treats the loss as one cross-entropy
  expression. Differentiating it on paper gives a much shorter and faster
  backward pass than going through each small step.
- **[1:35:13–1:36:49]** He describes the cross-entropy gradient on the logits
  as pushing down the wrong answers and pulling up the correct one, in
  proportion to how wrong the prediction is.
- **[1:36:49–1:47:18]** Exercise three derives a single backward formula for
  batch normalization on paper, tracking the paths through the mean, the
  variance, and the normalized value, and renaming loop indices carefully.
- **[1:51:21–1:54:33]** The manual gradients match PyTorch's to within tiny
  differences of about 1e-9. He trains with loss.backward() commented out,
  calibrates the batch normalization statistics, and gets a loss similar to
  before, with name-like samples.

## Concepts

- Backpropagation as a leaky abstraction
- Manual tensor gradients and gradient checks
- Softmax and cross-entropy gradients
- Broadcasting and summing gradients
- Matrix multiplication backward pass
- Batch normalization backward pass and Bessel's correction
- Fused backward formulas

## Relevance to the book

The lecture explains how gradients are computed during neural network
training, which is background for how the models in Chapter 02 are trained. It
is a teaching source rather than guidance on current agent tooling.

## Transcript

The full transcript is
[`transcripts/transcript_q8SA3rM6ckI.md`](transcripts/transcript_q8SA3rM6ckI.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes are in
[`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
