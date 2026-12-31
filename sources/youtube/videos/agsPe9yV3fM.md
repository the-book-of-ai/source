---
video_id: "agsPe9yV3fM"
title: "Agent Zero 🤖 Local with Ollama"
channel: "Agent Zero"
speaker: null
published: 2025-07-11
url: "https://www.youtube.com/watch?v=agsPe9yV3fM"
duration: "PT11M38S"
topics:
  - local models with ollama
  - chat, utility, browser, and embedding models
  - context window defaults
  - docker host networking
---

# Agent Zero 🤖 Local with Ollama

## One-sentence summary

A tutorial on running Agent Zero with local models through Ollama, explaining
the four model roles, the Docker host address, and the context window setting,
and comparing the result with free models on OpenRouter, which the developer
says perform better unless privacy requires local models.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript. The captions render Ollama as "OAM" or "Olama". Quality and speed
comparisons are his opinions.

- **[00:02–00:49]** He warns viewers will probably be disappointed with local
  performance, especially with 8 billion parameter models, since cloud models
  usually have far more parameters. He says free OpenRouter models are a much
  better fit.
- **[00:49–02:00]** He installs Ollama and uses Gemma 3 12B, which supports
  vision, pulling and testing it in the terminal, and checks the API port with
  `ollama serve`.
- **[02:00–04:01]** On version 0.9.11, he explains four models: the main chat
  model, which should be large and high quality; the utility model, smaller
  and faster, for background tasks such as organizing memories and summarizing
  history; the web browser model, which can match the chat model; and the
  embedding model, a local sentence-transformers model that usually needs no
  change.
- **[04:01–05:51]** Using a different utility model can require loading two
  models at once, which may not fit in GPU memory. Because Agent Zero runs in
  Docker, localhost refers to the container, so he uses
  `host.docker.internal` or exposes the host on the network. He tries a
  smaller Gemma 3n model for utility and says he has about 25 GB of VRAM.
- **[05:51–07:11]** Ollama defaults to a 2,000-token context window, while
  Agent Zero's system prompt alone is about 5,000 tokens. He sets `num_ctx`
  to about 30,000 in additional parameters for all models and lowers Agent
  Zero's context length to match so history is compressed in time.
- **[07:11–09:19]** The model takes about a minute before generating, and the
  output to a system information request is irrelevant. He explains that
  Ollama seems fast in the terminal because there is no system prompt or
  history, and would be equally slow with Agent Zero's context.
- **[09:19–10:56]** He switches to older free DeepSeek models on OpenRouter,
  reasoning for chat and browser and non-reasoning for utility, and gets
  relevant output. He says free models on OpenRouter and Groq give better
  output and speed if price is the reason for using Ollama, while privacy
  needs local models and suitable hardware. He argues small quantized models
  cannot make agent tools reliable.

## Concepts

- Local models with Ollama
- Chat, utility, browser, and embedding models
- Context window defaults
- Docker host networking
- Time to first token and context size
- Local versus free hosted models

## Relevance to the book

The video explains model roles inside an agent harness and the practical
limits of small local models, supporting the running-a-model discussion in
Chapter 03 and model selection in Chapter 02.

## Transcript

The full transcript is
[`transcripts/transcript_agsPe9yV3fM.md`](transcripts/transcript_agsPe9yV3fM.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
