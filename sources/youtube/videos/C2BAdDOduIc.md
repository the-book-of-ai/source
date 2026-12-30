---
video_id: "C2BAdDOduIc"
title: "Agent Zero 🤖 v0.9.4 - connectivity & UI"
channel: "Agent Zero"
speaker: null
published: 2025-08-18
url: "https://www.youtube.com/watch?v=C2BAdDOduIc"
duration: "PT11M18S"
topics:
  - external apis for agents
  - mcp transports
  - agent-to-agent protocol
  - notifications from agents
---

# Agent Zero 🤖 v0.9.4 - connectivity & UI

## One-sentence summary

The developer walks through Agent Zero version 0.9.4, covering external API
endpoints, streamable HTTP for its MCP server, agent-to-agent protocol support
as server and client, a notification system, a local terminal interface, rate
limiting for the browser model, delayed memory recall, and UI improvements.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript.

- **[00:03–00:56]** Version 0.9.4 focuses on connectivity, UI, and user
  experience. He points to the GitHub page, website, community platform for
  improvement proposals, and weekly community calls.
- **[00:56–01:45]** New external API endpoints let other applications use
  Agent Zero, supporting sending messages, starting, continuing, and resetting
  chats, and attachments. They are protected by an API key derived from the
  web UI username and password, which regenerates when those change. The same
  authentication is used for MCP and A2A, with the token in the URL.
- **[01:45–03:37]** The MCP server exposed by Agent Zero now supports
  streamable HTTP as well as server-sent events; he shows Windsurf getting a
  response from Agent Zero. Agent Zero implements the agent-to-agent protocol
  as both server and client, with a native tool to call other A2A agents, and
  he has it call itself on localhost.
- **[03:37–04:32]** A notification system can be triggered by the front end,
  back end, or the agent, and missed notifications can be reviewed. He
  suggests future event handlers such as emails on errors.
- **[04:32–05:13]** Previously Agent Zero connected to its terminal over SSH
  even locally, and some users had disconnect problems. A new local terminal
  interface in Python connects directly to the bash process and is the default
  for fresh instances, with SSH still available. In a development environment,
  the local interface runs commands on the host machine, which he does not
  recommend but says can help debugging.
- **[05:13–06:29]** A rate limiter is integrated into the model interfaces, so
  Agent Zero waits instead of hitting provider limits, which helps with free
  models. It already applied to chat and utility models and now also to the
  browser model in browser-use.
- **[06:29–08:01]** Memory recall before responding can take several seconds,
  especially with local utility models. A delayed auto-recall option lets the
  agent respond first and receive memories on the next turn, while still
  allowing manual memory searches. The agent is told that memory is delayed.
  It is off by default.
- **[08:01–09:30]** UI changes include smarter autoscrolling and copy and play
  buttons on messages, including text-to-speech.
- **[09:30–11:02]** Multiple API keys for one provider can be entered
  comma-separated and are rotated each request. A QR code appears next to
  public tunnel URLs from Cloudflare or Serveo for opening on a phone. Large
  file downloads are streamed with progress shown.

## Concepts

- External APIs for agents
- MCP transports
- Agent-to-agent protocol
- Notifications from agents
- Local terminal interfaces
- Rate limiting
- Delayed memory recall
- API key rotation

## Relevance to the book

The video covers how an agent harness connects to other applications and
agents and manages latency and provider limits, supporting the
agents-and-harnesses discussion in Chapter 04 and supporting tools in
Chapter 06.

## Transcript

The full transcript is
[`transcripts/transcript_C2BAdDOduIc.md`](transcripts/transcript_C2BAdDOduIc.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
