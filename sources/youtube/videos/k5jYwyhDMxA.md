---
video_id: "k5jYwyhDMxA"
title: "5 AI Agent Terms You Need to Know"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-06-23
url: "https://www.youtube.com/watch?v=k5jYwyhDMxA"
duration: "PT11M7S"
topics:
  - agentic AI
  - agents.md
  - agent skills
  - MCP
  - agent-to-agent
  - subagents
---

# 5 AI Agent Terms You Need to Know

## One-sentence summary

Martin Keen walks through five terms that describe how frontier AI agents
actually work — agents.md and agent skills inside the agent, MCP and A2A for
reaching outward, and subagents for work that doesn't fit in one context
window.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:28–00:58]** A large language model by itself is only a conversational
  partner; what turns it into an agent is the instruction layer wrapped around
  the model, which Keen introduces as the first term, agents.md.
- **[00:58–01:54]** agents.md is a markdown text file at the root of a project
  that the agent reads whenever it starts work there. It tells the agent which
  commands to run for tests, which coding conventions the codebase uses, and
  how a PR title should be formatted, and the agent executes those commands
  when contextually relevant — for example running the test command before
  committing.
- **[01:54–02:50]** agents.md files can be nested, with files closer to the
  working directory overriding earlier ones because they appear later. Keen
  says agents.md was introduced by OpenAI and later contributed to the agentic
  AI foundation under the Linux Foundation, and notes that some agents use a
  different filename — Claude, for example, uses Claude.md — for more or less
  the same idea.
- **[02:50–04:12]** Agent skills address knowledge the agent only needs
  sometimes and that isn't project specific. A skill is a folder containing a
  skill.md file with metadata including a description that tells the agent when
  to invoke it, plus whatever scripts or resources the task needs; if the
  user's request doesn't match the description, the skill sits out of the way
  without consuming context. Keen describes agent skills as another open
  standard supported by multiple agent platforms, and contrasts the two:
  agents.md is how a specific project works, while a skill tells the agent how
  to do a specific kind of task.
- **[04:42–06:11]** Without a standard, every agent would need a custom
  connector for every external API, database, developer tool, or SaaS platform
  it touches. MCP — Model Context Protocol — is an open protocol for
  connecting AI applications to tools, data sources, and workflows, and an MCP
  server wraps a tool or data source in a standard interface that any
  MCP-speaking agent can talk to, with the server handling the underlying API.
  Keen says MCP started at Anthropic and is now governed under the AAIF at the
  Linux Foundation, with broad industry support.
- **[06:11–07:58]** A2A, or agent-to-agent, is an open protocol for agents
  talking to other agents. In Keen's procurement-and-finance example, each
  agent publishes an agent card describing what it does and how to talk to it,
  and other agents read that card to figure out how to delegate work — the
  procurement agent finds the finance agent's card and hands off the contract
  for approval. Keen says A2A comes from Google and is now also an open
  standard under the Linux Foundation.
- **[07:58–09:47]** Subagents address tasks too big for one context window,
  such as reviewing a codebase with thousands of files, or work that is
  embarrassingly parallel, such as 20 independent checks that would be 20 times
  faster run at once. A subagent is a child agent the main agent spawns to do
  a specific piece of work; each runs in its own fresh context window, does its
  job, and returns a result — for example reading 500 files and handing back a
  summary so the main agent's context stays clean.
- **[09:47–10:39]** Keen notes that subagents differ from the other four terms
  because they are a common pattern in modern agent systems without a formal
  standard document behind them, though the concept shows up almost identically
  everywhere: a parent agent spawns one or more child agents, the child gets
  the context, does the work, returns a result, and the parent carries on with
  its context intact. He summarizes the five as agents.md and agent skills
  shaping behavior inside the agent, MCP and A2A reaching outward to tools and
  other agents, and subagents handling work that doesn't fit into one context.

## Concepts

- Instruction layer versus the underlying model
- agents.md as an agent-facing README, with nested override semantics
- Agent skills and skill.md with description-based invocation
- Progressive context loading to protect the context window
- MCP servers as a standard interface over tools and data sources
- Agent cards and agent-to-agent delegation (A2A)
- Subagents, fresh context windows, and parallel fan-out
- Open standards under the Linux Foundation / AAIF

## Relevance to the book

This source maps directly onto Chapter 04 (Agents & Harnesses), where the
instruction layer, agents.md, and skills are the concrete artifacts that make a
model into an agent, and onto Chapter 05 (Building a Stack / Context
Engineering), where MCP, A2A, and subagents are the mechanisms for reaching
outside the agent and for managing context limits. It is also a useful
terminology anchor for the glossary appendix, since Keen explicitly separates
the four terms backed by open standards from subagents, which he describes as a
widely repeated pattern without a formal standard document.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_k5jYwyhDMxA.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
