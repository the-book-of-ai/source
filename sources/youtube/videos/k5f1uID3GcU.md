---
video_id: "k5f1uID3GcU"
title: "MCP Is Getting Its Biggest Update Ever (No One's Ready)"
channel: "Kai"
speaker: null
published: 2026-07-25
url: "https://www.youtube.com/watch?v=k5f1uID3GcU"
duration: "PT7M51S"
topics:
  - mcp
  - stateless transport
  - authorization
  - agent tooling
---

# MCP Is Getting Its Biggest Update Ever (No One's Ready)

## One-sentence summary

Kai argues that MCP's July 28 rewrite removes its stateful handshake and session ID so servers can deploy like ordinary web services, but the complexity moves to server authors who must manage state handles securely. The larger unresolved problem, he says, is fragmented client authorization, so MCP's durability depends less on the transport change than on whether clients and servers actually converge and adopt it.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:03–00:35]** The July 28 release is presented as MCP's biggest rewrite in 16 months: the handshake and session ID disappear, three original features are deprecated, and it sits under a base the speaker cites as 110 million SDK downloads a month.
- **[00:35–01:09]** Original MCP was stateful: every request after the handshake had to reach the machine holding that session, forcing sticky load balancing, Redis clusters for protocol state, gateways that inspect JSON bodies, and ruling out serverless deployment.
- **[01:56–02:29]** In the new design every request carries the protocol version, client identity, and capabilities, so any instance can serve any call; multi-step state can round-trip through the client as a sealed blob, like a signed cookie.
- **[02:29–03:58]** State did not vanish, it moved: servers holding live transactions, cursors, or login sessions must mint handles, store what they point to, and verify the caller on every return, because a language model relaying a handle can drop, mangle, or replay another user's handle.
- **[03:58–05:10]** Authorization, not sessions, is server authors' top complaint: clients diverge (bring-your-own bearer token, client-run OAuth, rejected or required machine-to-machine credentials, an old spec revision in VS Code), and MCP mandates OAuth 2.1, which the speaker notes is still an unfinished draft; the release hardens auth in six proposals but does not unify it.
- **[05:10–05:59]** Two weeks before release, a probe of the official registry found 4,356 reachable remote servers and only one ready for the new spec, even as enterprise use inside Salesforce, Jira, Snowflake, and HR systems is, in the co-creator's framing, where real usage lives.
- **[05:59–06:37]** The context-bloat complaint was fixed at the client layer by loading tools on demand (after Claude Code once spent 22% of a 200k window on tool definitions), and abandoning MCP for skills or CLI tools still follows MCP's own roadmap of letting the model write code that calls tools.
- **[06:37–07:10]** For maintainers the checklist is short: stop string-matching error code -32002 (it becomes -32602), pass the new MCP routing headers through proxies, send a strict JSON content type, and rely on old-version negotiation plus a 12-month floor for deprecated features.

## Concepts

- Stateful vs stateless protocol transport
- Session IDs, sticky sessions, and serverless deployment
- State handles relayed through the client/model
- Handle authorization and replay risk
- OAuth 2.1 fragmentation across clients
- Protocol-layer vs client-layer fixes (tool loading, context bloat)

## Relevance to the book

Directly supports Chapter 04's treatment of MCP as agent tooling infrastructure, especially transport design, tool-definition context costs, and the security requirement to authorize state handles on every call. It also fits Chapter 05's practical stack guidance on proxies, headers, and migration checklists when building on MCP.

## Transcript

The full transcript is
[`transcripts/transcript_k5f1uID3GcU.md`](transcripts/transcript_k5f1uID3GcU.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
