---
video_id: "BhhEhfJ4ao0"
title: "Run 400B+ LLM Models on Your 4GB Laptop AirLLM"
channel: "Kai"
speaker: null
published: 2026-11-21
url: "https://www.youtube.com/watch?v=BhhEhfJ4ao0"
duration: "PT27M56S"
topics:
  - airllm
  - layer streaming
  - local inference
  - disk bandwidth
---

# Run 400B+ LLM Models on Your 4GB Laptop AirLLM

## One-sentence summary

Kai examines the viral claim that AirLLM runs 400B-class models on a 4 GB GPU and finds the memory claim true but misleading: AirLLM streams one layer at a time from disk, so speed is set by drive bandwidth, system RAM and how many bytes must move per token rather than by VRAM. On his numbers a 405B model takes tens of seconds to hours per token on consumer drives, so AirLLM fits batch jobs, overnight single queries and privacy-bound work, while interactive use is better served by llama.cpp when the model fits in RAM or by a faster sparse engine such as DeltaFin.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:48]** A viral post claimed a 405B model runs on 8 GB of GPU memory. AirLLM (over 42,000 GitHub stars, Apache 2.0) does load models far bigger than VRAM, so the memory claim holds; the speaker's question is how long a single token takes.
- **[01:48–03:47]** The README table lists a 70B model on about 4 GB, Llama 3.1 405B on about 8 GB, DeepSeek V3 on about 12 GB, and Kimi K3 (2.8T parameters) on 3.72 GB. The speaker argues viral posts compare that memory number to the GPU, when RAM, drive read speed and bytes moved per token decide speed.
- **[03:47–07:10]** AirLLM loads one layer at a time, runs it, and discards it. Llama 3.1 405B is 811 GB across 126 layers (about 6.4 GB each), and every generated token needs all layers again, so the release notes call the engine disk-bound. Using the drive's rated read speed, the speaker gets about 55 s/token on a Samsung 9100 Pro (14.7 GB/s), 109 s on a 990 Pro (7.45 GB/s) and 232 s on a PCIe 3 970 Evo Plus (3.5 GB/s), which means roughly 15 hours or 32 hours for a 500-token answer. He calls these floors.
- **[07:10–10:08]** If the split model fits in free RAM, the OS page cache serves later tokens from memory. The speaker cites a user with an RTX 3050 and 32 GB RAM running Qwen 2.5 Coder 32B (about 17.6 GB): about two minutes per token from a spinning disk versus 13 s from a RAM disk. Moving to RAM is not enough, because the PCIe 4.0 x8 link to the GPU (about 15.75 GB/s) is far narrower than RAM bandwidth (about 89.6 GB/s for dual-channel DDR5-5600), so the speaker says CPU inference through llama.cpp or Ollama is faster once a model fits in RAM.
- **[10:08–14:34]** Software overhead and compression: a per-layer cleanup routine cost 123 s for 32 tokens versus 7.8 s with it disabled on an RTX 2070 Max-Q (about 16x). A user benchmark on an NVIDIA GB10 with Qwen 2.5 32B gave 13.3 s/token uncompressed, 50.5 s with 8-bit and 106.7 s with 4-bit, so the README's up-to-3x speed claim does not hold on modern drives. The speaker also argues that "no quantization" adds nothing, because frontier models already ship quantized (DeepSeek V3 in FP8, Kimi K3 in MXFP4 at about 4.46 bits per parameter, 1,560 GB), and the 405B example in the README is a 215 GB 4-bit build with no output cells.
- **[14:34–16:54]** Kimi K3 has 93 layers with 896 experts, of which a router selects 16 per token. The speaker says AirLLM loads only the routed experts for Kimi K3, but loads whole layers for DeepSeek V3 and Qwen 235B. His measured Kimi K3 run was 292 s/token, reading 93 GB at about one-third GB/s, which he says should take about 12 s at rated speed; the notes do not explain the gap. (The transcript's "55 gigabytes" for a full layer's experts does not reconcile with the 1,560 GB file, so it is not used here.)
- **[16:54–19:49]** Alternatives and time cost: DeltaFin, a Rust engine that runs full Kimi K3 with all 16 experts, reports 0.29 tok/s on an M1 Max (about 3.4 s/token, roughly 85x faster than AirLLM's 292 s). Colibri publishes 1.83 tok/s on a 744B model with 128 GB RAM and no GPU. For 500 tokens the speaker gets about 40.5 hours plus setup on AirLLM, about 29 minutes on DeltaFin, and under $0.0075 through Moonshot's API at about $15 per million output tokens (the transcript's rounding is "less than 3/4 of a cent").
- **[19:49–22:41]** Limits: writing 1.62 TB for a 405B model used about 0.14% of a 2 TB 990 Pro's endurance rating, so wear is not the problem. The speaker says llama.cpp on macOS only handles Llama- and Mistral-style models, a user reported a Radeon RX 9070 XT sitting at zero GPU load, and Kimi K3 needs Flash Attention, CUDA 12 PyTorch and Transformers 4.56. Llama.cpp is a library rather than a server, so Ollama-style clients cannot connect directly. At 292 s/token, 50 tokens per agent step is about four hours, and a 200-step run takes over a month.
- **[22:41–26:29]** Good uses: batch work benefits most, since one layer read serves every prompt in a batch (a batching fork ran a 34B model on a 16 GB MacBook Pro at 35 s/token for one prompt versus 5.3 s/token per prompt across 50). The speaker also mentions LoRA training of a 125B model in under 6 GB of VRAM, with the time not reported, and one-off overnight questions. The decision flow: check the file against free RAM first, divide size by drive speed to get a best-case time, check whether the model is mixture-of-experts and whether the engine loads sparsely, and note that a 405B model needs about 1.62 TB of storage because AirLLM keeps split layers and the original download.
- **[26:29–27:16]** AirLLM "is not a scam" and does what it says; the speaker's point is that GPU VRAM is the wrong headline number and that unified memory, large RAM, and fast NVMe feeding a sparse-loading engine are what move the speed.

## Concepts

- Layer streaming and disk-bound inference
- OS page cache vs RAM disk
- Mixture-of-experts routing and sparse expert loading
- PCIe bandwidth vs RAM bandwidth
- Quantization: native low-bit formats vs runtime compression
- Time per token vs time per answer
- Batching to amortize weight reads

## Relevance to the book

This source supports Chapter 03 (hardware sizing, RAM and storage bandwidth, and why VRAM alone does not predict speed) and Chapter 02 (quantization claims and what "no quantization" means in practice). It also feeds Chapter 04 (agent steps at this speed are impractical) and Chapter 06 (AirLLM, DeltaFin and Colibri as tools). Figures are the speaker's arithmetic on rated drive speeds and third-party runs, and several (Kimi K3 timings, the 55 GB expert figure) are internally inconsistent, so recheck before citing.

## Transcript

The full transcript is
[`transcripts/transcript_BhhEhfJ4ao0.md`](transcripts/transcript_BhhEhfJ4ao0.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
