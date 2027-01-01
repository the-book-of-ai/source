---
video_id: "mtiOK2QG9Q0"
title: "The 7 Skills You Need to Build AI Agents"
channel: "IBM Technology"
speaker: "Bri Kopecki"
published: 2026-04-14
url: "https://www.youtube.com/watch?v=mtiOK2QG9Q0"
duration: "PT14M36S"
topics:
  - AI agents
  - agent engineering
  - system design
  - retrieval engineering
  - reliability engineering
  - security and evaluation
---

# The 7 Skills You Need to Build AI Agents

## One-sentence summary

Bri Kopecki argues that building production AI agents requires seven engineering skills beyond prompt writing: system design, tool and contract design, retrieval engineering, reliability engineering, security and safety, evaluation and observability, and product thinking.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:22–02:31]** Kopecki argues that building agents that function in the real world is systems engineering rather than sentence writing. She compares prompt engineering to following a recipe and agent engineering to being a chef who understands ingredients, techniques, timing, workflow, safety, and improvisation.
- **[02:54–03:55]** She describes an agent as an orchestra of an LLM making decisions, tools executing actions, databases storing state, and possibly multiple models or sub-agents. System design must address data flow, component failure, and coordination between specialists; backend experience with multiple services is directly relevant.
- **[03:55–05:37]** Tool contracts define inputs and outputs, and vague schemas cause the agent to fill gaps with "imagination." She recommends strict patterns, examples, and required fields. For retrieval, she claims RAG quality determines the ceiling of agent performance, and that chunking, embedding representation, and re-ranking are core concerns.
- **[06:53–08:38]** Kopecki claims agents must handle API failures, service outages, network timeouts, and stuck or endlessly retrying requests. She recommends retry logic with backoff, timeouts, fallback paths, and circuit breakers, noting that many agent builders lack backend experience and learn these lessons in production.
- **[08:38–10:04]** She describes the agent as an attack surface vulnerable to prompt injection, where malicious instructions in user input try to override the system prompt. She recommends input validation, output filters, permission boundaries, least-privilege access, and approval requirements for sensitive actions such as sending email.
- **[10:04–11:27]** Kopecki argues that agents need tracing and evaluation: logging every decision, tool call, retrieval result, and model reasoning; building test cases with known good answers; tracking success rate, latency, and cost per task; and running automated regression tests. She says "vibes don't scale" and that "it seems better" is not a deployment criterion.
- **[11:27–12:46]** She identifies product thinking as easy to overlook but possibly most important. Agent experiences should communicate confidence versus uncertainty, explain capabilities and limits, handle errors gracefully, decide when to ask for clarification or escalate to a human, and build trust for real work.
- **[13:18–14:06]** For prompt engineers moving into agent engineering, Kopecki recommends tightening tool schemas with strict types and examples, then tracing one recurring failure backward to check retrieval, tool selection, and schema clarity instead of repeatedly tweaking prompts. She claims the root cause is usually the system, not the wording.

## Concepts

- Agent engineering versus prompt engineering
- System design and orchestration
- Tool contracts and strict schemas
- Retrieval-augmented generation and re-ranking
- Reliability patterns: retries, timeouts, fallbacks, circuit breakers
- Prompt injection and permission boundaries
- Tracing, evaluation pipelines, and regression tests
- Product thinking and human escalation

## Relevance to the book

This source supports Chapter 04's treatment of agent harnesses, tool interfaces, orchestration, and execution traces, and Chapter 05's discussion of evaluations, context, retrieval, and memory. It also connects to Chapter 06's security and governance themes through prompt injection, permission boundaries, observability, and production reliability.

## Transcript

The full transcript is
[`transcripts/transcript_mtiOK2QG9Q0.md`](transcripts/transcript_mtiOK2QG9Q0.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
