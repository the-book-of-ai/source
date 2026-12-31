---
video_id: "BMDFPOyezH4"
title: "A2A vs MCP: AI Agent Communication Explained"
channel: "IBM Technology"
speaker: "Martin Keen and Anna Gutowska"
published: 2026-03-02
url: "https://www.youtube.com/watch?v=BMDFPOyezH4"
duration: "PT11M45S"
topics:
  - agent interoperability
  - A2A protocol
  - Model Context Protocol
  - multi-agent orchestration
  - tool integration
  - JSON-RPC
---

# A2A vs MCP: AI Agent Communication Explained

## One-sentence summary

Martin Keen and Anna Gutowska explain that A2A standardizes agent-to-agent communication while MCP standardizes an agent's access to tools and data, and argue the two protocols are complementary rather than competing.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[00:00–00:42]** The speakers frame isolated agents and custom integrations to data stores and code bases as the problem that protocols such as A2A and MCP are meant to address.
- **[00:42–02:30]** Anna Gutowska describes A2A as an open agent-to-agent protocol for multi-agent orchestration across vendors and frameworks, using agent cards to advertise capabilities; she says A2A is not intended for direct database access.
- **[02:30–04:22]** She claims A2A exchanges are modality agnostic and can carry images, files, and structured data, and that A2A runs over HTTP with JSON-RPC 2.0 payloads so it can use existing web infrastructure.
- **[04:51–05:55]** She says A2A supports server-sent events for streaming progress on long-running jobs, while Martin Keen introduces MCP as the protocol for a single agent's access to external data and tools.
- **[05:55–07:51]** Keen argues MCP avoids rewriting integrations when models or tools change, and describes an MCP host running the agent and an MCP server presenting a uniform interface to resources.
- **[07:51–09:39]** He lists MCP primitives—tools, resources, and prompts—and says MCP uses JSON-RPC with standard input/output for local servers and HTTP with streaming for remote servers, allowing an MCP server to be reused across compatible hosts.
- **[09:39–10:37]** He notes pre-built MCP servers for file systems, Slack, GitHub, and databases, and the speakers sketch a retail example where an inventory agent uses MCP for databases and A2A to notify an order agent and external supplier agents.
- **[10:37–11:25]** The speakers conclude that A2A handles agent-to-agent communication and MCP handles agent-to-tool and agent-to-data communication, making the protocols complementary.

## Concepts

- Agent2Agent (A2A) protocol
- Model Context Protocol (MCP)
- Agent cards and capability discovery
- JSON-RPC 2.0
- Server-sent events
- MCP host, server, and primitives
- Tools, resources, and prompts
- Agent interoperability

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses, tool interfaces, and multi-agent orchestration, and Chapter 05's treatment of building a stack from interoperable components. It gives a clear distinction between agent-to-agent protocols and agent-to-tool/data protocols.

## Transcript

The full transcript is
[`transcripts/transcript_BMDFPOyezH4.md`](transcripts/transcript_BMDFPOyezH4.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
