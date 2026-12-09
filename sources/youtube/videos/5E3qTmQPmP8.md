---
video_id: "5E3qTmQPmP8"
title: "Running a 80B AI Model on a 8GB GPU, FAST (oLLM Guide)"
channel: "Kai"
speaker: null
published: 2026-08-02
url: "https://www.youtube.com/watch?v=5E3qTmQPmP8"
duration: "PT9M40S"
topics:
  - local inference
  - ssd offloading
  - quantization
  - kv cache
  - llama.cpp
---

# Running a 80B AI Model on a 8GB GPU, FAST (oLLM Guide)

## One-sentence summary

Kai explains that oLLM runs an 80B model on 8 GB of VRAM by streaming layers and the full-precision cache from SSD, which makes it roughly 90x bandwidth-bound and useless for chat, but uniquely useful for one slow, private, very-long-context pass that llama.cpp cannot finish at all.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:03–01:21]** oLLM, shipped in September 2025 from a hackathon in Astana and MIT-licensed on GitHub (2,700 stars as cited), runs Qwen3-Next 80B (160 GB of weights) at about 0.5 tok/s on 8 GB VRAM, whereas an 8B 4-bit model in llama.cpp is 4.9 GB and runs at 64 tok/s.
- **[01:21–02:58]** Built on Hugging Face Transformers and PyTorch, oLLM loads one layer at a time, chunks large MLP matrices, uses flash attention, stores the attention cache on disk at 16-bit, and streams only routed MoE experts, keeping peak VRAM under 7.5 GB regardless of model size.
- **[02:58–04:33]** Speed is set by storage bandwidth, not code: an RTX 3060 Ti reads VRAM at 448 GB/s versus about 5 GB/s for a fast PCIe 4 NVMe, a roughly 90x ratio; an M2 Max with 64 GB unified memory running the same class at 4-bit in MLX reaches 42 tok/s.
- **[04:33–06:04]** A PCIe 3 drive cuts speed another ~40% and SATA is 3–4x slower again; the 16-bit cache grows large (52 GB at 50K context on an 8B model as cited), SSD write-endurance effects are unanswered by the author, and a cited August 2025 paper argues SSD MoE offloading wastes energy.
- **[06:04–07:41]** Where llama.cpp on 8 GB caps around 32K context and likely crashes at 64K, oLLM runs 100K context (6.6 GB VRAM, 69 GB disk), and because it never quantizes, the model answering is the 16-bit model that scored the benchmark rather than a 4-bit copy.
- **[07:41–08:37]** The project is effectively stalled: one commit in 2026 (a version pin), last behavior change 29 November 2025, and its launch roadmap (100K context on 12 GB, better MoE cache) unshipped, while llama.cpp shipped five tagged builds in 48 hours.
- **[08:37–09:32]** Kai's decision rule: use llama.cpp at 4-bit for chat and even for oversized models via memory mapping (1–2 tok/s); use oLLM only if you need 100K tokens at full precision on 8 GB offline and can wait, e.g. reading a 50K-token filing by morning.

## Concepts

- Layer-by-layer SSD streaming / offloading
- Storage bandwidth as the decode bottleneck
- MoE expert sparsity over a disk bottleneck
- Full-precision KV/attention cache on disk
- Quantization: 16-bit vs 4-bit accuracy and size
- Fit-or-fail VRAM limits vs mmap paging
- Project maintenance as a tooling risk

## Relevance to the book

Directly supports Chapter 03 on running models locally, VRAM sizing, llama.cpp, quantization trade-offs and when SSD offloading does or does not help, with a concrete decision rule for long-context offline work. Speed and cache figures are the speaker's as of 2026-08-02 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_5E3qTmQPmP8.md`](transcripts/transcript_5E3qTmQPmP8.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
