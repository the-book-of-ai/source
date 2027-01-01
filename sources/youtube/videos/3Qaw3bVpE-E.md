---
video_id: "3Qaw3bVpE-E"
title: "Agent Zero 🤖 Hacking edition + updates"
channel: "Agent Zero"
speaker: null
published: 2025-05-27
url: "https://www.youtube.com/watch?v=3Qaw3bVpE-E"
duration: "PT5M53S"
topics:
  - terminal stall and timeout handling
  - terminal sessions and multitasking
  - context-aware memory recall
  - behavior adjustment through memory
---

# Agent Zero 🤖 Hacking edition + updates

## One-sentence summary

The developer summarizes an Agent Zero update that brings the Kali
Linux-based hacking edition up to date with the main edition, and covers a
more stable code execution tool, terminal multitasking, more precise memory
recall, a browser reset fix, a dedicated search tool, and updated default
models.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript.

- **[00:03–01:13]** The hacking edition, a branch for cybersecurity tasks
  based on Kali Linux with adjusted prompts and preinstalled software, is now
  up to date with the main edition and can use newer tools such as vision and
  the scheduler.
- **[01:13–02:35]** The code execution tool, used for the Linux terminal,
  Python, and NodeJS, gained stall and timeout checks and detection of
  terminal end sequences. After 15 seconds of terminal inactivity, control
  returns to the agent with a system message saying the process is still
  running, so it can wait or kill it. Control also returns faster when a
  command finishes, and long installations are more stable.
- **[02:35–03:23]** The hacking edition gains terminal multitasking, so the
  agent can run long processes such as servers in one session and work in
  another. Memory recall now includes more conversational context in the
  database query, improving results for vague follow-up questions.
- **[03:23–04:12]** A browser agent reset fix lets the supervising agent reset
  a hung browser agent. Search now has a dedicated tool, faster than going
  through the knowledge tool, which is being reworked.
- **[04:12–05:48]** A behavior adjustment tool bug was fixed, so an
  instruction such as how to address the user persists into new chats.
  Automatic chat renaming now happens quickly in the background. Default
  models for new users are GPT 4.1 with vision, and GPT 4.1 nano for the
  utility model. MCP support as client and server is announced as coming.

## Concepts

- Terminal stall and timeout handling
- Terminal sessions and multitasking
- Context-aware memory recall
- Behavior adjustment through memory
- Cybersecurity-oriented agent editions

## Relevance to the book

The video covers how a harness manages long-running terminal commands and
memory recall, supporting the agents-and-harnesses discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_3Qaw3bVpE-E.md`](transcripts/transcript_3Qaw3bVpE-E.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
