---
video_id: "crwr0M4Spcg"
title: "Agent Zero 🤖 v0.9.1 - UI + LiteLLM"
channel: "Agent Zero"
speaker: null
published: 2025-07-07
url: "https://www.youtube.com/watch?v=crwr0M4Spcg"
duration: "PT7M1S"
topics:
  - agent chat ui design
  - model provider abstraction with litellm
  - reasoning models and reasoning tokens
  - default provider choices
---

# Agent Zero 🤖 v0.9.1 - UI + LiteLLM

## One-sentence summary

The developer presents Agent Zero version 0.9.1, with a redesigned UI that
groups and collapses messages, a switch from LangChain to LiteLLM for model
access, support for reasoning models, OpenRouter as the default provider for
new users, and streamable HTTP MCP support.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript.

- **[00:03–00:57]** Version 0.9.1 improves the UI and internals. The previous
  UI showed blue bubbles for model thoughts and tool instructions, plus tool
  result messages.
- **[00:57–02:18]** The new UI keeps the style but focuses on relevant
  information. Messages are organized into groups linking tool results to the
  message that triggered them, and every message is collapsible, with some
  collapsed by default while still showing full output and original JSON.
  Collapsing applies to all bubbles of the same type, and expanded messages
  can be full height or scrollable, useful for long code execution output.
- **[02:18–03:02]** The UI is more space efficient on mobile, and tables,
  images, and large code blocks render and scroll better. He says the same
  model and task feel faster because relevant information appears sooner. Code
  execution output now looks like a terminal, showing the command, session
  number, and last output line.
- **[03:02–04:40]** LangChain is replaced completely by LiteLLM, which gives a
  single internal API for many providers, such as Anthropic or Google, as if
  they were OpenAI-compatible. The provider list was not extended in this
  version. An API base URL field was added, useful for Azure OpenAI or local
  models in Ollama or LM Studio.
- **[04:40–05:39]** LiteLLM provides a unified interface for reasoning tokens,
  so reasoning models such as DeepSeek R1 are supported and their reasoning
  can be seen while generating.
- **[05:39–06:58]** For new installs, OpenRouter is the default provider
  instead of OpenAI, which he says is more flexible and not sponsored; default
  models are still OpenAI models served through OpenRouter. Streamable HTTP
  MCP servers are now supported.

## Concepts

- Agent chat UI design
- Model provider abstraction with LiteLLM
- Reasoning models and reasoning tokens
- Default provider choices
- MCP transports

## Relevance to the book

The video shows how an agent harness presents its work to users and abstracts
model providers, supporting the agents-and-harnesses discussion in Chapter 04
and runtime choices in Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_crwr0M4Spcg.md`](transcripts/transcript_crwr0M4Spcg.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
