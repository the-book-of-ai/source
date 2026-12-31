---
video_id: "-cRedoYETzQ"
title: "Training models with only 4 bits | Fully-Quantized Training"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2025-06-19
url: "https://www.youtube.com/watch?v=-cRedoYETzQ"
duration: "PT24M8S"
topics:
  - 4-bit training
  - fully quantized training
  - Tensor Cores
  - microscaling formats
  - stochastic rounding
---

# Training models with only 4 bits | Fully-Quantized Training

## One-sentence summary

Julia Turc explains how training with 4-bit matrix multiplications works,
covering Tensor Core mixed precision, microscaling FP4 formats, stochastic
rounding, and the results reported for FP4 training.

## Key claims

These are the speaker's claims, taken from the timed transcript. Cost
estimates and paper results are as she reports them.
- **[00:02–01:46]** Training precision has fallen from 16 bits to DeepSeek's
  8-bit training and now efforts at 4 bits, which sounds absurd because
  4-bit gradients are coarse. She cites estimates that training Gemini Ultra
  cost a little under $200 million and GPT-4 about half of that.
- **[01:46–05:10]** Precision fell from FP32 to Google Brain's BF16 in 2018,
  and DeepSeek V3 became the first high-quality LLM trained predominantly in
  FP8 in 2024, a trend Meta followed with Llama 4. Lower-precision training
  remains mixed precision because embeddings, attention scores, and softmax
  need higher precision, while matrix multiplications, which she says
  account for 90% of compute in a 30-billion-parameter LLM, tolerate less.
- **[05:10–08:07]** Tensor Cores perform mixed-precision matrix
  multiply-accumulate, taking lower-precision inputs and accumulating in
  higher precision to avoid overflow. Blackwell adds native FP4 support,
  though she says those chips are hard to procure.
- **[08:07–13:36]** In fully quantized training, CUDA cores quantize
  weights, activations, and gradients to FP4 in shared memory, and Tensor
  Cores multiply them, accumulating in FP8. Unlike quantization-aware
  training, which simulates quantization while computing in high precision,
  this makes training itself more efficient.
- **[14:26–19:51]** Microscaling formats such as MXFP4 store 32 4-bit E2M1
  values with one 8-bit scale; NVIDIA's NVFP4 uses a different scale format,
  which the FP4 paper finds slightly better. Floating point spreads values
  unevenly, suiting weights clustered around zero better than evenly spaced
  integers.
- **[19:51–22:19]** Among tricks for outliers, non-differentiable rounding,
  and low-precision gradients, she highlights stochastic rounding, which
  randomly rounds up or down to avoid the consistent bias that
  round-to-nearest can introduce in gradients.
- **[22:19–24:08]** She found no public FP4-trained checkpoints, so she
  relies on the paper: FP4 and BF16 training losses are on par, with a small
  gap closed by a few steps of quantization-aware fine-tuning. She says the
  benchmarks seem cherry-picked toward classification-style tasks, and
  expects FP4 training to become standard as Blackwell becomes available.

## Concepts

- Mixed-precision training
- Tensor Cores
- Fully quantized training versus quantization-aware training
- Microscaling formats MXFP4 and NVFP4
- NF4
- Stochastic rounding

## Relevance to the book

This source explains how lower-precision training reduces compute cost and
what hardware and numerical tricks it needs, relevant to model training and
hardware in Chapters 02 and 03.

## Transcript

The full transcript is
[`transcripts/transcript_-cRedoYETzQ.md`](transcripts/transcript_-cRedoYETzQ.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
