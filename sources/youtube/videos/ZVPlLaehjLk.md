---
video_id: "ZVPlLaehjLk"
title: "Agentic AI Frameworks Explained: Workflows, Multi-Agent, & Production"
channel: "IBM Technology"
speaker: "Meenakshi Kodati"
published: 2026-07-09
url: "https://www.youtube.com/watch?v=ZVPlLaehjLk"
duration: "PT11M53S"
topics:
  - agentic AI frameworks
  - multi-agent systems
  - orchestration
  - LangChain
  - CrewAI
  - prototyping
---

# Agentic AI Frameworks Explained: Workflows, Multi-Agent, & Production

## One-sentence summary

Meenakshi Kodati argues that the choice of agentic AI framework should follow
from the type of system being built, and sorts the landscape into five
categories — linear workflows, autonomous multi-agent systems, role-based
systems, production orchestration, and rapid prototyping — each with
representative frameworks.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:24–00:57]** Kodati says the framework question can only be answered
  after deciding which type of agentic AI system you want to build, and she
  frames the video around five common categories of agentic projects, each with
  an example and a list of suited frameworks.
- **[00:57–01:57]** She defines an agentic framework as a toolkit of building
  blocks for building agentic systems, illustrated by an agent that extracts
  sales data from a database, analyzes it, runs calculations, and generates a
  report. Unlike a chatbot that answers a question, an agentic system plans,
  acts, and iterates, and that coordination burden is why a framework is
  needed.
- **[01:57–02:58]** She describes the predefined capabilities these frameworks
  supply — predefined architectures, integration and monitoring tools, task
  management, and communication protocols — and notes that the available
  frameworks are not all competing for the same tasks but are optimized for
  different kinds of agentic systems.
- **[03:21–04:47]** Linear workflows progress step by step in a predictable
  sequence, such as a customer support agent that searches a knowledge base,
  crafts a response, and opens a support ticket. She names LangChain for
  multi-step sequences, LlamaIndex for data-retrieval- and indexing-heavy
  applications, and LangGraph for more complex setups.
- **[05:17–06:43]** Autonomous agentic systems are given a goal and figure out
  how to accomplish it, typically with multiple agents collaborating on
  open-ended problems — her example is a coding assistant with planner, coder,
  and reviewer agents. She names AutoGen, experimental setups like BabyAGI, and
  CrewAI as fitting this scenario.
- **[06:43–08:16]** Role-based systems are also multi-agent, but each agent
  operates within the constraints of a defined role description; her example is
  a content pipeline of researcher, writer, and editor agents. She names CrewAI
  as a good fit, AutoGen with added structure, and niche frameworks such as
  ChatDev for software development tasks.
- **[08:16–09:50]** Production orchestration systems are where AI moves out of
  experimentation into real-world systems requiring deep integration with APIs,
  databases, and business workflows, illustrated by an AI operations agent that
  detects alerts, searches documentation, runs automation scripts, and sends
  summaries. She names Agent Framework (described as a combination of Semantic
  Kernel and AutoGen) and LangGraph for well-structured, multilayered
  applications.
- **[09:50–11:41]** Rapid prototyping tools target quick validation of ideas
  rather than a perfect architecture, offering a graphical canvas where
  components, models, and workflows can be dragged and connected; she names
  LangFlow and Flowise. She closes by advising against asking which framework
  is best and instead asking what kind of system you are building —
  predictable flows, exploratory autonomous agents, teamwork, production, or
  idea testing.

## Concepts

- Agentic AI framework as a toolkit of building blocks
- Planning, acting, and iterating versus single-turn chatbot interaction
- Predefined architectures, integration, monitoring, task management, and communication protocols
- Linear workflows and predictable step sequences
- Autonomous multi-agent systems for open-ended goals
- Role-based agents with bounded role descriptions
- Production orchestration and integration with APIs, databases, and business workflows
- Rapid prototyping via graphical canvas tools

## Relevance to the book

This source is a direct fit for Chapter 04 (Agents & Harnesses), where the
distinction between a predictable workflow and an autonomous agent loop is
central, and it supplies a taxonomy for comparing harnesses rather than
ranking them. It also supports Chapter 05 by tying framework choice to
evaluation and production concerns — integration with existing systems,
monitoring, and task management — and by treating prototyping tools as a
separate category from production orchestration.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_ZVPlLaehjLk.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
