---
video_id: "wIXr22QTEHg"
title: "LLM Compression Explained: Build Faster, Efficient AI Models"
channel: "IBM Technology"
speaker: "Cedric Clyburn"
published: 2026-03-31
url: "https://www.youtube.com/watch?v=wIXr22QTEHg"
duration: "PT11M23S"
topics:
  - LLM compression
  - quantization
  - inference cost
  - model deployment
  - evaluation
---

# LLM Compression Explained: Build Faster, Efficient AI Models

## One-sentence summary

Cedric Clyburn explains why inference deployment dominates AI cost, how quantization reduces model precision and hardware requirements, and how online versus offline workloads call for different compression schemes.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:33]** Clyburn claims that most AI cost is not during training but during deployment and inference, after a training job has finished.
- **[01:30–02:27]** He says compression and optimization can reduce latency, increase throughput in tokens per second, and lower cost by reducing the number of GPUs or accelerators needed.
- **[02:51–04:28]** He uses Llama 4 Maverick as an example: a 400-billion-parameter model at FP16, at two bytes per parameter, would require about 800 GB and roughly five 80 GB GPUs in a multi-node setup.
- **[04:28–05:26]** Quantization lowers precision from formats such as FP16 to 8-bit or 4-bit integers, reducing GPU requirements while increasing model throughput and speed.
- **[05:54–07:47]** For Llama 4 Scout at about 109 billion parameters, he claims BF16 requires about 220 GB and three 80 GB cards, INT8 requires about 109 GB and two cards, and INT4 requires about 55 GB and one card.
- **[07:47–08:42]** He claims the INT4 example can reduce hardware from three GPUs to one and provide up to a five-times throughput improvement, while citing Red Hat evaluations of half a million quantized-model runs showing less than 1% accuracy degradation on benchmarks such as AIME and GPQA.
- **[09:08–10:09]** He distinguishes online applications, where minimizing latency is key and weight-only activation schemes such as W8/A16 may be preferable, from offline inference, where the GPU is fully utilized and formats such as FP8 or INT8 may be optimal.
- **[10:09–10:54]** He says Hugging Face provides pre-optimized models and that the open-source LLM Compressor, part of the vLLM umbrella, can import a model, apply quantization, save it, and serve it through an inference engine such as vLLM.

## Concepts

- Inference versus training cost
- Quantization and reduced numerical precision
- FP16, BF16, INT8, INT4, and FP8 formats
- GPU memory footprint and KV cache
- Latency, throughput, and tokens per second
- Online versus offline inference workloads
- Quantized-model evaluation and accuracy degradation
- LLM Compressor and vLLM serving

## Relevance to the book

This source supports Chapter 03's discussion of running models locally and Chapter 06's treatment of production cost and deployment constraints. It also connects to Chapter 05 because the speaker presents quantization as a trade-off that requires evaluation rather than an automatic accuracy guarantee.

## Transcript

The full transcript is
[`transcripts/transcript_wIXr22QTEHg.md`](transcripts/transcript_wIXr22QTEHg.md).
Cite ranges from the `[mm:ss]` prefixes in that file.
