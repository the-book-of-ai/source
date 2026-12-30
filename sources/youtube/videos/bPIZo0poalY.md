---
video_id: "bPIZo0poalY"
title: "Agent Zero v0.8.3 🤖 The Scheduler!"
channel: "Agent Zero"
speaker: null
published: 2025-05-04
url: "https://www.youtube.com/watch?v=bPIZo0poalY"
duration: "PT9M57S"
topics:
  - scheduled and recurring agent tasks
  - cron, planned, and manual task types
  - tasks as chats
  - external triggering of tasks
---

# Agent Zero v0.8.3 🤖 The Scheduler!

## One-sentence summary

The developer introduces the Agent Zero scheduler, which lets tasks run at
future times, and shows manual and agent-created scheduled tasks, the three
task types (cron, planned, and manual), and how scheduled tasks behave like
chats.

## Key claims

These are the developer's explanations and demonstrations, taken from the
timed transcript.

- **[00:02–01:11]** Before this version, Agent Zero only reacted to user
  messages and lacked a sense of time and the ability to plan future work.
  Examples include regular diagnostics, downloading morning news, preparing
  reports, or operating smart home devices.
- **[01:11–02:42]** Tasks can be created manually in the task scheduler
  settings, with a system prompt, message, name, schedule or specific dates,
  and status, or by asking the agent, which has dedicated tools for the job
  system.
- **[02:42–04:54]** He asks the agent to schedule a task every two minutes to
  check usage and save it to a file. The task waits idle, starts in its own
  chat, completes, and returns to idle until the next run. Tasks can also run
  inside the agent's own thread for simple delayed actions.
- **[04:54–06:10]** The agent can list, modify, and delete tasks. He cautions
  that the scheduler is more complex and smaller models may struggle; GPT and
  Claude models worked in his testing, depending on model size.
- **[06:10–07:37]** Cron tasks run periodically, planned tasks run at specific
  dates and times without repetition, and manual tasks are prepared but only
  run when triggered by name or ID, or externally through an API endpoint with
  a token. Each task can have system instructions, a user message, and
  attachments.
- **[07:37–09:28]** He recommends talking to the agent rather than using the
  UI, since it knows its environment and tools. He asks for a joke in five
  minutes, which is scheduled as a planned task. MCP support and a new RAG
  tool are announced as coming.

## Concepts

- Scheduled and recurring agent tasks
- Cron, planned, and manual task types
- Tasks as chats
- External triggering of tasks

## Relevance to the book

The video covers scheduling, which lets an agent harness act without a user
message, supporting the agents-and-harnesses discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_bPIZo0poalY.md`](transcripts/transcript_bPIZo0poalY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
