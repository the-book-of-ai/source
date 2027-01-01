---
video_id: "TjvT9sI5mLE"
title: "What Is Agentic Storage? Solving AI’s Limits with LLMs & MCP"
channel: "IBM Technology"
speaker: "Martin Keen (with Jeff Crume)"
published: 2026-03-05
url: "https://www.youtube.com/watch?v=TjvT9sI5mLE"
duration: "PT7M45S"
topics:
  - agentic storage
  - persistent memory
  - MCP
  - RAG
  - AI safety
  - storage governance
---

# What Is Agentic Storage? Solving AI’s Limits with LLMs & MCP

## One-sentence summary

Martin Keen explains agentic storage as a storage layer designed for autonomous agents, using MCP to expose uniform storage capabilities and adding safety controls such as immutable versioning, sandboxing, and intent validation.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:53]** LLM-powered agents are stateless: their memory lives in a volatile context window, and when the session ends or the window fills, the agent forgets what it did.
- **[00:53–01:49]** RAG connects a model to a vector database for semantic search and pulls relevant information into the context window, but it is fundamentally read-only. It addresses getting information into the model, not where the agent's work product goes.
- **[01:49–02:45]** Agentic storage is more than giving an agent a hard drive. It is storage that is aware of and designed for autonomous agents, and custom API integrations for each storage system do not scale.
- **[02:45–04:24]** MCP provides a standard interface between an MCP host running the agent and an MCP server representing the storage layer. The server exposes resources such as file contents and database records, and tools such as list directory, read file, write file, and create snapshot, while hiding whether the underlying system is object storage, block storage, or NAS.
- **[04:24–05:10]** Giving agents write access to storage raises security concerns because agents can hallucinate, misinterpret instructions, and take actions that seem logical in isolation but are catastrophic in context. Agentic storage therefore needs safety layers.
- **[05:10–06:02]** Immutable versioning makes every write create a new version rather than overwrite data, so the agent can archive but not truly delete data, providing an audit trail and rollback capability.
- **[06:02–06:47]** Sandboxing constrains the agent to specific directories and operations, preventing the confused deputy problem where broad permissions let an agent be tricked into acting outside its intended scope.
- **[06:47]** Intent validation requires the agent to explain why a high-impact operation should occur, after which the storage layer verifies the claim before proceeding.

## Concepts

- Stateless LLM agents and context windows
- Retrieval augmented generation
- Agentic storage
- Model Context Protocol
- MCP resources and tools
- Immutable versioning
- Sandboxing
- Intent validation
- Confused deputy problem

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses and tool interfaces, Chapter 05's treatment of context and memory, and Chapter 06's security and governance themes. It is especially useful for distinguishing read-only retrieval from persistent agent work products and for framing storage as an agent-facing interface with explicit safety controls.

## Transcript

The full transcript is
[`transcripts/transcript_TjvT9sI5mLE.md`](transcripts/transcript_TjvT9sI5mLE.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
