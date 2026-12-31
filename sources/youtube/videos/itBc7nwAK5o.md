---
video_id: "itBc7nwAK5o"
title: "Infrastructure Layer: Power the AI Stack with Data Pipelines & MLOps"
channel: "IBM Technology"
speaker: "Joy Deng"
published: 2026-01-06
url: "https://www.youtube.com/watch?v=itBc7nwAK5o"
duration: "PT7M23S"
topics:
  - AI infrastructure
  - accelerators
  - data pipelines
  - storage tiering
  - network fabric
  - MLOps and governance
---

# Infrastructure Layer: Power the AI Stack with Data Pipelines & MLOps

## One-sentence summary

Joy Deng argues that AI-ready infrastructure requires accelerators using
low-precision math, a high-bandwidth non-blocking network fabric, tiered and
prefetched data pipelines, and MLOps governance, and frames that checklist
around cost, speed, and trust outcomes.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:47]** Most infrastructure is not built to handle AI workloads at
  scale. Deng says a successful AI implementation needs a supporting stack
  spanning compute and storage infrastructure up through platform and software
  layers, and that this video focuses on the infrastructure hardware layer.
- **[00:47–01:17]** She separates AI workloads into three flavors: training
  (building models from scratch on massive datasets, which she describes as
  creating the weights), fine-tuning (adapting an existing model to business
  data for a specific context), and inferencing (running the model in
  production to deliver real-time insights).
- **[01:17–02:11]** Each phase has different demands: training needs extreme
  parallel compute and storage throughput, fine-tuning needs a balance of
  compute and I/O to iterate quickly, and inferencing needs low latency and
  high reliability. She introduces an "AI-ready checklist" of accelerators for
  AI math, fast memory and fabric, smart and efficient data pipelines, and
  secure and governed operations.
- **[02:11–03:05]** Modern compute is no longer one size fits all. She
  describes CPUs as orchestrating and handling pre- and post-processing and
  lightweight models, GPUs as delivering high parallelism for training and
  large deep learning jobs, NPUs or custom ASICs as offering efficient
  low-power inferencing at scale for applications such as image recognition and
  natural language processing, and custom accelerators such as FPGAs as suited
  to edge AI and streaming data with ultra-low latency.
- **[03:05–03:39]** She claims AI accelerators use low-precision math such as
  INT8, FP8, and even INT4 to improve performance and reduce costs without
  losing accuracy, and calls low-precision math the "secret ingredient" in
  every AI-optimized chip, naming IBM Spyre as an example. She says this is how
  more performance, efficiency, and scalability are achieved without adding
  more power-hungry hardware.
- **[03:39–04:21]** Because AI workloads move massive amounts of data between
  compute nodes, storage, and end users, she says the network fabric needs high
  bandwidth (she cites 100 gigabyte Ethernet or faster), low latency and jitter
  control to keep accelerators busy, and a non-blocking design so one workload
  does not choke the rest. If the network lags, she argues, expensive
  accelerators sit idle, which she calls the most costly bottleneck.
- **[04:21–05:15]** She says AI is only as powerful as the data pipeline that
  feeds it, and that multiple storage tiers are needed to balance speed and
  cost. Using a food analogy, she describes a hot tier for frequently accessed
  data needing rapid real-time access (such as NVMe flash for active datasets)
  and a warm tier for ongoing projects (such as object or scale-out storage).
- **[05:15–06:08]** She adds a cold tier for long-term archival storage of
  historical data, and says tiering and prefetching should be used so the right
  data is ready when the model needs it, aiming for zero-copy streaming where
  data flows directly into accelerators without CPU bottlenecks.
- **[06:08–06:43]** She says AI does not stop once models are deployed and that
  MLOps (machine learning operations) is needed to keep everything running
  smoothly. She ties the checklist to business outcomes: cost (optimizing
  systems and reducing resource usage for faster, more cost-efficient
  deployments), speed (faster infrastructure accelerating time to market), and
  trust (governance ensuring secure workflows, protecting user privacy, and
  maintaining compliance with technical standards).

## Concepts

- Training, fine-tuning, and inferencing workloads
- AI-ready infrastructure checklist
- CPUs, GPUs, NPUs/ASICs, FPGAs, and custom accelerators
- Low-precision math (INT8, FP8, INT4)
- Network fabric bandwidth, latency, jitter, and non-blocking design
- Hot, warm, and cold storage tiers
- Tiering, prefetching, and zero-copy streaming
- MLOps and governance
- Cost, speed, and trust outcomes

## Relevance to the book

This source gives a compact vocabulary for the hardware and data plumbing that
underlies Chapters 02 and 03: the distinction between training, fine-tuning,
and inferencing maps onto the book's discussion of model foundations and
running models locally, while the accelerator, memory, and network discussion
explains why local and self-hosted deployments have concrete hardware
requirements. The storage-tiering and zero-copy pipeline material is useful
context for Chapter 05's treatment of context, memory, and building a stack,
and the MLOps and governance checklist connects to Chapter 06's coverage of
security, governance, and production operations.

## Transcript

The full transcript is
[`transcripts/transcript_itBc7nwAK5o.md`](transcripts/transcript_itBc7nwAK5o.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
