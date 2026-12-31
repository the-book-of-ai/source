---
video_id: "qoQJq5UwV1c"
title: "How LLMs survive in low precision | Quantization Fundamentals"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2025-05-17
url: "https://www.youtube.com/watch?v=qoQJq5UwV1c"
duration: "PT20M34S"
topics:
  - quantization
  - integer arithmetic
  - fixed-point arithmetic
  - post-training quantization
  - model compression
---

# How LLMs survive in low precision | Quantization Fundamentals

## One-sentence summary

Julia Turc introduces quantization fundamentals: why models are quantized,
how floats map to integers with scales and zero points, and how
multiplication is carried out in integer arithmetic.

## Key claims

These are the speaker's claims, taken from the timed transcript. Size
figures are as she states them.
- **[00:02–03:28]** Quantization lets large models such as DeepSeek R1 run
  on fewer GPUs and lets models run on edge devices without floating-point
  support. She says DeepSeek R1 takes about 720 GB in floating point and
  quantization can shrink it by over 80% to 131 GB, fitting across two H100
  GPUs.
- **[04:01–06:47]** She reviews integer formats, including two's complement,
  and floating-point formats such as the IEEE standard and BF16, noting
  floating-point operations are more involved.
- **[06:47–08:56]** Training needs fine-grained precision, though recent
  LLMs trained in FP8. Inference tolerates lower precision, so post-training
  quantization after training is common, while quantization-aware training
  prepares models in advance and is likely needed for 4 bits or lower.
- **[08:56–13:12]** A quantization scheme maps a clipping range, found by
  calibration, onto integer buckets using a scale. Symmetric ranges are
  simplest; asymmetric ranges, often caused by activations after ReLU, add a
  zero point as an offset.
- **[13:12–17:28]** Inference operations must also run in integer space.
  Fixed-point arithmetic represents fractions with integers, and the scale
  is factored so that it can be applied without losing precision.
- **[17:28–20:34]** The same principles extend to matrix multiplication,
  where the scale is applied once per output row. On modern GPUs memory
  bandwidth, not compute, is often the bottleneck, so the main gain is
  reduced bit width. Quantization constants can be set per layer, matrix, or
  row, and frameworks and inference engines such as ONNX Runtime and
  TensorRT handle these details.

## Concepts

- Integer and floating-point formats
- Post-training versus quantization-aware training
- Calibration and clipping ranges
- Scale and zero point
- Symmetric and asymmetric quantization
- Fixed-point arithmetic
- Quantization granularity

## Relevance to the book

This source gives the basic mechanics of model compression used to run
models on limited hardware, relevant to Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_qoQJq5UwV1c.md`](transcripts/transcript_qoQJq5UwV1c.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
