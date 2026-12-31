---
video_id: "INswon-oa3A"
title: "Chat with Agent Zero on Telegram, here's how"
channel: "Agent Zero"
speaker: null
published: 2026-03-06
url: "https://www.youtube.com/watch?v=INswon-oa3A"
duration: "PT8M35S"
topics:
  - agent apis as integration backends
  - skills created by the agent
  - persisting customizations in the user directory
  - scheduled tasks and mcp connections
---

# Chat with Agent Zero on Telegram, here's how

## One-sentence summary

Before Agent Zero had plugins, the presenter had Agent Zero build a Telegram
notification skill and a standalone Telegram bot that talks to Agent Zero
through its API, and uses them for a daily Linear ticket report and two-way
chat.

## Key claims

These are the presenter's claims and demonstrations, taken from the timed
transcript. The captions often render Agent Zero as "Agency Zero".

- **[00:01–00:50]** He expects plugins soon, which would make a Telegram
  plugin a one-click install, but shares his earlier approach as an example of
  integrating through the send-message API and using Agent Zero as a backend.
  The first layer is a Telegram notify skill that he asked Agent Zero to
  create, with the bot token stored in secrets.
- **[01:14–02:01]** He uses Kimi K2, which he describes as cheap enough to use
  all day on free credits and capable, though it usually needs a couple of
  iterations. The skill was first created in the AO skills folder, and he had
  it moved to the user skills folder so it survives updates.
- **[02:01–02:51]** After a restart to load the token, messages worked, but
  the first attempt had tried to send a message to the bot rather than as the
  bot. He asked the agent to clarify the skill so other agents would get it
  right on the first try.
- **[02:51–04:41]** He uses the skill in a daily scheduled task, created by
  chatting with Agent Zero, that reviews his Linear tickets and sends a
  morning report of what is new, urgent, in review, or blocked. To connect the
  Linear MCP server he passed an authorization header with a personal access
  token, because the browser-based sign-in did not work for him.
- **[04:41–06:18]** He had Agent Zero research Telegram bots in Python and
  build a standalone bot in a Docker container on the same VPS, calling Agent
  Zero through its API rather than modifying Agent Zero. For multiple users,
  unknown senders receive a verification code that he approves on the VPS. He
  had it delegate implementation to backend developer and QA subordinate
  agents, and stopped it to reduce the scope to a single chat in one project.
- **[06:18–07:54]** Long tasks caused the API endpoint to time out; he asked
  for the bot to wait until Agent Zero returns or errors, which he says was
  fixed on the first try. A Telegram message shows a processing notice, and
  the reply arrives after Agent Zero finishes.
- **[07:54–08:30]** He published the bot and the notify skill in a public
  repository with a Docker Compose example, and suggests giving the repository
  link to Agent Zero to install the skill or explain setup.

## Concepts

- Agent APIs as integration backends
- Skills created by the agent
- Persisting customizations in the user directory
- Scheduled tasks and MCP connections
- Allow-listing users of a messaging bot
- Subordinate agents for implementation

## Relevance to the book

The video shows an agent extending itself with a skill and being driven from
an external messaging bot through its API, relevant to the harness discussion
in Chapter 04 and supporting tools in Chapter 06.

## Transcript

The full transcript is
[`transcripts/transcript_INswon-oa3A.md`](transcripts/transcript_INswon-oa3A.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
