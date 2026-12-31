---
video_id: "ZvJ78aGLcSI"
title: "Private Local AI with Ollama or LM Studio + Agent Zero"
channel: "Agent Zero"
speaker: null
published: 2026-01-22
url: "https://www.youtube.com/watch?v=ZvJ78aGLcSI"
duration: "PT15M36S"
topics:
  - local model runtimes: ollama and lm studio
  - context length requirements of agent system prompts
  - memory requirements for local models
  - reaching host services from docker
---

# Private Local AI with Ollama or LM Studio + Agent Zero

## One-sentence summary

A setup guide for connecting Agent Zero to locally hosted models through
Ollama and LM Studio, covering model storage, the larger context length Agent
Zero needs, hardware expectations, and the Docker host address used to reach
models on the host machine.

## Key claims

These are the presenter's explanations and demonstrations, taken from the
timed transcript. The captions often render Ollama as "Olma" or "AMA", LM
Studio as "Alm Studio", and Agent Zero as "agency". Hardware and capability
remarks are the presenter's own experience.

- **[00:01–00:50]** The video shows two ways to run private local models with
  Agent Zero, starting with Ollama. Ollama is installed as an app on a Mac or
  through a shell installer on Linux or Windows with WSL.
- **[00:50–02:29]** He moves the model location to an external drive because
  models are large. Ollama's default context length is 4K, but a short Agent
  Zero interaction already used about 8,000 tokens, so he raises it to at
  least 16K and prefers around 30,000. With the CLI, the models folder can be
  replaced by a symbolic link to another drive.
- **[02:29–04:56]** Model sizes are given in parameters. On a MacBook Air M2
  with 16 GB of RAM he says he can run only small models, and because Agent
  Zero loads a chat and a utility model he has succeeded only with
  combinations such as 8B plus 3B. He calls such small models not very capable
  for real tasks and recommends at least something like GPT-OSS 20B. He says
  he could not run OSS 20B on his 16 GB machine and that at least 32 GB of
  video or unified memory would be needed, suggesting a used M1 Max Mac Studio.
  Local models can run on another machine on the network or through a VPN.
- **[04:56–06:59]** He downloads a small DeepSeek model with `ollama pull`,
  runs it, and checks the server at localhost port 11434. He advises pulling
  one model for chat and one for the utility model.
- **[06:59–08:18]** No API key is needed locally. He selects Ollama as the
  chat model provider and matches the context length. For the CLI, the context
  can be passed as the `num_ctx` parameter. Because Agent Zero runs in
  Docker, the base URL must use `host.docker.internal` instead of localhost.
- **[08:18–09:53]** He uses an 8B model for chat and a 1.5B model for the
  utility model, and notes the browser model must support vision for browser
  use. The first token is slower in Agent Zero than in the terminal because of
  the larger context, and the model returns a joke.
- **[09:53–12:29]** For LM Studio he recommends the developer profile to see
  the needed settings, sets the models directory, and starts the server on its
  default port 1234, optionally serving on the local network. Context length
  is set when loading a model and also defaults to 4,000 tokens; he sets
  32,000 and loads both models into memory.
- **[13:41–14:57]** In Agent Zero he selects LM Studio, uses
  `host.docker.internal` with port 1234 and the `/v1` prefix, and matches
  context length for chat and utility models. He says it was faster for him,
  but attributes that to LM Studio using llama.cpp on the CPU rather than the
  GPU, and says the small model repeated the same joke.

## Concepts

- Local model runtimes: Ollama and LM Studio
- Context length requirements of agent system prompts
- Memory requirements for local models
- Reaching host services from Docker
- Chat and utility model selection

## Relevance to the book

The video is a practical guide to private local inference behind an agent
harness, supporting the running-a-model discussion in Chapter 03 and hardware
sizing in Chapter 02.

## Transcript

The full transcript is
[`transcripts/transcript_ZvJ78aGLcSI.md`](transcripts/transcript_ZvJ78aGLcSI.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
