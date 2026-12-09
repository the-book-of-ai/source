---
video_id: "np8booSU7Og"
title: "Build Your Own Fully Private Local AI Stack (Chat, RAG, Coding Agent & Automation)"
channel: "Kai"
speaker: null
published: 2026-07-25
url: "https://www.youtube.com/watch?v=np8booSU7Og"
duration: "PT8M12S"
topics:
  - local ai stack
  - llama.cpp
  - rag
  - coding agents
  - automation
---

# Build Your Own Fully Private Local AI Stack (Chat, RAG, Coding Agent & Automation)

## One-sentence summary

Kai builds a fully private, always-on local AI stack in five layers — llama.cpp as the engine behind a single OpenAI-compatible endpoint, AnythingLLM for chat and RAG over the user's own documents, Pi as a local coding agent, and n8n for scheduled agent automation — and argues the trade is privacy and control rather than frontier capability.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–00:50]** A model alone is not a stack: it has no memory, tools, ability to act or remote reach. The unifying decision is that every layer exposes a single OpenAI-compatible REST endpoint, so tools plug into one address rather than a dozen proprietary integrations, with nothing phoning home.
- **[00:50–02:09]** Layer one is llama.cpp and its built-in llama-server, which serves the model and can act as router in model preset mode; because that router is still early and experimental, llama-swap — one config file on top of llama.cpp — is the alternative. Either way the result is the OpenAI-compatible endpoint everything else branches from.
- **[01:30–02:55]** Layer two is chat: AnythingLLM (with Open Web UI as an alternative) run headless in Docker with host networking, embedding and model settings stripped from the compose file and instead pointed, via the generic OpenAI provider, at the machine's IP and llama-server port, from which it pulls available models automatically.
- **[02:55–03:43]** Layer three is RAG in AnythingLLM: the default LanceDB vector store is kept, documents are uploaded, chunked and embedded locally, and in chat mode the model answers from those documents with a citation to the source document so the user can verify, with no data leaving the machine.
- **[03:43–04:58]** Layer four is a local coding agent, kept as insurance against cloud tools being restricted or re-priced: Pi, installed via npm with the llama.cpp plugin and its global settings pointed at the server's port 8080 `/v1` endpoint, after which `/models` lists the served models. The speaker reports pointing it at a six-year-old Angular project that would not build and having it find the errors and fix the configuration unaided; OpenCode is offered as an alternative.
- **[04:58–06:31]** Layer five is automation with n8n, also in Docker: an OpenAI credential type is pointed at the local base URL with any value as the API key and the Responses API option unchecked. The example workflow checks email hourly, passes subject and body to an agent node with a system prompt defining what counts as important, and labels messages through a Gmail action — personal email included — without any of it touching a cloud AI.
- **[06:31–06:59]** The limits are stated plainly: local models are not frontier models, and on deep reasoning or very long context a cloud model will outperform the local stack. The trade is privacy and control, not raw capability.
- **[06:59–07:50]** Four practices turn the build into an always-on home lab: a dedicated machine that stays on, BIOS set to power on automatically after a power loss, a container manager such as Portainer or Arcane instead of living in the terminal, and Tailscale so the whole stack is reachable from phone or laptop as if it were local.

## Concepts

- One OpenAI-compatible endpoint as integration layer
- Inference engine and model router (llama-server, llama-swap)
- Local RAG with LanceDB and cited answers
- Local coding agents pointed at a self-hosted endpoint
- Scheduled agent automation with tools
- Always-on home-lab operation

## Relevance to the book

This is a worked example for Chapter 05's practical stack building and Chapter 03's local inference setup, and it illustrates Chapter 04's agent-plus-tools pattern in the n8n email workflow. Tool choices and the router's maturity are as described by the speaker in July 2026 and will date quickly.

## Transcript

The full transcript is
[`transcripts/transcript_np8booSU7Og.md`](transcripts/transcript_np8booSU7Og.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
