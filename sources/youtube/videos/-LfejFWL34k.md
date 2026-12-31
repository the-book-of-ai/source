---
video_id: "-LfejFWL34k"
title: "Agent Zero 🤖 v0.9.3"
channel: "Agent Zero"
speaker: null
published: 2025-08-05
url: "https://www.youtube.com/watch?v=-LfejFWL34k"
duration: "PT9M27S"
topics:
  - per-agent tools and extensions
  - memory consolidation and relevance filtering
  - configurable model providers
  - mcp transports
---

# Agent Zero 🤖 v0.9.3

## One-sentence summary

The developer presents Agent Zero version 0.9.3, highlighting subordinate
agents that can have their own tools and extensions, AI-assisted memory
consolidation and filtering, Venice AI as a provider with YAML-configured
providers, streamable HTTP MCP clients, and an initial agent message that
improves response formatting.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript.

- **[00:02–00:57]** Version 0.9.3 improves subordinate agents, memory,
  connectivity, providers, and developer features. He describes Agent Zero as
  free and open source.
- **[00:57–02:44]** Previously subordinate agents were subdirectories of the
  prompts directory, so their prompts could change but not their tools without
  affecting others, and hiding tools did not always work. Agents now live in
  an agents directory and can have custom tools and system extensions, so the
  framework can behave differently for a particular agent, for example
  injecting project information into its context. He points to the
  extensibility guide and developer's guide.
- **[02:44–04:22]** Following a community improvement proposal, memory
  settings gain AI-based consolidation when saving and filtering when loading,
  both using the utility model. Consolidation merges similar or conflicting
  memories over time, and filtering checks relevance before memories are
  injected, rather than relying only on vector similarity.
- **[04:22–06:31]** Venice AI is added as a provider, proposed by the
  community; he says it claims to be private and uncensored. Providers are now
  configured in a YAML file mapping IDs to LiteLLM providers, so new
  OpenAI-compatible providers, duplicate provider entries, or extra headers
  can be added easily.
- **[06:31–07:19]** Agent Zero can now consume streamable HTTP MCP servers as
  well as server-sent events, and version 0.9.4 will expose Agent Zero itself
  over both. Startup and restart are faster because some resources load at
  runtime.
- **[07:19–09:14]** New chats begin with an initial agent message. Besides
  being visual, it appears in history as if the agent wrote it, and he says
  models give more weight to their previous responses than to system prompt
  instructions. The message demonstrates markdown and emoji formatting. With
  Llama 3.1 8B, formatting looks fine, though he says the small model still
  failed several times before getting code right.

## Concepts

- Per-agent tools and extensions
- Memory consolidation and relevance filtering
- Configurable model providers
- MCP transports
- Few-shot formatting through initial messages

## Relevance to the book

The video shows how a harness specializes subordinate agents, refines memory
with a utility model, and steers output format through conversation history,
supporting the agents-and-harnesses discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_-LfejFWL34k.md`](transcripts/transcript_-LfejFWL34k.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
