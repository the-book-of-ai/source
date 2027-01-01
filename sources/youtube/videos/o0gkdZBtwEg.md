---
video_id: "o0gkdZBtwEg"
title: "How KV Cache Speeds Up LLMs for Faster AI Models on GPUs"
channel: "IBM Technology"
speaker: "Legare Kerrison"
published: 2026-06-30
url: "https://www.youtube.com/watch?v=o0gkdZBtwEg"
duration: "PT11M14S"
topics:
  - KV cache
  - paged attention
  - LLM inference
  - GPU memory
  - vLLM
  - inference optimization
---

# How KV Cache Speeds Up LLMs for Faster AI Models on GPUs

## One-sentence summary

Legare Kerrison argues that the latency and throughput collapse seen when LLM
traffic spikes is usually a GPU memory-management problem rather than a model
problem, and explains how KV cache, paged attention, and a handful of vLLM
settings change how inference memory is allocated and reused.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:34]** Kerrison frames the problem as a scaling curve: time to
  first token is quick with one user, latency climbs at ten users, and at a
  hundred users GPU memory spikes and throughput tanks. He argues the model is
  most likely not the culprit, but rather how memory is used during inference —
  specifically how the model stores and retrieves the context it builds token
  by token.
- **[01:06–02:01]** He describes the two phases of inference. Prefill is the
  lag before the first token, where the model runs the prompt through every
  transformer layer to build a mathematical representation of the input, and it
  is highly compute bound. Decode is the token-generation phase, where the
  system reaches back into GPU memory for context on every step; it is memory
  bound and it is where the KV cache is used.
- **[02:37–04:07]** Each layer computes a query, key, and value per token. In
  autoregressive generation the model would otherwise rerun attention over all
  previous tokens at every step — without a cache, the thousandth token would
  recompute keys and values for the preceding 999. The KV cache stores those
  key and value matrices so each new token only computes its own and attends
  over cached history. He calls this a memory-for-compute trade-off that is
  worth it for long sequences.
- **[04:07–05:48]** He illustrates memory pressure with a 13-billion-parameter
  model (something like Llama 13B) taking roughly 26 GB of GPU memory for
  weights on a 40 GB card — about 65% of available memory before a single
  request arrives. The remaining 35% must hold KV cache for every active
  request, but traditional systems pre-allocate a fixed contiguous block sized
  to the maximum possible output length. He cites research showing these
  systems waste roughly 60 to 80% of that KV cache memory.
- **[05:48–07:38]** He names three waste patterns: internal fragmentation
  (reserving for max sequence length when the user generates far fewer
  tokens), external fragmentation (gaps between variable-length allocations
  leave no contiguous region big enough for a new request), and redundant
  duplication (the system prompt stored separately per concurrent request).
  Paged attention borrows the operating system's virtual-memory paging idea:
  break the KV cache into small fixed pages (16 tokens by default), allocate
  them on demand anywhere in GPU memory, and use a lightweight block table to
  map logical page addresses to physical ones.
- **[07:38–08:59]** He offers three tuning levers. First, GPU memory
  utilization controls what fraction of remaining VRAM goes to KV cache: the
  default is 0.9, he suggests pushing to 0.95 on stable workloads and pulling
  to 0.8 if out-of-memory errors appear under load bursts, benchmarking the
  specific model first (he points to an open-source tool he calls "guide LLM").
  Second, prefix caching hashes each KV block by its token sequence so requests
  sharing a system prompt point to the same physical memory; he claims 75 to
  95% hit rates are common in RAG pipelines, multi-turn chat, and coding
  agents, with time to first token dropping because shared prefill is skipped.
- **[08:59–09:28]** Third, chunked prefill: by default vLLM runs prefill to
  completion before resuming decode, which makes streamed tokens stutter when
  long prompts arrive. Chunked prefill batches in-flight decode requests first
  and fills the remaining compute budget with prefill chunks. He claims
  production deployments have seen 50% throughput improvement, and mentions
  setting max-num-batch-tokens above 2048 alongside it.
- **[09:28–10:54]** As a bonus for latency-sensitive workloads he describes
  speculative decoding: a small draft model proposes tokens and a larger model
  verifies them in one forward pass, correcting wrong ones. He claims output
  quality is mathematically identical to running the large model alone, notes
  gains shrink at very high concurrency because the batch already keeps the GPU
  busy, and says to reach for it when interactive latency matters more than raw
  throughput. He also mentions a zero-cost n-gram speculator via a
  `--speculative-model` flag for structured or repetitive outputs.

## Concepts

- Prefill versus decode phases of LLM inference
- Compute-bound versus memory-bound inference
- KV cache as a memory-for-compute trade-off
- Query, key, and value matrices in attention
- Internal and external memory fragmentation
- Paged attention and block tables
- GPU memory utilization tuning
- Prefix caching and chunked prefill
- Speculative decoding with a draft model

## Relevance to the book

This source is a compact, concrete account of the memory mechanics behind
Chapter 03 (Running Models) and the serving-cost discussion in Chapter 05. It
gives the book a vocabulary for why local and self-hosted inference degrades
under concurrency — prefill/decode asymmetry, KV cache growth, fragmentation —
and it names the specific vLLM knobs (memory utilization, prefix caching,
chunked prefill, speculative decoding) that turn those mechanics into
configuration decisions. The throughput and hit-rate figures are the speaker's
claims and should be presented as such rather than as general benchmarks.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_o0gkdZBtwEg.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
