---
video_id: "B_RrXwDupIg"
title: "CAG vs Long Context: How AI Models Use and Remember Information"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-05-21
url: "https://www.youtube.com/watch?v=B_RrXwDupIg"
duration: "PT10M58S"
topics:
  - long context
  - cache augmented generation
  - KV cache
  - prompt caching
  - retrieval augmented generation
  - inference cost
---

# CAG vs Long Context: How AI Models Use and Remember Information

## One-sentence summary

Martin Keen explains long context and Cache Augmented Generation as two ways to give a model external knowledge, contrasting their cost, latency, and reuse trade-offs and describing prompt caching as a provider-managed form of CAG.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:37]** An LLM only knows what was in its training data, so private documents or recent financials must be supplied at inference time. RAG uses a retrieval pipeline with vector databases and embedding models, while long context and CAG are presented as alternative approaches.
- **[01:05–01:31]** Long context is described as putting all relevant material directly into the context window and sending it with the prompt. The speaker notes that context windows have been growing quickly.
- **[01:31–02:23]** Keen cites GPT-3 at roughly 1,000 tokens, or about 10 pages, in 2020; GPT-4 Turbo at 128,000 tokens, or roughly 300 pages, in 2023; and Gemini 1.5 Pro at two million tokens, or about 20 full-length novels, in 2024. He says the trend is still climbing.
- **[03:28–04:21]** Long context avoids retrieval misses but has costs: API pricing scales with token counts, latency increases with large contexts, and the "lost in the middle" effect can reduce accuracy for information buried in the center of a long context window.
- **[04:21–04:56]** Every query reprocesses all documents from scratch, so ten questions about the same documents mean reading them ten times. CAG is introduced as the idea of reading documents once and remembering them through the key-value cache.
- **[05:30–06:43]** CAG is described in three phases: knowledge preparation, pre-computation and persistence of the KV cache, and inference where the model loads the cache, appends the new question, and generates an answer. Keen cites research showing something like a 10x speedup for small data sets and around 40x for larger ones compared with reprocessing the full context.
- **[07:24–08:56]** CAG requires the knowledge base to fit within the context window, and changes to source documents require recomputing the cache. Long context is better for one-time queries, while CAG pays off for repeated queries against a stable knowledge base such as an HR policy chatbot.
- **[09:22–09:55]** Prompt caching is described as "CAG as a service": major LLM providers manage the KV cache behind the scenes, and subsequent requests sharing the same prompt prefix skip document processing. Keen claims cache reads can come at something like a 90% discount compared with processing those tokens fresh.

## Concepts

- Long context windows
- Cache Augmented Generation (CAG)
- Key-value (KV) cache
- Prompt caching
- Lost-in-the-middle effect
- Retrieval Augmented Generation (RAG)
- Inference cost and latency
- Stable versus changing knowledge bases

## Relevance to the book

This source supports Chapter 05's treatment of context, memory, and stack design by distinguishing when to reprocess context versus reuse a persisted cache. It also informs Chapter 03's discussion of inference cost and latency when running models, and provides a clear example of how provider-managed prompt caching changes the economics of repeated queries.

## Transcript

The full transcript is
[`transcripts/transcript_B_RrXwDupIg.md`](transcripts/transcript_B_RrXwDupIg.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
