---
video_id: "SeQ8qou_i-E"
title: "Xiaomi AI Cube vs DGX Spark! The prototype that can change local AI"
channel: "Kai"
speaker: null
published: 2026-08-28
url: "https://www.youtube.com/watch?v=SeQ8qou_i-E"
duration: "PT15M5S"
topics:
  - local inference
  - memory bandwidth
  - dgx spark
  - unified memory
  - hardware
---

# Xiaomi AI Cube vs DGX Spark! The prototype that can change local AI

## One-sentence summary

Kai argues the viral Xiaomi AI Cube versus Nvidia DGX Spark comparison mixes figures from different chips, models, and batch sizes: Xiaomi's bonded-memory engineering is impressive but its usable capacity, main-memory bandwidth, price, and software are unpublished, while the Spark's real strength is verified capacity, concurrency, clustering, and a mature stack rather than single-user speed.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–01:40]** Five Xiaomi headline figures — 200 TOPS, 1.22 TB/s, up to 160 GB unified memory, 150 W, and a 120B model locally — are each real Xiaomi figures, the speaker says, but no two describe the same chip, making the Cube's 330 tok/s versus the $4,500 Spark comparison invalid.
- **[01:40–03:17]** Both are soldered unified-memory machines for local LLMs, but the Spark has drifted from personal desktop toward clusters and serving, whereas the Cube is an unbenchmarked desktop prototype built around Xiaomi silicon.
- **[03:17–04:53]** On capacity, the Spark offers a verified 128 GB at $4,699; the Cube's 160 GB is attributed in Chinese copy to a D100 self-driving chip's per-die addressing ceiling, while three independent readers reportedly inferred 80 GB for the actual prototype, leaving the key spec uncertain by a factor of two.
- **[04:53–07:04]** Xiaomi bonded two memory wafers face-to-face onto the processor at a claimed 1.4-micron pitch, tighter than TSMC stacking around 6 microns and HBM4 near 10 microns, but 1.22 TB/s is only "near memory" to a pool one analyst inferred at 3.5–4 GB, not bandwidth to the memory holding a roughly 60 GB 4-bit 120B model; the Spark's 273 GB/s applies to its whole pool.
- **[07:04–09:01]** Xiaomi's 330 tok/s came from its 3B MiMo model at batch size one, while a developer reportedly ran a 27B model on one Spark at 86 tok/s for one request, 508 at eight concurrent requests, and 1,095 at 32, because weights are read once for a batch.
- **[09:01–10:28]** One Spark owner reportedly improved a 27B model from 7.9 tok/s at stock settings to 58.5–75 tok/s after tuning, with prefix caching off by default and enabling it making shared prompt processing 14–22 times faster; Xiaomi has no published llama.cpp or vLLM backend, runtime, quantization path, or loading documentation.
- **[10:28–11:40]** Spark clusters cited include 16 boxes on a 400-gigabit switch, 36 boxes with 4.6 TB unified memory, and four boxes reaching 124 tok/s together; Xiaomi has published no interconnect or clustering story.
- **[11:40–13:06]** The speaker corrects his year-long bandwidth-first framing: above one machine, the network becomes the bottleneck, with one builder measuring only a 2% decode loss but a 20% prompt-processing loss when fabric dropped from 200 to 100 gigabit.
- **[13:06–14:24]** For a single user he recommends neither box over a used gaming GPU; for parallel agents or a small team the Spark can pay back in about two years at six concurrent sessions against API pricing, while the Cube has no price or date and its relevant chips are not commercial until 2027.

## Concepts

- Unified memory and capacity as a gate
- Near memory versus main-memory bandwidth
- Batch size and weight reuse
- Prefix caching and serving configuration
- Cluster interconnect as the scaling bottleneck
- Capacity, concurrency, context, and custody over raw speed

## Relevance to the book

Directly supports Chapter 03 on local inference, hardware sizing, and VRAM/unified-memory trade-offs, especially why bandwidth claims must be tied to the memory that actually holds the model. It also supports Chapter 05 on serving configuration and concurrency, where defaults and batching change throughput more than headline specifications.

## Transcript

The full transcript is
[`transcripts/transcript_SeQ8qou_i-E.md`](transcripts/transcript_SeQ8qou_i-E.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
