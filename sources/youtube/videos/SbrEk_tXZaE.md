---
video_id: "SbrEk_tXZaE"
title: "Why AI Agents Break Zero Trust at the Last Mile"
channel: "IBM Technology"
speaker: "Grant Miller"
published: 2026-05-17
url: "https://www.youtube.com/watch?v=SbrEk_tXZaE"
duration: "PT13M14S"
topics:
  - AI agents
  - zero trust
  - identity and delegation
  - access control
  - credential management
  - agent security
---

# Why AI Agents Break Zero Trust at the Last Mile

## One-sentence summary

Grant Miller describes the agentic last-mile identity problem—the gap between an AI agent's reasoning and its integration with legacy enterprise systems—and argues that identity, context, and delegation must be validated through policy and a credential vault to preserve zero trust.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:53]** Miller defines the agentic last-mile identity problem as the gap between an AI agent's high-level reasoning and its ability to reliably integrate and execute in fragmented real-world systems, which creates security risks. He compares it to internet providers building fast trunk lines but struggling to connect them to older homes.
- **[01:23–02:54]** He describes an agentic system as a user interacting through a chat or AI-enabled application with an agent and LLM, which may call an MCP server and then connect to processes or data. The emerging agentic side is being built now, while the last mile consists of enterprise systems that were not designed for agents.
- **[02:54–04:42]** At the last mile, backend systems often use API keys or shared credentials that contain no information about the user, so the system loses verification of who initiated the prompt. Miller says the specific intent—such as changing a password or data—is also lost.
- **[04:42–06:12]** He argues that context and delegation are lost as well: the backend does not know the environment or systems involved, nor that an agent is acting on behalf of a user. Leaving this unguarded, he says, breaks zero trust.
- **[06:12–07:40]** Miller claims that missing context and intent allow agents to chain tools together through traditional connections, and that the system becomes a target for attackers. He gives the example of a rogue agent connecting to MCP, claiming to be a good agent, and requesting access to backend processes and data.
- **[07:40–09:09]** To address the problem, he says identity, context, and delegation must be validated at the last mile. He proposes using attribute-based access control and policy-based access control on legacy systems, incorporating attributes such as the environment and the subject or user.
- **[09:09–11:04]** Miller proposes connecting the last mile through a vault that stores and controls operations, validates identity, delegation, and incoming claims, and applies policy. The vault can issue short-term rotating credentials instead of long-lived API keys or shared credentials.
- **[11:04–12:41]** He describes the vault as an abstraction layer bridging the agentic world and legacy backend systems. He also proposes collecting telemetry on user and agent interactions so policies and the vault can deny or narrow permissions and remove access.

## Concepts

- Agentic last-mile identity problem
- Zero trust
- Identity, context, and delegation
- Attribute-based and policy-based access control
- Credential vault and short-lived credentials
- Tool chaining and rogue agents
- Telemetry-driven permission narrowing

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses, tool access, and delegation, and Chapter 06's treatment of security, governance, and production controls. It is especially useful for explaining why agent identity and delegated authority must be preserved when agents call legacy systems through tools or MCP servers.

## Transcript

The full transcript is
[`transcripts/transcript_SbrEk_tXZaE.md`](transcripts/transcript_SbrEk_tXZaE.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
