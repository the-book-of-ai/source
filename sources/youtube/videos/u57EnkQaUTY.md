---
video_id: "u57EnkQaUTY"
title: "What is Prompt Caching? Optimize LLM Latency with AI Transformers"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-02-07
url: "https://www.youtube.com/watch?v=u57EnkQaUTY"
duration: "PT9M6S"
topics:
  - prompt caching
  - LLM inference
  - KV cache
  - latency optimization
  - context windows
---

# What is Prompt Caching? Optimize LLM Latency with AI Transformers

## One-sentence summary

Martin Keen explains prompt caching as caching precomputed key-value pairs for the input prompt so repeated prompt prefixes can skip prefill work, and distinguishes it from output caching while noting structural, threshold, and expiry constraints.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:53]** Keen distinguishes prompt caching from output-focused caching. In his database analogy, a repeated query can skip the lookup and return a stored result; he then applies the same idea to an LLM response.
- **[00:53–01:47]** He says output caching can skip an LLM call when the same prompt arrives again, but prompt caching is different: it caches only the input prompt so the model does not need to process that input a second time.
- **[01:47–02:39]** Keen describes the model computing key-value pairs at every transformer layer for every input token. He characterizes these KV pairs as the model's internal understanding of the prompt and says computing them is part of the prefill phase before the first output token.
- **[02:39–03:36]** He says prompt caching stores those precomputed KV pairs. For a simple prompt such as asking the capital of France, caching may not save much time, but a large document requires processing thousands of tokens across dozens of layers before generation begins.
- **[03:36–04:33]** In his 50-page document example, a later request can reuse the same document prefix and process only the new question at the end, which he presents as a notable latency and cost saving.
- **[04:33–05:30]** Keen lists cacheable prompt content including documents, system prompts, few-shot examples, tool and function definitions, and conversation history. He calls system prompts the most common use case.
- **[05:30–07:19]** He explains prefix matching as token-by-token matching from the beginning of the prompt, stopping at the first differing token. He says static content should come first so a changed user question at the end does not invalidate the cached prefix.
- **[07:19–08:12]** Keen says caching typically requires at least 1024 tokens to provide benefit, that caches are usually cleared after 5 to 10 minutes though some may last up to 24 hours, and that some providers cache automatically while others require explicit marking in API calls.

## Concepts

- Prompt caching
- Output caching
- Key-value pairs and KV cache
- Prefill phase
- Prefix matching
- System prompts and few-shot examples
- Cache thresholds and expiry

## Relevance to the book

This source supports the book's treatment of inference mechanics and context reuse in Chapters 02, 03, and 05. It is useful for explaining why prompt structure, static prefixes, and provider-specific caching behavior affect latency and cost when building applications around local or hosted models.

## Transcript

The full transcript is
[`transcripts/transcript_u57EnkQaUTY.md`](transcripts/transcript_u57EnkQaUTY.md).
Cite ranges from the `[mm:ss]` prefixes in that file.
