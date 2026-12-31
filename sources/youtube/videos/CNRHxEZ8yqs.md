---
video_id: "CNRHxEZ8yqs"
title: "You've never seen AI Agent like THIS"
channel: "Agent Zero"
speaker: null
published: 2026-04-21
url: "https://www.youtube.com/watch?v=CNRHxEZ8yqs"
duration: "PT16M15S"
topics:
  - browser-resident agents
  - agent-generated user interfaces
  - plain-text execution loops and token efficiency
  - prompt caching and transient context
---

# You've never seen AI Agent like THIS

## One-sentence summary

Jan presents Space Agent, a free and open-source agent that runs entirely in
the browser's JavaScript runtime and builds and edits interface "spaces" on
the fly, with a plain-text execution loop, web browsing, modules and skills,
per-user Git history for "time travel," and sharing.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript. Efficiency and speed claims are his and have not been
independently verified.

- **[00:02–01:23]** Space Agent, like Agent Zero, is free and open source. It
  differs in that the agent lives in the front end and executes in the
  browser's JavaScript runtime. He mentions security and privacy benefits,
  including inference in the browser with WebGPU.
- **[01:23–02:33]** Spaces let the agent modify its runtime, drawing widgets
  such as dashboards, news, weather, or games. The agent writes a renderer
  function once per widget, and widgets persist on an infinite grid across
  page refreshes.
- **[02:33–04:26]** The agent works like a chatbot and can be dragged or
  hidden. It creates an analog clock in a new space, then adds clocks for
  other time zones as new widgets rather than editing the original, which he
  accepts as valid because he did not ask it to edit.
- **[04:26–07:05]** He says the agent uses no tool calling or structured
  output: it replies in plain text, and JavaScript after a two-token marker
  executes in the browser. Results come back in YAML rather than JSON to save
  tokens. He reports that the whole clock session used about 16,000 tokens, of
  which almost 9,000 were the system prompt.
- **[07:05–10:09]** The agent browses the web, accepting cookies, searching,
  and finding the oldest Agent Zero release, version 0.2. The user can
  interact with the browser, for example to solve a captcha or log in. He says
  the browsing added about 6,000 tokens because the parsed page is placed at
  the end of the prompt after the last caching breakpoint.
- **[10:09–11:55]** The agent lives in a virtual file system, and everything,
  including the core, is a module that can be added or removed, even by the
  agent. Capabilities live in skills files. Local in-browser inference works
  but needs a strong GPU. Changes can be scoped to a user's home folder or
  shared through group folders with read or write access.
- **[11:55–13:34]** Each user or group folder gets a Git repository, so
  changes can be undone by traveling back in time. An admin mode with a static
  half-screen allows browsing files, talking to the agent, and time travel
  even if the page breaks.
- **[13:34–16:11]** It can be tried in the browser with a guest account, which
  he says is deleted after a few days of disuse, installed as a native app for
  macOS, Linux, and Windows, or self-hosted with a thin Node.js backend that
  serves files and manages accounts. Spaces can be shared as a zip or a share
  link that opens in a sandbox.

## Concepts

- Browser-resident agents
- Agent-generated user interfaces
- Plain-text execution loops and token efficiency
- Prompt caching and transient context
- Skills and modules
- Git-backed undo and multi-user scoping

## Relevance to the book

Space Agent is a variant of the agent harness that runs in the browser and
generates its own interface, with attention to token cost and caching. It
supports the agents-and-harnesses discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_CNRHxEZ8yqs.md`](transcripts/transcript_CNRHxEZ8yqs.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
