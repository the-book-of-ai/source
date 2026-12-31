---
video_id: "xz00BbW1z6M"
title: "What is Langflow? Build AI Workflows with Python, Gen AI, & MCP Tools"
channel: "IBM Technology"
speaker: "David Jones-Gilardi"
published: 2026-01-12
url: "https://www.youtube.com/watch?v=xz00BbW1z6M"
duration: "PT6M17S"
topics:
  - Langflow
  - visual AI workflows
  - agentic RAG
  - MCP tools
  - model-agnostic orchestration
  - low-code agents
---

# What is Langflow? Build AI Workflows with Python, Gen AI, & MCP Tools

## One-sentence summary

David Jones-Gilardi presents Langflow as an open-source, Python-backed visual studio for building agentic RAG, generative AI, and MCP workflows with drag-and-drop components, while retaining programmatic API access and custom-code extensibility.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:43]** Application developers face choices between code-driven and UI-driven approaches, vendor-specific versus open paths, and whether to use observability tools or MCP. Langflow is positioned for quickly building and iterating on AI applications.
- **[00:43–01:33]** Langflow is described as an open-source visual studio for building agentic RAG and generative AI workflows in a drag-and-drop, low-code/no-code way. It is model- and vector-store-agnostic, with support for dozens of providers, including local models.
- **[01:33–01:59]** Everything is Python under the hood, so components can be edited, custom components can be added for unsupported providers, and the open-source code can be inspected, modified, or contributed back.
- **[01:59–02:52]** Langflow uses a node-based architecture with input, output, and agent components. Node colors denote component types, and clicking a node reveals its type and filters the interface to compatible components.
- **[02:52–03:46]** An agent component lets the user choose a model and provider, including local models, or swap in another model component. For agentic use, the connected model needs tool support.
- **[03:46–04:37]** A playground allows testing an agent before connecting it to an application. Most components have a tool mode, and an agent can auto-discover a connected tool's purpose and when to use it.
- **[04:37–05:29]** Langflow has native MCP support for adding MCP tools to flows and exposing flows as MCP tools. Every flow also has API access for execution, passing and streaming data, receiving responses, and adjusting component parameters.
- **[05:29]** More complex flows can combine database access, agents, conditional logic, and structured output so agents conform to application requirements more deterministically; the speaker argues the visual representation helps explain such flows.

## Concepts

- Visual workflow builder
- Agentic RAG
- Model- and vector-store-agnostic orchestration
- Node-based component architecture
- Tool mode and tool auto-discovery
- MCP tools and MCP-exposed flows
- Flow APIs and programmatic control
- Structured output and conditional logic

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses and tool integration, and Chapter 05's treatment of building an AI stack. It also illustrates Chapter 03's local-model option through Langflow's model-agnostic component model, while showing how visual orchestration can coexist with Python extensibility and API-level control.

## Transcript

The full transcript is
[`transcripts/transcript_xz00BbW1z6M.md`](transcripts/transcript_xz00BbW1z6M.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
