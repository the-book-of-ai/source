---
video_id: "uJcPjrEgppk"
title: "Deepseek & Huawei Made Local AI Run Without NVIDIA's CUDA (And Why it's Hard)"
channel: "Kai"
speaker: null
published: 2026-10-04
url: "https://www.youtube.com/watch?v=uJcPjrEgppk"
duration: "PT16M41S"
topics:
  - cuda alternatives
  - huawei ascend
  - deepseek
  - inference kernels
  - hardware comparison
---

# Deepseek & Huawei Made Local AI Run Without NVIDIA's CUDA (And Why it's Hard)

## One-sentence summary

Kai argues DeepSeek's 30 September kernel libraries for Huawei Ascend are genuinely excellent software — 99.8% of a much smaller hardware ceiling — but they neither replace CUDA nor run on hardware anyone can buy yet, so the remaining gap to NVIDIA is silicon, not software.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:36–02:49]** On 30 September DeepSeek published Ascend versions of its February NVIDIA kernel libraries — DeepGEMM Ascend, DeepEP Ascend, Ascend kernels in FlashMLA, and an Ascend backend in TileLang's tile kernels — six libraries matched one-for-one, covering matrix multiplication, attention, token routing, and top-k selection.
- **[02:49–03:36]** DeepGEMM Ascend installs under the same Python package name as the NVIDIA version, so existing code needs no import change; the speaker calls this lock-in running in reverse, filling the thousand small places where codebases assumed one vendor.
- **[03:36–04:44]** The viral 99.8% figure is utilization of the Ascend 950DT's ceiling: BF16 at 431 TFLOPS against a 432 TFLOPS hardware limit — a measure of software quality, not chip size.
- **[04:44–06:00]** An H100 (2022) runs 1,979 BF16 TFLOPS and Blackwell parts around 10,000; DeepSeek's own FlashMLA table lists sparse-attention prefill at 1,350 TFLOPS on a B200 versus 410 on Ascend 950, and decode at 1,024 versus 360 — the Ascend side at 30–35% of the NVIDIA side on the same release.
- **[06:00–06:47]** The Ascend side runs at about 95% of its theoretical peak (the software is done; the hardware is smaller) while the B200 figure is not near its peak — and the speaker credits Huawei for letting an outside team publish the honest, lower ceiling.
- **[06:47–09:12]** The speaker corrects three viral errors: TileLang is not DeepSeek's (it belongs to Tile AI, built on Apache TVM, created October 2024, already targeting NVIDIA, AMD, and Apple Metal); what is new is an Ascend 950 code-generation target. CUDA is a whole stack (driver, runtime, NVCC, libraries), Huawei's equivalent is CANN, every repo in the release requires CANN 9.2.0, and DeepSeek wrote only the top kernel layer.
- **[09:12–10:35]** DeepEP Ascend, the multi-chip token-routing plumbing, holds 90–95% of the physical limit only up to 32 ranks; larger sizes are "under optimization," reduce-scatter/all-reduce and expert load balancing are unimplemented, the bandwidth table came from a DeepSeek-supplied HDK not publicly distributed, and DeepEP Ascend shipped without a license file while the other five repos are MIT — making it, as of the video, legally unusable by others.
- **[10:35–12:36]** Everything requires the Ascend 950 and CANN 9.2.0, but the benchmarked 950DT reaches customers in Q4 2026 and support on the shipping 910B/910C is not established; the consumer-accessible Atlas 300i Duo (Ascend 310P) reportedly manages about 15 tok/s on a 32B dense model (30 after three weeks of driver patching by one owner), llama.cpp's CANN backend was last updated November 2024, and vLLM's Ascend plugin pins CANN 9.1.0 — so the two software stacks do not touch.
- **[12:36–14:40]** In Huawei's favor: hitting 95% of FP8 peak means Huawei exposed enough architecture for outsiders to find the ceiling (unlike NVIDIA's profiler access), and the Ascend 950DT carries 144 GB at 4 TB/s versus the H100's 80 GB at 3.35 TB/s, so it wins on memory capacity for large MoE models; the speaker also cites NVIDIA's own 10-Q language that exclusion from China helped competitors build ecosystems, with China falling from 8.5% to 8.2% of NVIDIA revenue while total revenue nearly doubled.
- **[14:40–16:41]** Verdict: not usable this year — the chip ships late 2026, the distributed stack is unfinished, frameworks lag CANN 9.2, and one license is missing — but as a five-year structural story the software excuse for CUDA's moat is gone; the remaining gap (432 vs 1,979 BF16 TFLOPS) is a fab problem. Watch for third-party benchmarks, the DeepEP Ascend license file, the 950 appearing in vLLM, and public Atlas firmware.

## Concepts

- Utilization vs absolute hardware ceiling
- Kernel libraries vs the full CUDA stack (CANN)
- Drop-in API compatibility as reverse lock-in
- Prefill vs decode throughput across vendors
- Multi-chip expert routing (DeepEP) as training-scale plumbing
- Openness: publishing honest profiler ceilings
- Memory capacity/bandwidth vs FLOPS as the MoE bottleneck

## Relevance to the book

Supports Chapter 02's coverage of the inference-kernel ecosystem and Chapter 03's hardware discussion (why local inference is effectively NVIDIA-shaped today, and what a credible alternative would require), plus Chapter 07 as a pointer to DeepSeek's open kernel repositories. Benchmark and availability figures are the speaker's reading of DeepSeek's READMEs as of 2026-10-04 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_uJcPjrEgppk.md`](transcripts/transcript_uJcPjrEgppk.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
