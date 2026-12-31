---
video_id: "l8pRSuU81PU"
title: "Let's reproduce GPT-2 (124M)"
channel: "Andrej Karpathy"
speaker: null
published: 2024-06-09
url: "https://www.youtube.com/watch?v=l8pRSuU81PU"
duration: "PT4H1M26S"
topics:
  - gpt-2
  - model training
  - gpu optimization
  - distributed training
---

# Let's reproduce GPT-2 (124M)

## One-sentence summary

Karpathy rebuilds the 124M-parameter GPT-2 in PyTorch from the released
weights and the GPT-2 and GPT-3 papers, speeds up training with lower
precision, compilation, FlashAttention, and multi-GPU training, and trains it
on FineWeb-Edu until it matches or beats the released GPT-2 124M on HellaSwag.

## Key claims

These are the speaker's claims, taken from the timed automatic-caption
transcript. Timings, costs, and evaluation scores are as stated in the video
from June 2024. They have not been checked against the papers or the
build-nanogpt repository.

- **[00:02–03:16]** GPT-2 came as a series of four model sizes. He says the
  paper's parameter counts contain an error, and that the 124M model has 12
  layers and 768 channels. He estimates that reproducing it now takes about an
  hour and about $10 on rented cloud compute, and says he also draws on the
  GPT-3 paper because GPT-2's paper leaves out training details.
- **[03:16–11:19]** He loads the released GPT-2 weights through Hugging Face,
  since the original code is TensorFlow, inspects the learned positional
  embeddings, which look roughly sinusoidal, and samples completions from the
  released model.
- **[13:43–30:38]** He implements the GPT-2 module, noting the pre-normalization
  layout that keeps the residual stream clean, and loads the Hugging Face
  parameters, transposing weights that came from TensorFlow.
- **[30:38–45:11]** He writes the forward pass and a sampling loop, and shows
  that sampling also runs on CPU, taking about 6 seconds in his test.
- **[45:11–1:01:24]** Using tiny Shakespeare as a debugging dataset, he builds
  batches, computes cross-entropy loss, and overfits a single batch with
  AdamW, fixing a device mismatch bug along the way. He then writes a small
  data loader.
- **[1:05:28–1:21:48]** He ties the token embedding and output head weights,
  as GPT-2 does, and initializes weights with a standard deviation of 0.02,
  scaling residual projections by 1 over the square root of twice the number
  of layers.
- **[1:21:48–1:34:40]** On a node of eight A100 80 GB GPUs, he moves from
  float32 to TF32 and then bfloat16 with autocast, noting that bfloat16 keeps
  the float32 range and needs no gradient scaler.
- **[1:48:04–2:06:52]** torch.compile speeds training partly through kernel
  fusion, reaching about 125,000 tokens per second, and replacing the
  attention code with scaled dot product attention, which calls
  FlashAttention, cuts step time from about 130 ms to about 96 ms.
- **[2:06:52–2:14:13]** He argues for "nice" powers-of-two sizes and pads the
  vocabulary from 50,257 to 50,304, which brings step time to about 93 ms.
- **[2:14:13–2:46:21]** Following GPT-3, he adds gradient clipping at a global
  norm of 1.0, warmup with cosine decay, weight decay of 0.1 applied only to
  matrix weights and embeddings, and fused AdamW. Gradient accumulation needs
  the loss divided by the number of accumulation steps because cross entropy
  averages.
- **[2:46:21–3:09:42]** He adds distributed data parallel training across the
  eight GPUs with torchrun, giving each process its own slice of the data.
- **[3:09:42–3:23:09]** GPT-2's WebText was never released. He describes
  FineWeb and its educational subset, and trains on the 10-billion-token
  FineWeb-Edu sample, adding a validation split and validation loss.
- **[3:27:59–3:37:44]** For HellaSwag he scores each candidate ending by its
  average loss. His script gives the released GPT-2 124M 29.55%, against 25%
  for chance.
- **[3:43:22–3:53:08]** After one epoch, about 10 billion tokens, the run
  surpassed the released GPT-2 124M on HellaSwag, though GPT-2 was trained on
  100 billion tokens. An overnight run of four epochs, about 40 billion
  tokens, reached 33.24% and nearly matched GPT-3 124M, which was trained on
  300 billion tokens. He lists caveats: FineWeb-Edu is English-focused, and
  HellaSwag examples might appear in the training data. He also notes a
  periodic pattern in the loss that he suspects comes from unshuffled data.
- **[3:56:17–4:01:07]** He mentions llm.c as an equivalent but faster C/CUDA
  implementation, releases the build-nanogpt repository, and lists open
  issues, including torch.compile breaking generation and HellaSwag.

## Concepts

- GPT-2 architecture and pre-normalization
- Weight tying and initialization
- TF32, float16, and bfloat16
- torch.compile and kernel fusion
- FlashAttention
- Learning-rate schedules, gradient clipping, and weight decay
- Gradient accumulation and distributed data parallel
- FineWeb-Edu and HellaSwag evaluation

## Relevance to the book

The video shows what goes into training a small language model from scratch,
including hardware choices, precision, and evaluation, which is useful
background for the model discussion in Chapter 02 and for understanding the
compute behind open-weight models that can be run locally, as covered in
Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_l8pRSuU81PU.md`](transcripts/transcript_l8pRSuU81PU.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes are in
[`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
