---
video_id: "a6ScblkHEx4"
title: "Agent Zero Now Works Where YOU Work: CLI Connector"
channel: "Agent Zero"
speaker: null
published: 2026-04-16
url: "https://www.youtube.com/watch?v=a6ScblkHEx4"
duration: "PT5M34S"
topics:
  - terminal clients for agents
  - remote agent instances acting on local files
  - directory-scoped access
  - read-only mode and code execution toggles
---

# Agent Zero Now Works Where YOU Work: CLI Connector

## One-sentence summary

A walkthrough of the Agent Zero CLI connector introduced with version 1.9,
which connects a terminal on a local machine to a local or remote Agent Zero
instance and lets that instance read and edit files in the directory where the
CLI was started.

## Key claims

These are the presenter's demonstrations, taken from the timed transcript.

- **[00:02–00:30]** Version 1.9 adds a built-in plugin that lets external
  connectors connect to an Agent Zero instance, and the first connector is the
  CLI connector. A running instance is needed, locally or on a VPS.
- **[00:30–01:11]** The connector bridges a hosted instance, for example on a
  VPS, with the local environment, giving it tools to read and edit files in
  the current working directory, including outside a Docker-mounted volume or
  on another machine. It is installed with a script from the Agent Zero
  website, and the instance must be version 1.9 or newer.
- **[01:11–02:47]** After installing on a Mac, typing `AO` in a folder starts
  the connector, which looks for local running instances. He enters his VPS
  address manually, logs in because authentication is enabled, and chooses to
  remember the host, noting that credentials can be left unsaved on someone
  else's computer.
- **[02:47–04:00]** Asked what it sees in the current working directory, the
  remote agent lists the local files through the bridged tools. Access is
  scoped to the directory where `AO` was run. The terminal UI has slash
  commands for projects, chats, new conversations, and compacting, and
  function keys for nudging, opening chats, toggling read-only mode and code
  execution, and clearing.
- **[04:00–05:11]** He says the CLI is a separate repository and can be
  updated on its own schedule, and that the underlying websocket configuration
  allows other connectors or custom UI apps to connect to a remote instance.
  A request to create a file fails while in read-only mode and succeeds after
  he switches to read and write.

## Concepts

- Terminal clients for agents
- Remote agent instances acting on local files
- Directory-scoped access
- Read-only mode and code execution toggles

## Relevance to the book

The video shows a terminal front end that lets a remotely hosted agent work on
local project files with scoped permissions, relevant to the harness
discussion in Chapter 04 and the working stack in Chapter 05.

## Transcript

The full transcript is
[`transcripts/transcript_a6ScblkHEx4.md`](transcripts/transcript_a6ScblkHEx4.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
