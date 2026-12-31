---
video_id: "BedAaB1RKgE"
title: "MCP vs ADK: How Modern AI Agents Connect and Work Together"
channel: "IBM Technology"
speaker: "Cedric Clyburn and Anna Gutowska"
published: 2026-05-18
url: "https://www.youtube.com/watch?v=BedAaB1RKgE"
duration: "PT14M11S"
topics:
  - AI agents
  - Model Context Protocol
  - Agent Development Kit
  - tool integration
  - agent orchestration
  - multi-agent systems
---

# MCP vs ADK: How Modern AI Agents Connect and Work Together

## One-sentence summary

Cedric Clyburn and Anna Gutowska explain that MCP standardizes how agents connect to external tools and data, while ADK provides a Python framework for structuring, orchestrating, and debugging agents, and argue that the two are complementary rather than competing.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[01:15–02:09]** MCP is described as an open standard created by Anthropic that addresses connectivity: giving an LLM access to APIs, databases, and files in a clean, reusable way. ADK, from Google, addresses the separate problem of building, structuring, and orchestrating agents, including multiple agents working together.
- **[02:49–04:02]** Before MCP, accessing databases, web content, or files required custom integration code each time. MCP standardizes the interface between an MCP host or agent and MCP servers, using JSON-RPC messages; local servers use standard input/output, while remote servers use HTTP with streaming support and authentication tokens.
- **[04:36–05:29]** An MCP server is described as a wrapper around a tool that can be written once and reused by any MCP-compatible client. MCP has three main primitives: tools, resources, and prompts. Because integrations are not rebuilt for each model, the same MCP server can be reused when swapping models.
- **[06:28–07:59]** ADK is described as an open-source Python framework for building AI agents with software-like structure. Its core building blocks are agents, tools, memory, events, and runners. An ADK agent is a defined execution unit with a model, instructions, allowed tools, and a controlled reasoning loop; ADK supports LLM-driven agents, deterministic workflow agents such as sequential, parallel, and loop agents, and custom agents.
- **[07:59–09:30]** In ADK, a runner receives a user query and passes it to the agent; the agent yields tool-call requests or state changes back to the runner, which processes them before the agent continues. The speakers say this suspension-and-yield loop makes debugging and tracing easier than ad hoc agent code. ADK also distinguishes short-term session state from long-term memory, and lets agents use tools to run code, call APIs, or use other agents as tools.
- **[10:02–10:56]** ADK is presented as suited to multi-agent systems where a root orchestrator delegates subtasks to specialized sub-agents such as research, writing, and validation agents. Workflow agents can hard-code sequential, parallel, or loop structure when order matters, which the speakers associate with reliability. ADK is also described as supporting multiple model backends.
- **[11:25–12:43]** In a coding-assistant example, ADK is assigned the agent's logic, memory, tool use, reasoning, retries, planning, orchestration, and guardrails. MCP is assigned standardized access to external resources such as the repository, test runner, and issue tracker. The speakers summarize this as ADK defining what the agent should do and MCP defining how it communicates with the world.
- **[13:06–13:32]** The speakers conclude that MCP solves connectivity and ADK solves orchestration; they are complementary rather than competitors. The practical question is not which one to use, but which problem is being solved.

## Concepts

- Model Context Protocol (MCP)
- Agent Development Kit (ADK)
- MCP hosts, clients, and servers
- JSON-RPC and transport options
- MCP tools, resources, and prompts
- Agent runners and execution loops
- Session state versus long-term memory
- LLM-driven versus deterministic workflow agents
- Multi-agent orchestration and sub-agents
- Tool integration versus agent orchestration

## Relevance to the book

This source directly supports Chapter 04's treatment of agents and harnesses by separating the connectivity layer from the orchestration and execution layer. It is also useful for Chapter 05's discussion of context, memory, evaluations, and building a stack: ADK's runner loop, session state, long-term memory, deterministic workflows, and guardrails illustrate how a harness can make agent behavior more testable and traceable, while MCP illustrates standardized tool access across model backends.

## Transcript

The full transcript is
[`transcripts/transcript_BedAaB1RKgE.md`](transcripts/transcript_BedAaB1RKgE.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
