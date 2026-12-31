---
video_id: "VMj-3S1tku0"
title: "The spelled-out intro to neural networks and backpropagation: building micrograd"
channel: "Andrej Karpathy"
speaker: null
published: 2022-08-16
url: "https://www.youtube.com/watch?v=VMj-3S1tku0"
duration: "PT2H25M52S"
topics:
  - backpropagation
  - automatic differentiation
  - neural networks
  - gradient descent
---

# The spelled-out intro to neural networks and backpropagation: building micrograd

## One-sentence summary

Karpathy builds micrograd, a scalar-valued automatic differentiation engine,
from derivatives and the chain rule up to a small multilayer perceptron
trained by gradient descent, and compares it with PyTorch.

## Key claims

These are the speaker's claims, taken from the timed automatic-caption
transcript. They have not been checked by rerunning the code.

- **[00:01–02:24]** micrograd is an autograd engine that implements
  backpropagation, which computes the gradient of a loss with respect to a
  network's weights so they can be tuned to reduce the loss. He describes
  backpropagation as the mathematical core of libraries such as PyTorch and
  JAX.
- **[19:06–21:33]** He starts the Value class, which wraps a scalar, and adds
  addition and multiplication through Python's operator methods.
- **[38:06–40:33]** He calls the backward step through a node the crux of
  backpropagation. The local derivative of a sum is 1, and the chain rule
  combines it with the gradient flowing back from later in the graph.
- **[57:28–59:52]** Operations can be implemented at any level of detail, as
  long as the local derivative is known. He implements tanh as a single
  operation rather than breaking it into exponentials.
- **[1:17:32–1:22:17]** Automatic backward needs a topological ordering of the
  graph, so each node is processed only after everything that depends on it.
  He builds it recursively and then runs the backward functions in reverse
  order.
- **[1:22:17–1:26:14]** A bug appears when a value is used more than once in
  an expression. Because backward passes accumulate gradients, the fix is to
  add into each gradient with += instead of overwriting it.
- **[1:27:52–1:38:11]** He lets Value objects combine with plain numbers,
  adds more operations, and rebuilds tanh from exponentials. The expanded
  graph gives the same forward result and the same gradients.
- **[1:39:48–1:43:40]** He reproduces the same example in PyTorch and gets
  matching gradients. He notes that PyTorch works on tensors, which makes it
  much more efficient.
- **[1:44:27–1:57:15]** He builds Neuron, Layer, and MLP classes with an API
  like PyTorch's, defines a mean squared error loss over four examples, and
  runs backward to get gradients for every parameter.
- **[2:04:32–2:07:03]** Repeating the forward pass, backward pass, and update
  is gradient descent, and the loss falls and the predictions approach their
  targets. Too large a learning rate can overshoot and destabilize training.
- **[2:10:21–2:13:36]** He finds a common bug: gradients were never reset to
  zero before each backward pass, so they accumulated across steps. The fix
  is to zero the gradients before calling backward, as PyTorch's zero_grad
  does. The buggy version still worked only because the problem was simple.
- **[2:18:22–2:24:47]** He shows a binary classification example with a
  decision boundary, looks up PyTorch's tanh backward implementation, and
  explains that new PyTorch operations need a forward and a backward
  function.

## Concepts

- Automatic differentiation
- Derivatives and the chain rule
- Computation graphs
- Topological sort
- Gradient accumulation
- Neurons, layers, and multilayer perceptrons
- Mean squared error loss
- Gradient descent and learning rate
- Zeroing gradients

## Relevance to the book

The lecture explains backpropagation and gradient descent, which are
background for how the neural networks behind the models in Chapter 02 are
trained. It is a teaching source rather than guidance on current agent
tooling.

## Transcript

The full transcript is
[`transcripts/transcript_VMj-3S1tku0.md`](transcripts/transcript_VMj-3S1tku0.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes are in
[`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
