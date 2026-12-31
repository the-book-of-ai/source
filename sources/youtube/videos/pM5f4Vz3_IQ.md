---
video_id: "pM5f4Vz3_IQ"
title: "Agent Zero 🤖 MCP!"
channel: "Agent Zero"
speaker: null
published: 2025-06-06
url: "https://www.youtube.com/watch?v=pM5f4Vz3_IQ"
duration: "PT9M24S"
topics:
  - model context protocol
  - mcp clients and servers
  - tool descriptions in the system prompt
  - persistent versus ad hoc agent chats
---

# Agent Zero 🤖 MCP!

## One-sentence summary

The developer introduces Model Context Protocol support in Agent Zero, both
for using external MCP servers as tools and for exposing Agent Zero itself as
an MCP server to applications such as Windsurf, including remote access
through a password-protected tunnel.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript.

- **[00:02–00:52]** MCP, described as Anthropic's standard protocol for AI
  agents to use third-party tools, lets Agent Zero use many MCP tools by
  importing their configuration, and lets other AI applications use Agent
  Zero. He says Agent Zero often does not need MCP because it can write code
  and install software, such as using git in Linux, but dedicated MCP tools
  help with complex services.
- **[00:52–02:17]** The MCP tab has external MCP servers and the Agent Zero
  MCP server. External servers are defined in a JSON configuration like those
  used by other applications. He adds the fetch MCP server, which installs
  automatically.
- **[02:17–03:56]** Servers can be disabled without removing their config,
  given custom descriptions, and given timeouts. With several servers, some
  connect, some are disabled, and Perplexity fails because he omitted its API
  key, which the log shows; after adding the key it connects.
- **[03:56–05:29]** The agent uses an MCP tool like a regular tool. MCP tool
  descriptions and input schemas appear at the end of the system prompt. Many
  MCP servers run through npx or uvx without prior installation, some are
  remote, and Agent Zero can help install complex ones inside its Docker
  container, where local MCP servers run.
- **[05:29–07:14]** To expose Agent Zero, he enables its MCP server and copies
  the connection example into Windsurf. Windsurf asks Agent Zero for a joke
  and receives the reply. A persistent chat keeps context in Agent Zero's
  history, while an ad hoc message removes the chat afterwards.
- **[07:14–08:40]** The MCP server runs on the same URL and port as the web
  UI. For internet access, the built-in tunnel gives a public HTTPS URL; he
  warns to set a login and password first. The MCP URL contains a token
  derived from the username and password, so changing them invalidates
  previous MCP URLs.

## Concepts

- Model Context Protocol
- MCP clients and servers
- Tool descriptions in the system prompt
- Persistent versus ad hoc agent chats
- Securing exposed agent endpoints

## Relevance to the book

The video shows an agent harness both consuming and exposing MCP tools, and
how remote access is protected, supporting the agents-and-harnesses discussion
in Chapter 04 and supporting tools in Chapter 06.

## Transcript

The full transcript is
[`transcripts/transcript_pM5f4Vz3_IQ.md`](transcripts/transcript_pM5f4Vz3_IQ.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
