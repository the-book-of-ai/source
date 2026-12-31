---
video_id: "X4FVEEegCbk"
title: "Skills vs MCP vs RAG vs Memory: What AI Agents Need to Know"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-09-03
url: "https://www.youtube.com/watch?v=X4FVEEegCbk"
duration: "PT9M10S"
topics:
  - agent skills
  - model context protocol
  - retrieval augmented generation
  - agent memory
  - context engineering
  - tool integration
---

# Skills vs MCP vs RAG vs Memory: What AI Agents Need to Know

## One-sentence summary

Martin Keen walks through four ways to give an AI agent knowledge beyond
its training data — skills, MCP, RAG, and memory — using a 500-error triage
scenario to show that each supplies a different kind of capability and that
they are complementary rather than interchangeable.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:36]** Keen frames the video around four distinct mechanisms for
  giving an agent knowledge beyond its training data — skills, MCP, RAG, and
  memory — and sets up a 500 internal server error on a checkout page as the
  running example to be resolved.
- **[01:05–01:49]** He argues that instinctively stuffing everything into the
  context window — runbooks, dashboards, customer history — is often
  ineffective, because the agent has scope to get lost, go down dead ends, or
  act in a generalized way that does not reflect how this specific checkout
  page actually works.
- **[02:19–03:09]** He defines an agent skill as a set of instructions for one
  particular kind of task, sometimes with code attached, listing a procedure
  plus judgment about when to follow it, and pulled in only when the task calls
  for it through progressive disclosure. In his example, a "triage skill"
  encodes the runbook: check the error rate first, then check recent
  deployment status.
- **[03:09–03:56]** A good skill also carries judgment, such as when the agent
  should stop poking around and escalate to a human. Keen notes this
  information is not in the model's training data, but that the skill "kind of
  stops there" — it can tell the agent to check the error rate without giving
  it any way to actually reach the dashboard.
- **[03:56–05:18]** MCP (Model Context Protocol) connects the agent to the
  outside world through a standard protocol, with the agent as MCP host and
  each system behind an MCP server. The model may not know how to query a
  logging stack, but that stack's MCP server does and exposes it as something
  the agent can call — letting the agent retrieve logs, metrics, and the real
  error rate.
- **[05:49–06:56]** RAG (Retrieval Augmented Generation) instead pulls in only
  the relevant information when needed rather than stuffing the context window
  up front. Pointed at the team's own documents — manuals, dependency maps —
  RAG performs a semantic search and returns matching chunks to the agent's
  context window.
- **[06:56–08:24]** Memory resembles RAG but differs in where the knowledge
  comes from: RAG reads documents deliberately stored in a vector database by a
  person, while memory is what the agent picked up itself from prior
  situations. In his example, memory can recall how an undocumented cause was
  worked out the hard way, and after the fix it can write back what the fix
  was, so experience accumulates.
- **[08:24–08:56]** His rough rule of thumb: knowledge somebody wrote down is
  RAG; knowledge the agent picked up from experience is memory; a repeatable
  procedure to follow is an agent skill; and reaching out to look something up
  in the world without proprietary code is MCP.

## Concepts

- Agent skills and progressive disclosure
- Runbook encoding and escalation judgment
- Model Context Protocol (MCP) host and server roles
- Tool integration with external systems (logs, metrics)
- Retrieval Augmented Generation and semantic search
- Vector databases and curated document stores
- Agent memory as experience accumulated and written back
- Context window budgeting versus on-demand retrieval

## Relevance to the book

This source is a compact taxonomy for Chapter 04 (Agents & Harnesses) and
Chapter 05 (Context Engineering): it separates procedure (skills), capability
and connectivity (MCP), curated external knowledge (RAG), and experiential
state (memory) as distinct concerns. Keen's warning about dumping everything
into the context window directly supports the book's argument that context
should be assembled deliberately rather than maximized, and his closing rule
of thumb gives readers a quick decision heuristic for choosing among the four.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_X4FVEEegCbk.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
