---
video_id: "P6sfmUTpUmc"
title: "Building makemore Part 3: Activations & Gradients, BatchNorm"
channel: "Andrej Karpathy"
speaker: null
published: 2022-10-04
url: "https://www.youtube.com/watch?v=P6sfmUTpUmc"
duration: "PT1H55M57S"
topics:
  - neural networks
  - initialization
  - batch normalization
  - training diagnostics
---

# Building makemore Part 3: Activations & Gradients, BatchNorm

## One-sentence summary

Karpathy diagnoses and fixes problems in the makemore multilayer perceptron,
including an initial loss that is too high and saturated tanh units, derives
the scaling behind Kaiming initialization, implements batch normalization,
and builds PyTorch-style layer modules plus diagnostic plots of activations,
gradients, and update ratios.

## Key claims

These are the speaker's claims, taken from the timed automatic-caption
transcript, using the original English speech-recognition track. Loss values
are as stated in the video. They have not been checked by rerunning the code.

- **[00:02–01:37]** Before moving to recurrent networks, he wants an intuitive
  understanding of activations and of the gradients flowing backward during
  training, which he says explains much of the history of these architectures.
- **[03:54–12:33]** The initial loss was about 27, far above the roughly 3.29
  expected if the 27 characters were predicted uniformly, because the logits
  were extreme and the network was confidently wrong. He fixes this by scaling
  down the output layer's weights and biases so the initial logits are near
  zero.
- **[12:33–27:34]** Most tanh outputs sat near -1 or 1. Because the local
  gradient of tanh is 1 minus t squared, saturated units kill the gradient, so
  he scales down the hidden layer's weights and biases.
- **[27:34–40:08]** In a small example, multiplying unit-Gaussian inputs by
  Gaussian weights raised the standard deviation from 1 to about 3. Dividing
  the weights by the square root of the fan-in keeps it at 1. He relates this
  to the Kaiming paper, which adds a factor of 2 for ReLU.
- **[40:08–1:02:45]** Batch normalization standardizes each neuron's
  pre-activations across the batch, then applies a learned gain and bias. He
  adds running estimates of the mean and standard deviation, updated during
  training, so inference on single examples works, and notes that the bias of
  the preceding linear layer becomes redundant.
- **[1:03:32–1:14:08]** He walks through a ResNet-50 and PyTorch's
  BatchNorm1d options, noting that PyTorch's default momentum of 0.1 can be
  too high for small batches such as 32.
- **[1:18:09–1:26:18]** He reorganizes the code into modules such as Linear,
  BatchNorm1d, and Tanh, with the same API as torch.nn.
- **[1:26:18–1:40:37]** Diagnostic histograms show that a gain of 5/3 keeps
  tanh activations stable across layers, while a gain of 1 lets them shrink
  and a gain of 3 saturates them. He says he does not know where PyTorch's
  5/3 comes from.
- **[1:40:37–1:45:34]** He plots the log10 ratio of update size to parameter
  size over time and treats about -3, or one thousandth, as a rough target. A
  learning rate that is too low shows up well below that line.
- **[1:45:34–1:55:11]** With batch normalization, activations are more robust
  to weight scaling, but the learning rate still needs checking. Adding batch
  normalization gave results similar to before, which he attributes to the
  three-character context, not optimization, being the bottleneck.

## Concepts

- Initial loss and confident wrong predictions
- Saturated tanh and vanishing gradients
- Kaiming initialization and fan-in scaling
- Batch normalization, running statistics, and momentum
- PyTorch-style layer modules
- Activation, gradient, and update-to-data diagnostics

## Relevance to the book

The lecture explains training stability and diagnostics for neural networks,
which is background for how the models in Chapter 02 are trained. It is a
teaching source rather than guidance on current agent tooling.

## Transcript

The full transcript is
[`transcripts/transcript_P6sfmUTpUmc.md`](transcripts/transcript_P6sfmUTpUmc.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes are in
[`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
