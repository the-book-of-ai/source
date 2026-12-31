---
video_id: "qZBibWYcKH4"
title: "How AI Models Scale Beyond a Single GPU Across LLM Workloads"
channel: "IBM Technology"
speaker: "Grace Ableidinger"
published: 2026-10-06
url: "https://www.youtube.com/watch?v=qZBibWYcKH4"
duration: "PT9M4S"
topics:
  - distributed inference
  - GPU parallelism
  - KV cache
  - mixture of experts
  - prefill-decode disaggregation
  - LLM serving
---

# How AI Models Scale Beyond a Single GPU Across LLM Workloads

## One-sentence summary

Grace Ableidinger explains why frontier LLMs cannot fit on a single GPU and walks through the parallelism techniques — data, pipeline, tensor, expert, and prefill/decode disaggregation — that production serving stacks combine under an orchestration layer.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–01:30]** The largest models can exceed a trillion parameters and require
  roughly two terabytes of memory, while the largest GPU on the market holds
  about 288GB, so production chatbots run on coordinated systems of dozens or
  hundreds of GPUs. She defines distributed inference as splitting the
  computational load across multiple interconnected devices or servers, and
  notes that a model needs its weights stored in memory plus a growing KV cache
  of conversational working memory, while every request also takes time to pass
  through a GPU and queues up when traffic exceeds capacity.
- **[01:30–02:23]** Serving in production means solving three constraints at
  once: model memory footprint (whether the weights fit on the hardware), KV
  cache growth while serving, and request throughput (how many concurrent users
  can be served). When the model and cache fit on one GPU but there are too many
  users, data parallelism copies the entire model onto multiple GPUs and routes
  requests intelligently based on load or existing cached context, with no
  coordination needed between identical replicas.
- **[02:23–03:18]** When a model is too large for one GPU, pipeline parallelism
  shards it by layers, with each GPU holding only the layers that comfortably
  fit in its memory. Because a single request leaves most GPUs idle waiting their
  turn, she argues requests must flow continuously through the pipeline like an
  assembly line so every station stays busy.
- **[03:18–04:12]** Tensor parallelism splits each individual layer horizontally
  so every GPU computes a slice of the layer's math and then combines partial
  results through a blocking collective operation repeated at every layer. She
  says this only works over a high-bandwidth, low-latency GPU interconnect
  typically inside the same server, because sending that chatter over a slower
  network can turn the optimization into a bottleneck.
- **[04:12–05:09]** Mixture-of-experts models hold many smaller specialized
  subnetworks instead of one block of weights that runs for every input, and
  expert parallelism spreads those experts across GPUs so each holds a slice
  rather than a full copy. At each MoE layer a router dispatches each token to a
  handful of experts — she cites modern models picking about eight out of 256 —
  which means far less computation per token but paid for in GPU-to-GPU network
  traffic for dispatching and combining.
- **[05:09–07:49]** Prefill reads and understands the input, is compute-bound,
  and builds the KV cache token by token; decode generates the reply one token
  at a time, must pull the entire KV cache at every step, and is
  memory-bandwidth-bound. Because the two phases stress different parts of the
  hardware, she argues it is more efficient to split them onto separately
  optimized GPU pools — but only if the handoff is fast, since the whole KV
  cache must move between pools, which in practice requires dedicated low-latency
  networking rather than plain TCP over standard Ethernet.
- **[07:49–08:19]** She summarizes the mapping of problems to techniques: too
  much traffic is solved with more replicas, too much model by splitting weights
  by layer, tensor, or expert, and growing memory doing two kinds of work by
  giving each phase its own hardware pool. Real deployments layer these together
  — tensor parallelism within a server, pipeline parallelism across servers, data
  parallelism across replicas, expert parallelism for MoE models, and
  disaggregation by phase — which she calls multi-dimensional parallelism.
- **[08:19]** On top of all of it sits an orchestration layer that routes every
  request to the right pool of GPUs, balances load, and handles hardware failures
  without dropping requests.

## Concepts

- Distributed inference
- Model weights versus KV cache working memory
- Memory footprint, KV cache growth, and throughput constraints
- Data parallelism and request routing across replicas
- Pipeline parallelism and pipeline bubbles
- Tensor parallelism and blocking collective operations
- Mixture-of-experts routing and expert parallelism
- Prefill (compute-bound) versus decode (memory-bandwidth-bound) disaggregation
- Multi-dimensional parallelism and orchestration

## Relevance to the book

This source supports Chapter 03 (Running Models) and Chapter 05 (Building a
Stack), where local-first and self-hosted serving meet the realities of hardware
limits. It gives concrete vocabulary for why a model that runs on a laptop or a
single GPU behaves differently from one served to many concurrent users, and it
frames KV cache growth, prefill/decode asymmetry, and interconnect bandwidth as
first-order engineering constraints rather than implementation details. The
orchestration layer described at the end is a useful bridge to Chapter 04's
discussion of harnesses and control planes.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_qZBibWYcKH4.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
