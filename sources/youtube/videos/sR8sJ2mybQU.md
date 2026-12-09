---
video_id: "sR8sJ2mybQU"
title: "Best Hardware for Running Local LLMs in 2026: Mac vs NVIDIA vs Cloud"
channel: "Kai"
speaker: null
published: 2026-08-12
url: "https://www.youtube.com/watch?v=sR8sJ2mybQU"
duration: "PT13M48S"
topics:
  - local inference
  - hardware
  - llama.cpp
  - cloud gpus
  - cost trade-offs
---

# Best Hardware for Running Local LLMs in 2026: Mac vs NVIDIA vs Cloud

## One-sentence summary

Kai compares Mac Studio, NVIDIA consumer GPUs, AMD Strix Halo, and rented cloud GPUs for local inference, arguing that serving software, memory bandwidth, and utilization matter as much as headline specifications. He recommends matching the stack to workload and budget, then using local models for routine work while retaining frontier APIs for difficult long-horizon reasoning.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–00:49]** Kai frames the hardware investigation as a response to unpredictable token bills and the difficulty of running capable coding models privately. He argues that suitable local models have made this a meaningful desktop-hardware choice rather than a four-H100 data-center project.
- **[00:49–02:11]** He cites Qwen 3 Coder Next, an 80B MoE fitting in 46 GB at Q4, and Qwen 3.6 27B fitting in 16 GB and exceeding 25 tokens per second on an M5. His goal is not to beat every frontier result but to cover roughly 80% of autocomplete, refactoring, boilerplate, and review without per-token charges.
- **[02:11–03:25]** On the same 24 GB GPU and roughly 20 GB model, Kai measured 19 tokens per second with vLLM and 120 with llama.cpp. He presents the six-to-seven-fold difference as a warning that the serving framework can matter as much as the card.
- **[03:25–04:35]** He attributes his vLLM slowdown to insufficient contiguous VRAM for CUDA graphs after loading weights and the KV cache, causing a fallback to individually launched operations. His rule is llama.cpp for one or two consumer GPUs, and vLLM for 48 GB workstation cards or memory-rich cloud instances.
- **[04:35–06:44]** A $4,000–$5,000 Mac Studio M4 Max with 128 GB unified memory and 546 GB/s bandwidth runs dense 70B Q4 models at a reported 15–28 tokens per second and fits Qwen 3 Coder Next with a 256K context. Kai praises MLX and low maintenance but warns against planning around inconsistent, unverified M4 Ultra specifications.
- **[06:44–08:16]** The roughly $2,000 RTX 5090 offers 32 GB VRAM and theoretical tokens-per-dollar appeal, but Kai says verified Qwen 3 Coder Next results at 32K–64K context were lacking. His cited multi-GPU measurements rise from 70–72 tokens per second on one card to 90–96 on two, then stall at 88–97 on four.
- **[08:16–09:11]** Consumer multi-GPU scaling is limited by PCIe synchronization, unlike data-center cards connected through NVLink. With used RTX 3090 pairs costing about $1,400–$1,800 and four cards exceeding $3,000, he recommends stopping at two unless distributing a 400K-plus KV cache is the explicit goal.
- **[09:11–10:31]** Strix Halo systems offer 128 GB for roughly $1,099–$1,999 but only 215 GB/s bandwidth: Kai reports about five tokens per second on dense Llama 70B Q4 versus nearly 30 on a 122B MoE. He then lists H100 rental prices around $1.49/hour on Vast AI, $1.99 on RunPod, and $2.99 on Lambda Labs.
- **[10:31–11:45]** A continuously running $3/hour instance costs about $2,160 for 720 monthly hours; Kai uses that figure in his ownership-versus-rental calculation and estimates three-to-twelve-month payback only above the relevant spending line. Community cloud cold starts of 30 seconds to three minutes can erase spiky-workload savings if a warm instance must remain running.
- **[11:45–12:52]** His concrete builds are a roughly $3,500 single-RTX-5090 system for a solo developer or a $3,000–$4,000 two-used-3090 shared server for a small team, running separate llama.cpp instances per card. He advises renting when API spend is below $2,000 per month or demand is irregular.
- **[12:52–13:48]** Local hardware provides privacy, offline use, long-context capacity without token metering, and fine-tuning options, but not frontier agent reliability. Kai cites SWE-bench scores of 70.6 for Qwen 3 Coder Next and 77.2 for Qwen 3.6 27B, still behind Sonnet 4.6 and Opus in his account, and recommends an 80%-local/20%-Opus division of work.

## Concepts

- Memory bandwidth as a decode bottleneck
- Unified memory versus discrete VRAM
- CUDA graphs and KV-cache headroom
- llama.cpp versus vLLM serving targets
- PCIe scaling and NVLink
- Dense versus MoE bandwidth requirements
- Cloud cold starts and utilization economics
- Hybrid local/frontier workloads

## Relevance to the book

This source directly supports Chapter 03's hardware sizing, inference-runtime selection, memory-bandwidth explanation, and local-versus-cloud cost analysis. It also contributes workload-routing examples to Chapter 05 and open-weight coding-model comparisons to Chapter 02; prices, chip specifications, benchmark figures, and personal throughput results are time-sensitive speaker claims that require verification.

## Transcript

The full transcript is
[`transcripts/transcript_sR8sJ2mybQU.md`](transcripts/transcript_sR8sJ2mybQU.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
