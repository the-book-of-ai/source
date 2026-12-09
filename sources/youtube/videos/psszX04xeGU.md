---
video_id: "psszX04xeGU"
title: "MCP vs REST vs A2A How AI Agents Actually Talk"
channel: "Kai"
speaker: null
published: 2026-07-15
url: "https://www.youtube.com/watch?v=psszX04xeGU"
duration: "PT8M28S"
topics:
  - mcp
  - rest
  - a2a
  - agent protocols
---

# MCP vs REST vs A2A How AI Agents Actually Talk

## One-sentence summary

Kai argues "REST vs MCP vs A2A" is a fake fight: REST connects programs to programs, MCP connects an agent to its tools, and A2A connects an agent to other agents, so they stack rather than compete, and most builders today need only REST underneath plus MCP.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:17]** Three protocols rose in the same 18 months, which makes them look like competitors, but using the analogy of a brilliant new hire who knows nothing about your company, each protocol solves a different part of making that hire productive.
- **[01:17–02:13]** REST is the postal system: a request to an address and a response back, in use for about 20 years and indifferent to whether a language model is involved; hand-writing a translator from an AI to each REST API (inventory, calendar, email, CRM, Slack) creates the M×N problem of M models times N tools.
- **[02:13–03:22]** MCP (Model Context Protocol), from Anthropic in November 2024, standardizes the shape of "here's a tool, here's what it does, here's how to call it," turning M×N back into M+N because any MCP-speaking agent can use any MCP-speaking tool.
- **[03:22–04:39]** MCP rides on JSON-RPC 2.0 over stdio locally or HTTP remotely, and an MCP server is often a thin wrapper making REST calls behind it; within a year it reached tens of thousands of servers and adoption by OpenAI, Microsoft, and Google, and Anthropic handed it to a Linux Foundation fund in December 2025.
- **[04:39–05:57]** A2A (agent-to-agent), from Google on April 9, 2025, handles delegating work to a specialist agent via a published agent card at `/.well-known/agent-card` describing identity, skills, endpoint, and auth; Google donated it to the Linux Foundation in June 2025 and it has drawn 150+ organizations.
- **[05:57–07:11]** A2A drew credible "stalled" criticism by September 2025 because most multi-agent systems were one agent plus tools; the speaker says the 2026 picture is healthier but A2A only earns its keep when multiple independent agents from different vendors must coordinate.
- **[07:11–08:27]** The practical order is: REST is the ground you always use, learn MCP when you want tools without handwritten translators (where the speaker says 90% of people should stop), and reach for A2A only when one agent genuinely needs another — "REST gave them the mail room, MCP gave them the keys, A2A gave them colleagues."

## Concepts

- M×N vs M+N integration cost
- MCP tool cards and JSON-RPC 2.0
- A2A agent cards and discovery
- Protocol layering: REST under MCP and A2A
- Standards governance via foundation donation
- Adopting a protocol when the specific pain appears

## Relevance to the book

Core material for Chapter 04's coverage of agent tool use and multi-agent communication, and for Chapter 05's stack-building advice on when MCP is sufficient and when A2A is premature.

## Transcript

The full transcript is
[`transcripts/transcript_psszX04xeGU.md`](transcripts/transcript_psszX04xeGU.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
