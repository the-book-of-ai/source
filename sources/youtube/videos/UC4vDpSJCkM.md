---
video_id: "UC4vDpSJCkM"
title: "How to Pass Context in an Agentic AI Flow"
channel: "IBM Technology"
speaker: "Grant Miller"
published: 2026-03-26
url: "https://www.youtube.com/watch?v=UC4vDpSJCkM"
duration: "PT12M36S"
topics:
  - context engineering
  - agentic AI
  - OAuth
  - orchestration
  - memory
  - task history
---

# How to Pass Context in an Agentic AI Flow

## One-sentence summary

Grant Miller argues that agentic flows expand context beyond traditional OAuth's user-resource-scope model to include orchestration, multiple agents, environment state, model choice, and task history, making context engineering necessary alongside prompt engineering.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:36–02:41]** Traditional OAuth-style context is a user granting an application permission to act on their behalf during a single login; a token represents the authenticated user and carries scopes defining allowed actions against a resource.
- **[02:41–03:39]** Miller frames traditional context as who (user), what (resource), and conditions (scopes), then contrasts agentic context as autonomous, dynamic and non-deterministic, multi-system, and delegation-based.
- **[04:36–06:38]** Agentic flows add orchestration, multiple agents, MCP servers, and an LLM; this expands "who" to include agents and "what" to multiple systems, while conditions become fine-grained and dynamic.
- **[07:12–08:38]** Context begins with a linguistic prompt, then must account for situational or environment state—orchestration, agents, MCP servers, and resources—and resource context describing what each resource provides and can do.
- **[08:38–09:59]** User context (employee, location, work-relatedness), model context (which model and what it is tuned for), and task history (prior requests and whether responses were correct) all become part of the context used to learn and improve.
- **[10:26–11:51]** Prompt engineering alone is insufficient; Miller argues for context engineering that combines system state and memory with prompts so the system can determine what the user is allowed to do, where information comes from, and how to shape and retrieve it.

## Concepts

- Traditional OAuth context: user, resource, and scopes
- Agentic context: autonomy, non-determinism, delegation, and multiple systems
- Orchestration and multiple agents
- MCP servers and resource context
- Situational or environment state
- User context and model context
- Task history and memory
- Context engineering versus prompt engineering

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses and orchestration and Chapter 05's treatment of context, memory, and evaluation. It gives a clear contrast between traditional authorization context and the expanded state an agentic system must track.

## Transcript

The full transcript is
[`transcripts/transcript_UC4vDpSJCkM.md`](transcripts/transcript_UC4vDpSJCkM.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
