---
video_id: "Bm-mZYeAnkY"
title: "Agent Zero 🤖 Deepseek R1 🌐"
channel: "Agent Zero"
speaker: null
published: 2025-01-21
url: "https://www.youtube.com/watch?v=Bm-mZYeAnkY"
duration: "PT7M46S"
topics:
  - reasoning versus non-reasoning models
  - model configuration and unsupported parameters
  - prompt caching and token cost
  - latency to first token
---

# Agent Zero 🤖 Deepseek R1 🌐

## One-sentence summary

The developer tests DeepSeek R1 in Agent Zero, explains how to configure it,
compares it with DeepSeek Chat on a melody-generation task, and concludes that
DeepSeek Chat is the better choice for Agent Zero because of speed and cost.

## Key claims

These are the developer's explanations, tests, and opinions, taken from the
timed transcript. Benchmark and pricing figures are claims he cites or
observes.

- **[00:06–00:54]** He notes published benchmarks placing DeepSeek R1 on par
  with OpenAI o1 and pricing comparisons saying it can be 50 times cheaper.
  Support was added in version 0.8.1.1, which requires a DeepSeek platform
  account, topped up, with an API key.
- **[00:54–01:42]** The chat model can be set to DeepSeek Reasoner or DeepSeek
  Chat. The temperature setting must be removed because Reasoner does not
  support it. He uses Reasoner for chat, DeepSeek Chat for the utility and
  browser models, and another provider for embeddings because DeepSeek does
  not offer embedding models.
- **[01:42–03:37]** He asks for a Tetris melody MIDI file. Reasoner took over
  two minutes before responding, which he attributes to reasoning models
  delaying the first token, though he is unsure whether it was a communication
  issue.
- **[03:37–05:14]** DeepSeek Chat started faster. Both installed dependencies,
  wrote the file, and verified it, so he calls the results basically equal.
  Reasoner produced a better melody, which he says might have been luck. He
  expected the reasoning model to search online for the notes first, but
  neither did.
- **[05:14–07:42]** He reports about 38 cents the day before and 10 cents that
  day for roughly a million tokens, about 80% cached, which he takes as a sign
  the framework is optimized for prompt caching, and 25 requests with 300,000
  tokens for less than one cent with DeepSeek Chat. He recommends DeepSeek
  Chat for Agent Zero because chain-of-thought is built into the framework,
  responses are faster, and quality was not noticeably different, while very
  complex problems might need advanced reasoning.

## Concepts

- Reasoning versus non-reasoning models
- Model configuration and unsupported parameters
- Prompt caching and token cost
- Latency to first token

## Relevance to the book

The video compares reasoning and non-reasoning models inside an agent
framework, including cost and latency trade-offs, supporting the models and
running-a-model discussions in Chapters 02 and 03.

## Transcript

The full transcript is
[`transcripts/transcript_Bm-mZYeAnkY.md`](transcripts/transcript_Bm-mZYeAnkY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
