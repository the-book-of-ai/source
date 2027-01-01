---
video_id: "UMYtqHptYvA"
title: "Guide to Architect Secure AI Agents: Best Practices for Safety"
channel: "IBM Technology"
speaker: "Jeff Crume"
published: 2026-02-19
url: "https://www.youtube.com/watch?v=UMYtqHptYvA"
duration: "PT13M44S"
topics:
  - AI agent security
  - prompt injection
  - RBAC
  - DevSecOps
  - MCP
  - AI governance
---

# Guide to Architect Secure AI Agents: Best Practices for Safety

## One-sentence summary

Jeff Crume walks through an IBM and Anthropic guide to architecting secure enterprise AI agents with MCP, arguing that autonomous agents need governance, nonhuman identity, least-privilege access, firewalls, monitoring, and human oversight across a DevSecOps lifecycle.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–01:47]** Crume describes agents as systems that perceive context, reason over goals and constraints, and act through tools and services, often autonomously. He says they must be secured, governed, and audited, and introduces an IBM and Anthropic guide to architecting secure enterprise AI agents with MCP. He also frames a shift from deterministic to probabilistic systems, static to adaptive environments, and code-first to evaluation-first development.
- **[02:44–04:13]** He proposes an agent development lifecycle that moves from planning and coding through testing, debugging, deployment, and monitoring, then back to planning. He says DevSecOps inserts security at the beginning, middle, and end so agents are safe, reliable, secure, and aligned with organizational goals.
- **[04:13–05:04]** Crume says agents extend the attack surface through both the AI component and the MCP protocol. He lists excessive access or agency, privilege escalation, data leakage, and prompt injection as threats, calling prompt injection the number-one attack type against large language models.
- **[05:04–06:51]** He warns that a compromised autonomous agent can become an attack amplifier and that agents must not drift out of compliance. He recommends constrained, permissioned, sandboxed operation, describes RBAC as roles-based access control and also as risk-based access control, and lists design principles including acceptable agency, interoperability, secure-by-design, business alignment, risk mitigation, continuous observation, KPIs, least privilege, and human-in-the-loop oversight.
- **[06:51–08:24]** Crume argues security must be designed in rather than bolted on, and that agents should be continuously observed and governed for compliance. He emphasizes the principle of least privilege and says human oversight is where that oversight is implemented.
- **[08:24–10:13]** He describes identity and access management for nonhuman identities, saying agents need unique credentials and logins so misbehavior can be traced to a specific agent. He recommends just-in-time, possibly time-based access, role-based access control, and auditing. He also proposes routing LLM and MCP traffic through an AI firewall, proxy, or gateway that examines policy and looks for prompt injection.
- **[10:13–12:57]** Crume says the same firewall or proxy can inspect MCP calls for data loss prevention and prompt injection. He calls for real-time monitoring of agent actions, tool calls, services, and effects, with alarms for abnormal behavior, plus proactive threat hunting and risk assessment. He also says monitoring should detect configuration drift, model drift, and unexpected access patterns.

## Concepts

- Nonhuman identity and unique agent credentials
- Role-based and risk-based access control
- Just-in-time access and least privilege
- Prompt injection and attack amplification
- MCP as an attack surface
- AI firewall, proxy, or gateway
- Data loss prevention for MCP calls
- DevSecOps agent lifecycle
- Human-in-the-loop oversight
- Threat hunting, monitoring, and drift detection

## Relevance to the book

This source supports Chapter 04's treatment of agent harnesses, tool interfaces, permissions, and execution traces, and Chapter 06's security, governance, and production concerns. Its evaluation-first framing also connects to Chapter 05's emphasis on measuring outcomes rather than only implementation details.

## Transcript

The full transcript is
[`transcripts/transcript_UMYtqHptYvA.md`](transcripts/transcript_UMYtqHptYvA.md).
Cite ranges from the `[mm:ss]` prefixes in that file.
