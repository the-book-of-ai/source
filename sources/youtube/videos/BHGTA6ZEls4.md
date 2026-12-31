---
video_id: "BHGTA6ZEls4"
title: "5 Ways to Connect AI Agents to Tools: From APIs to MCP"
channel: "IBM Technology"
speaker: "Grant Miller"
published: 2026-08-16
url: "https://www.youtube.com/watch?v=BHGTA6ZEls4"
duration: "PT11M28S"
topics:
  - agent tool integration
  - MCP
  - OAuth and token exchange
  - credential vaults
  - agent identity
  - security architecture
---

# 5 Ways to Connect AI Agents to Tools: From APIs to MCP

## One-sentence summary

Grant Miller counts down five patterns for connecting AI agents to tools —
direct connection, OAuth flows, MCP, token exchange with on-behalf-of
delegation, and a credential vault — arguing that each step adds security,
identity visibility, and observability over the one before it.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:29]** Miller frames the talk as a countdown of the top five
  patterns for connecting agents to tools in enterprise processes, starting at
  number five: a direct connection where a user interacts with an agent that
  connects straight to a tool.
- **[00:29–01:39]** The direct-connection pattern is described as the model
  used early in gen AI and RAG systems, relying on existing mechanisms such as
  API keys and service IDs. Its advantage is that it is straightforward and
  requires little beyond what already exists.
- **[01:39–02:18]** The main drawback of direct connection is that the tool has
  no visibility into the user, because the agent uses its own credentials. He
  says early gen-AI deployments worked around this by limiting access to
  information that was generally public or available to the whole company.
- **[02:18–04:03]** Pattern four keeps the direct connection but adds OAuth
  flows and an identity provider so the user can be authenticated. He notes
  tools such as GitHub, Jira, and Slack have their own OAuth capabilities, and
  cites coding assistants like Claude obtaining and storing an access token
  locally as an example of this pattern.
- **[04:03–05:03]** The drawbacks of the OAuth pattern are impersonation and
  long-lived credentials: the tool sees the user but has no visibility into the
  agent or what the agent is allowed to do, and tokens can be configured to
  live as long as 90 days.
- **[05:03–06:33]** Pattern three inserts MCP (Model Context Protocol) as an
  abstraction layer while keeping the OAuth flow. The benefit he emphasizes is
  that the agent only needs to know how to interact with MCP rather than
  knowing each tool specifically.
- **[07:02–08:55]** Pattern two replaces the OAuth flow with on-behalf-of
  delegation and token exchange. The agent authenticates itself, operates on
  behalf of the user, and the token exchange secures token propagation —
  giving the system visibility into both user and agent, eliminating
  impersonation, and providing what he calls full observability and
  transparency.
- **[09:31–10:39]** The top pattern adds a vault that interacts with MCP: the
  long-term token is stored in a locked-down vault, and the vault issues a
  short-lived credential to MCP for the user, so the agentic flow uses only
  short-lived credentials that limit the impact of interception and replay.

## Concepts

- Direct agent-to-tool connection with API keys and service IDs
- OAuth flows and identity providers for user authentication
- Impersonation and long-lived access tokens
- Model Context Protocol (MCP) as an abstraction layer
- Token exchange and on-behalf-of delegation
- Agent identity and agent authentication
- Credential vaults and short-lived credentials
- Observability and transparency in agentic systems

## Relevance to the book

This source maps directly onto Chapter 04 (Agents & Harnesses) and Chapter 05
(Building a Stack), where tool integration, MCP, and identity are treated as
architectural decisions rather than implementation details. Miller's countdown
gives a graded vocabulary — direct connection, OAuth, MCP, token exchange,
vault — for discussing the trade-offs between simplicity, user-level
authorization, agent identity, and credential lifetime in local-first and
enterprise agent stacks.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_BHGTA6ZEls4.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
