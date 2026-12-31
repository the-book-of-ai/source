---
video_id: "-dq5PkLdAZ0"
title: "Spynel - manage ALL of your AI work with one chat."
channel: "Agent Zero"
speaker: null
published: 2026-09-14
url: "https://www.youtube.com/watch?v=-dq5PkLdAZ0"
duration: "PT15M1S"
topics:
  - orchestrating existing coding harnesses
  - file-based task management with markdown
  - developer and reviewer agent loops
  - heartbeat monitoring of stale tasks
---

# Spynel - manage ALL of your AI work with one chat.

## One-sentence summary

The developer introduces Spynel, a small open-source program with no AI of its
own that sits on top of an installed coding harness and lets one person manage
many agent tasks from a single chat, in the terminal or over Telegram or
WhatsApp, with markdown task files moving through development and review.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript. The automatic captions spell Spynel as "Spinal".

- **[00:02–01:18]** Spynel is presented as a free, open-source tool the
  developer built to get more from coding agents, especially on the go. Its
  three principles are "one human, one chat," "infinite leverage," and
  maintaining quality through a development and review cycle. It contains no
  AI; it detects an installed coding harness such as Codex, Agent Zero, Claude
  Code, Pi Agent, or OpenCode and uses it as the agent.
- **[01:18–02:50]** Messages from a local terminal, Telegram, or WhatsApp are
  forwarded to the harness with instructions that it is running inside Spynel,
  and the harness's reply is sent back through the same channel. The harness
  keeps its existing configuration, skills, MCP servers, and instructions.
- **[02:50–03:59]** A main chat agent is told not to do heavy work. Real work
  becomes a markdown file with front matter in a to-do folder. An internal
  loop starts a harness session for a developer agent, which writes updates
  into the file and moves it to a review folder, where a review agent checks
  it and either returns it to to-do or moves it to done.
- **[03:59–05:26]** A heartbeat agent runs on a configurable interval, looks
  for broken or stale tasks, and can escalate an unanswered question to
  Telegram.
- **[05:26–07:11]** Because the main agent does no heavy work, it always
  responds, can report status from the task files, and can store persistent
  instructions. It can delegate to many sub-agents, and goals can spawn many
  tasks. Review can be configured always off, skipped for trivial tasks, or
  always on.
- **[07:11–10:06]** The terminal app supports themes and a text editor, and
  Telegram and WhatsApp support slash commands. Installation is via npm or an
  install script; he says it is a Go binary installed in about 2 seconds.
  Initialization creates a hidden folder, either once for a whole workspace or
  per project. Settings include the harness, custom ACP endpoints, model and
  reasoning overrides, review policy, and auto-start on boot. He says he
  installs it on every server he manages and reaches them through a Telegram
  bot.
- **[10:06–12:43]** From Telegram he sends a voice message asking for a simple
  terminal Tetris game. The first voice message may take longer because Spynel
  downloads an open-source speech-to-text model. He distinguishes tasks
  (persistent markdown files) from jobs (an agent currently executing
  something).
- **[12:43–14:19]** A goal lets agents create tasks themselves until the goal
  is met; he mentions recurring security assessments as an example but does
  not demonstrate it. Telegram and WhatsApp setup is guided, with WhatsApp
  using a QR code. The Tetris task finishes and he calls the result simple but
  functional.

## Concepts

- Orchestrating existing coding harnesses
- File-based task management with markdown
- Developer and reviewer agent loops
- Heartbeat monitoring of stale tasks
- Messaging channels for remote agent access
- Goals versus tasks

## Relevance to the book

Spynel is an orchestration layer over coding-agent harnesses, with a
review loop and remote messaging. It supports the agents-and-harnesses
discussion in Chapter 04 and the working-stack discussion in Chapter 05.

## Transcript

The full transcript is
[`transcripts/transcript_-dq5PkLdAZ0.md`](transcripts/transcript_-dq5PkLdAZ0.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
