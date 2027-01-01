---
video_id: "H_GJapsoLyU"
title: "Why AI Models Run Faster on Some Chips: The KV Cache Effect"
channel: "IBM Technology"
speaker: "Kaoutar El Maghraoui"
published: 2026-11-08
url: "https://www.youtube.com/watch?v=H_GJapsoLyU"
duration: "PT10M1S"
topics:
  - KV cache
  - LLM inference
  - memory hierarchy
  - GPU architecture
  - TPU architecture
  - dataflow accelerators
---

# Why AI Models Run Faster on Some Chips: The KV Cache Effect

## One-sentence summary

Kaoutar El Maghraoui explains that the KV cache is conceptually identical across
accelerators, but the memory tier it lives in and the layer that orchestrates
moving it — serving runtime and kernels on GPUs, compiler and kernels on TPUs,
compiler-generated scheduling on IBM's Spyre — differ enough to make the same
model behave very differently during generation.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:46]** Because every generated token has to look back over the
  whole conversation, recomputing that history from scratch each time would be
  enormously wasteful. The model therefore keeps notes on what it has already
  read, and those notes have a technical name: the KV cache.
- **[00:46–01:30]** At each attention layer, earlier tokens leave behind keys
  and values that can be reused. Generating a new token still requires new
  computation, but the model does not need to recreate all of the historical
  keys and values.
- **[01:30–02:24]** As context grows, the "notebook" grows too, so the system
  needs large capacity to hold the history, while computation benefits from a
  much smaller, fast, local working set. The large-capacity memory is large but
  slow, and the linked local memory is fast but small.
- **[02:24–03:16]** The system's problem is therefore not just storing the KV
  cache but moving the KV data needed for attention efficiently between memory
  levels and the compute. On a GPU, the KV cache starts in large on-device
  memory, typically HBM, with fast on-chip memory serving the compute units.
- **[03:43–04:34]** On data center GPUs, the serving runtime decides how each
  request's KV storage is allocated — for example, vLLM hands out small
  fixed-size blocks on demand and keeps a table of where they went, the same
  trick an operating system uses for virtual memory. The attention kernel
  determines the access pattern and how data is stitched through on-chip
  resources and hardware caches, so orchestration is the runtime plus the
  kernel, not the hardware alone.
- **[04:34–05:26]** The TPU faces the same capacity-versus-locality problem but
  a different layer owns orchestration: large buffers sit in device memory (HBM)
  and computation runs out of faster on-chip vector memory, VMEM, with the
  compiler plus kernels in charge.
- **[05:54–06:44]** On the TPU, the compiler must work out ahead of time how to
  cut data into tiles and how to fetch the next tile while computing on the
  current one — that is what tiling and pipelining mean here. The kernel shapes
  those choices and the hardware's copy engine carries out the moves.
- **[07:47–08:40]** IBM's Spyre is presented as the most explicit case: a card
  has 128 GB of LPDDR5 and 32 active cores, each with a 2 MB programmable SRAM
  scratchpad. Unlike a conventional hardware cache that automatically decides
  what to retain locally, the scratchpad is explicitly managed, and the compiler
  partitions work and schedules the loads and stores needed to keep it fed.
- **[08:40–09:32]** The same KV cache state sits behind a different memory path
  and a different control model on each accelerator, which is why two
  accelerators running the same model can behave very differently during
  generation. For long-context decode, those choices can strongly shape
  efficiency and throughput, so the speaker advises asking not only how much
  math an accelerator can do but how it moves the model's memory states.

## Concepts

- KV cache as reusable attention state
- Capacity versus locality in the memory hierarchy
- HBM and on-chip fast memory (VMEM, SRAM scratchpad)
- Paged KV allocation in serving runtimes (vLLM example)
- Attention kernels and access patterns
- Compiler-driven tiling and pipelining on TPUs
- Software-managed scratchpad memory on dataflow accelerators
- Orchestration layer as a performance differentiator

## Relevance to the book

This source supports Chapter 03 (Running Models) and Chapter 02 (Models) by
making concrete why inference performance is a property of the memory system and
the orchestration layer, not just the model weights. It gives the book a clean
three-way comparison — GPU runtime plus kernels, TPU compiler plus kernels,
Spyre compiler-scheduled scratchpad — that is useful when discussing local
inference hardware, long-context decode costs, and why identical models produce
different throughput on different accelerators.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_H_GJapsoLyU.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
