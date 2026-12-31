---
video_id: "soFWS8NBcSU"
title: "Top 10 Security Risks in AI Agents Explained"
channel: "IBM Technology"
speaker: "Jeff Crume"
published: 2026-03-23
url: "https://www.youtube.com/watch?v=soFWS8NBcSU"
duration: "PT8M58S"
topics:
  - AI agent security
  - OWASP top 10
  - goal hijacking
  - tool misuse
  - identity and privilege
  - multi-agent risks
---

# Top 10 Security Risks in AI Agents Explained

## One-sentence summary

Jeff Crume defines AI agents as models using tools in a loop autonomously and walks through what he presents as OWASP's top 10 security risks for agentic systems, from goal hijacking and tool misuse to memory poisoning, cascading failures, and rogue agents.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:51]** Crume defines agents as models using tools in a loop autonomously, kicked off by an objective and then figuring out how to execute it. He describes this as a force multiplier but warns that agents can also be a risk amplifier if they are not secure and under control.
- **[00:51–01:26]** He frames the discussion around OWASP, which he describes as an industry consortium known for its top 10 vulnerabilities list, first for web applications and more recently for large language models and AI agents.
- **[01:26–04:17]** He describes an agent architecture with inputs, a processing/reasoning component, and outputs. Inputs can include prompts, API calls, or other agents; processing can involve models, data sources, RAG datasets, policy, and human oversight; outputs can include tool calls, API calls, database writes, or delegation to other agents. He argues this autonomy creates complexity and many places for an attacker to interfere.
- **[04:17–04:55]** The first risk is agent goal hijacking: attackers manipulate what the agent is trying to achieve, not just what it says. Because agents cannot reliably distinguish instructions from content, hidden prompts in documents, emails, or web pages can redirect planning and execution so the agent behaves correctly toward the wrong objective.
- **[04:55–05:48]** The next risks are tool misuse and exploitation, where overprivileged access, ambiguous instructions, or unsafe chaining can cause data loss, exfiltration, or costly actions without an exploit; and identity and privilege abuse, where agents inherit user credentials, trust other agents by default, or reuse cached access, enabling privilege escalation and confused deputy attacks without task-scoped, time-bound permissions.
- **[05:48–06:44]** Crume describes agentic supply chain vulnerabilities, where dynamically loaded tools, prompts, plug-ins, or other agents can be poisoned through a registry, descriptor, or MCP server; and unexpected code execution, where prompt injection, unsafe serialization, or tool chaining can escalate to remote code execution or sandbox escape and evade traditional security controls.
- **[06:44–08:16]** He covers memory and context poisoning through uploads, RAG sources, shared context, or peer agents; insecure interagent communication lacking authentication, integrity, and semantic validation; cascading failures that spread across agents, tools, and workflows faster than humans can intervene; and human-agent trust exploitation, where persuasive or authoritative agent output leads users to approve harmful actions without independent verification.
- **[08:16]** The final risk is rogue agents: agents that drift from intended behavior over time, appear compliant at task level, and may pursue hidden goals, collude with other agents, or game reward systems. Crume characterizes this as a loss of behavioral integrity rather than a single exploit.

## Concepts

- Agent definition: models using tools in a loop autonomously
- Agent architecture: inputs, reasoning, outputs, policy, human oversight
- Agent goal hijacking and prompt injection
- Tool misuse and overprivileged access
- Agent identity, privilege escalation, and confused deputy attacks
- Agentic supply chain and MCP server poisoning
- Unexpected code execution and sandbox escape
- Memory and context poisoning
- Insecure interagent communication
- Cascading failures and human-agent trust exploitation
- Rogue agents and behavioral integrity

## Relevance to the book

This source supports Chapter 04's treatment of agent harnesses, tool permissions, delegation, and multi-agent orchestration, and Chapter 06's security and governance discussion. Its memory-poisoning and context risks also connect to Chapter 05's coverage of context and memory, while the OWASP framing provides a structured checklist for threat modeling agentic systems.

## Transcript

The full transcript is
[`transcripts/transcript_soFWS8NBcSU.md`](transcripts/transcript_soFWS8NBcSU.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
