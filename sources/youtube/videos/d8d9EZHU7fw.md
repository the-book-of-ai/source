---
video_id: "d8d9EZHU7fw"
title: "Securing AI Agents with Zero Trust"
channel: "IBM Technology"
speaker: "Jeff Crume"
published: 2026-02-10
url: "https://www.youtube.com/watch?v=d8d9EZHU7fw"
duration: "PT13M32S"
topics:
  - zero trust
  - AI agents
  - non-human identities
  - prompt injection
  - AI security
  - agent governance
---

# Securing AI Agents with Zero Trust

## One-sentence summary

Jeff Crume argues that agentic AI expands the attack surface through autonomous actions, tools, credentials, and non-human identities, and that zero trust principles—verification, least privilege, assumption of breach, and continuous oversight—should be applied to secure agent systems.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:54]** Agentic AI systems can call APIs, use tools, move data, make purchases, and create sub-agents, and each new capability adds attack surface. Crume argues that zero trust's "never trust, always verify" principle should be repurposed for this environment despite the term's marketing hype.
- **[00:54–02:41]** Zero trust means trusting only after verification, replacing "just in case" access with just-in-time access, preserving least privilege, moving from perimeter controls to pervasive controls, and designing under an assumption of breach.
- **[02:41–04:26]** Traditional zero trust still applies to users, devices, data, and networks: identity and access management, strong authentication, device integrity checks, encryption, data-flow controls, and network micro-segmentation.
- **[04:26–06:14]** Agentic environments add software actors using non-human identities, potentially many per agent. Crume says these identities need at least as much control and visibility as human users, and that tools, training data, preference data, and context must be secured and checked against the original user's intent.
- **[06:14–07:55]** An agentic system senses input, reasons with policies and preferences, then takes actions through APIs, tools, data movement, or sub-agents using credentials. Crume identifies direct prompt injection, poisoning of policies or models, compromised interfaces such as MCP calls, attacks on services and data sources, and credential theft or privilege escalation as threat points.
- **[07:55–09:21]** Crume recommends unique credentials for every agent, user, and sub-agent; centralized storage and access control for non-human identities; just-in-time privilege; and dynamic credential vaulting instead of embedding passwords or API keys in code.
- **[09:21–11:08]** He proposes a tool registry of vetted APIs, databases, and data sources, plus an AI firewall or AI gateway to inspect inputs and outputs for prompt injection, improper tool calls, and data leakage.
- **[11:08–12:44]** He calls for immutable logs for traceability, scanning across networks, endpoints, and AI models, and human oversight mechanisms including a kill switch, throttles, and canary deployments. He concludes that agentic AI multiplies both power and risk, so zero trust provides guardrails for keeping autonomy aligned with intent.

## Concepts

- Zero trust
- Verify then trust
- Just-in-time access and least privilege
- Assumption of breach
- Non-human identities
- Agent credential vaulting
- Prompt injection
- Tool registry and vetted APIs
- AI firewall or AI gateway
- Immutable audit logs
- Human-in-the-loop controls
- Kill switch, throttling, and canary deployments

## Relevance to the book

This source directly supports Chapter 06 and later security, governance, and production discussions by framing agent security around identity, least privilege, credential management, tool vetting, inspection, auditability, and human oversight. It also connects to Chapter 04's treatment of agent harnesses and tool interfaces, since MCP calls, APIs, credentials, and sub-agents are presented as both capabilities and attack surfaces.

## Transcript

The full transcript is
[`transcripts/transcript_d8d9EZHU7fw.md`](transcripts/transcript_d8d9EZHU7fw.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
