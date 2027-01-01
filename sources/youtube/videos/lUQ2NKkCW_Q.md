---
video_id: "lUQ2NKkCW_Q"
title: "Agentic Trust: Securing AI Interactions with Tokens & Delegation"
channel: "IBM Technology"
speaker: "Grant Miller"
published: 2026-04-04
url: "https://www.youtube.com/watch?v=lUQ2NKkCW_Q"
duration: "PT12M50S"
topics:
  - agentic AI security
  - agent identity
  - delegation
  - token exchange
  - least privilege
  - credential management
---

# Agentic Trust: Securing AI Interactions with Tokens & Delegation

## One-sentence summary

Grant Miller walks through a typical agentic AI flow and argues that trust requires authenticated agent identities, user-to-agent delegation, token exchange with scoped permissions at each hop, and temporary credentials for the final connection to tools.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:57–02:28]** A typical agentic flow runs from a user through a chat interface and orchestrator to one or more agents, then through MCP servers to tools and data. LLMs may participate at several points, and an identity provider authenticates the user and issues a token that can be propagated through the flow.
- **[02:57–04:23]** Credential replay is a major risk: a token may be sent to an LLM and extracted through prompt engineering, or intercepted in a man-in-the-middle attack when communication or credential storage is not secure.
- **[04:23–05:26]** Miller recommends TLS or mTLS across the communication flow, encrypting stored credentials, and avoiding passing identity information to the LLM because the model does not need it to understand the task.
- **[05:26–06:57]** Rogue agents can spoof the identities of legitimate agents and request access to tools. Authenticating agents through an identity provider and validating them at multiple points, including agent-to-agent communication and MCP connections, helps establish which agents are legitimate.
- **[06:57–08:22]** To prevent an agent from merely asserting that it acts for a user, delegation should produce a combined token containing the user as subject and the agent as actor. The identity provider, rather than the agent, validates and provides that relationship.
- **[08:22–09:59]** Tokens should be exchanged at each node and hop so trust is validated for each segment of the flow. Scopes should be restricted to what the current prompt and tool connection require, addressing overpermissioning by users or agents.
- **[10:27–11:24]** The last mile between an MCP server and a tool may use an API or other mechanism outside the established flow. Miller recommends a secure vault that manages tool credentials and supplies the MCP server with a temporary credential rather than having it store long-lived credentials.
- **[11:56–12:22]** Miller summarizes the approach as trusting identities and authentication, enforcing authorization through scopes and least privilege, validating delegation between user and agent, and securely propagating information through the agentic flow and back to the prompt result.

## Concepts

- Agentic AI trust and security
- Verifiable agent identities
- Credential replay and prompt-based token extraction
- Man-in-the-middle attacks and TLS/mTLS
- Rogue agents and identity spoofing
- User-to-agent delegation
- Combined subject-and-actor tokens
- Token exchange and scoped permissions
- Least privilege and overpermissioning
- Secure vaults and temporary tool credentials
- MCP server-to-tool last mile

## Relevance to the book

This source directly supports Chapter 06's security and governance material by mapping identity, authentication, delegation, authorization, and credential handling onto an agentic architecture. It also connects to Chapter 04's treatment of agents, orchestration, MCP, and tool use, showing where trust boundaries and least-privilege controls need to be placed in an agent harness.

## Transcript

The full transcript is
[`transcripts/transcript_lUQ2NKkCW_Q.md`](transcripts/transcript_lUQ2NKkCW_Q.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
