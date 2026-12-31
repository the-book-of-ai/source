---
video_id: "ekrOZf_eOJM"
title: "You Asked About AI: Agents, Hacking & LLMs"
channel: "IBM Technology"
speaker: "David Levy"
published: 2026-02-17
url: "https://www.youtube.com/watch?v=ekrOZf_eOJM"
duration: "PT10M24S"
topics:
  - local LLMs
  - Ollama
  - inference serving
  - MCP
  - agent-to-agent protocols
  - AI-assisted hacking
---

# You Asked About AI: Agents, Hacking & LLMs

## One-sentence summary

David Levy answers viewer questions on AI-assisted hacking, creative
generation, running models locally, why Ollama suits prototyping but not
production, and how APIs, MCP, and A2A divide the agent tooling stack.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:49–02:44]** Levy cites an Anthropic paper describing a nation-state
  attack that used Claude Code, a CLI coding agent, to find and exploit
  vulnerabilities. He relays Jen Easterly's framing that this is less a
  cybersecurity problem than a software quality problem, with coding agents
  acting as the ultimate tool for exposing low-quality code.
- **[02:44–03:47]** He argues AI produces a "democratization of hacking":
  agents are not hard to write, so less-skilled bad actors can spin up
  autonomous agents that scan for vulnerabilities, write exploit code, and run
  attacks around the clock. He expects the contest to shift from human versus
  human to AI defense versus AI offense.
- **[03:47–05:14]** On creative writing he says he mostly uses Copilot for work
  emails, but a music-generation model genuinely surprised him with its melody
  and songwriting choices even though instrumentation and vocals were weaker.
  He leaves open whether probabilistic models are truly creative or just very
  good at remixing patterns.
- **[05:14–06:33]** Machine learning can be run locally: he runs models at home
  on a server with an RTX 3090 and a newly purchased RTX 5090, and describes
  Ollama as "Docker for LLMs" with a library of popular models such as Llama,
  Mistral, DeepSeek, and Qwen. He claims 7B, 13B, and even 70B models are
  doable locally, while 400B-parameter models are not.
- **[06:33–07:25]** Ollama is his "gold standard for local development" and
  prototyping, but he would not use it in production because it mostly queues
  requests one by one and would likely choke if 50 people hit a public site at
  once. For production he recommends an industrial-grade inference engine
  (he calls it "VLM") built for continuous batching that can serve hundreds of
  concurrent users.
- **[07:25–08:41]** He frames the stack as API, MCP, then A2A. APIs are the
  reliable but rigid foundation requiring custom code per tool. MCP, Anthropic's
  Model Context Protocol now open-sourced to the Linux Foundation, is "a USB for
  AI tools" — he claims thousands of MCP servers appeared within a week, letting
  agents plug into Google Drive, Slack, or Postgres without glue code.
- **[08:41–09:32]** A2A (Agent2Agent) is agent talking to agent rather than
  agent talking to a tool server: agents can negotiate and form their own
  workflows without a human in the middle. His suggested exercise is to write a
  simple Express or FastAPI server with one or two endpoints, wrap it in an MCP
  server, write a couple of agents from boilerplate, and connect them with A2A.
- **[09:32–10:00]** He argues you learn more in an afternoon of building this
  stack than in a week of reading documentation.

## Concepts

- Local LLM inference and consumer GPU hardware
- Ollama as a local model runtime
- Production inference engines and continuous batching
- Model Context Protocol (MCP) as a tool-connection standard
- Agent2Agent (A2A) agent-to-agent communication
- AI-assisted vulnerability discovery
- Democratization of offensive security with agents
- AI creativity versus pattern remixing

## Relevance to the book

This source maps cleanly onto three chapters. The local-model discussion and
the Ollama-versus-production-inference distinction support Chapter 03's
treatment of running models locally and the gap between prototyping and
serving. The API/MCP/A2A breakdown is a compact framing of tool interfaces and
agent-to-agent orchestration for Chapter 04. The hacking segment, including the
software-quality framing and the shift to AI-versus-AI offense, feeds Chapter
06's security and governance material.

## Transcript

The full transcript is
[`transcripts/transcript_ekrOZf_eOJM.md`](transcripts/transcript_ekrOZf_eOJM.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
