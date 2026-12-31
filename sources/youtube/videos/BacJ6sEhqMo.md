---
video_id: "BacJ6sEhqMo"
title: "The Four Types of Memory Every AI Agent Needs"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-05-26
url: "https://www.youtube.com/watch?v=BacJ6sEhqMo"
duration: "PT10M40S"
topics:
  - agent memory
  - context windows
  - semantic memory
  - procedural memory
  - episodic memory
  - agent skills
---

# The Four Types of Memory Every AI Agent Needs

## One-sentence summary

Martin Keen describes four agent memory types—working, semantic, procedural, and episodic—and argues that memory architecture, not just response generation, is what separates a chatbot from an agent.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–01:53]** Keen compares human short-term memory, factual knowledge, learned skills, and personal experience to agent memory, then introduces the CoALA framework from a Princeton research team as mapping four distinct memory types for language agents.
- **[01:53–03:13]** Working memory is the agent's context window: current conversation, system instructions, and loaded files or data. Keen compares it to RAM—fast and immediately accessible but volatile and limited—and says stuffing too much into even large context windows can degrade performance as the model loses track of information buried in the middle.
- **[03:13–04:51]** Semantic memory is the agent's knowledge base for facts, rules, conventions, and documentation. Keen says vector databases and knowledge graphs are real implementations, but many production systems use simpler Markdown files, citing Claude Code's `Claude.md` project file as an example loaded at the start of every session. Without persistent knowledge, he says, an agent is destined to repeat the same mistakes.
- **[04:51–06:27]** Procedural memory is how the agent knows how to do things, implemented through an open agent-skills standard using `skill.md` files. Skills use progressive disclosure: the agent sees a lightweight index of names and descriptions—perhaps around 100 tokens per skill—then loads full instructions and referenced files, templates, or scripts only when needed. This differs from semantic memory, where knowledge is always present in context.
- **[06:27–07:59]** Episodic memory records past interactions, decisions, and lessons. A naive implementation saves and searches every transcript, but Keen says production systems distill experience into notes worth remembering, such as the auth-module bug being in the middleware layer. He calls episodic memory the hardest type to get right because deletion, obsolescence, and forgetting become engineering problems.
- **[07:59–09:49]** Not every agent needs all four memory types. Keen's examples are a simple reflex agent such as a thermostat or routing bot needing only working memory; a narrow password-reset support agent needing working and procedural memory; and a coding agent needing all four, including semantic product knowledge, procedural skills, and episodic memory that learns across sessions.
- **[09:49–10:21]** Keen argues that memory separates a chatbot from an agent: a chatbot gives a response, while an agent can shape responses with persistent knowledge and accumulated experience, including project context, preferences, and remembered mistakes.

## Concepts

- Working memory and context windows
- Semantic memory and persistent knowledge bases
- Procedural memory and agent skills
- Episodic memory and distilled experience
- CoALA framework
- Progressive disclosure
- Context-budget management
- Memory forgetting and obsolescence

## Relevance to the book

This source directly supports Chapter 05's treatment of context, memory, and building an agent stack, and connects to Chapter 04's discussion of agent harnesses and skills. It provides a useful vocabulary for distinguishing volatile context from persistent knowledge, reusable procedures, and distilled experience, while highlighting context-budget and forgetting as engineering concerns.

## Transcript

The full transcript is
[`transcripts/transcript_BacJ6sEhqMo.md`](transcripts/transcript_BacJ6sEhqMo.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
