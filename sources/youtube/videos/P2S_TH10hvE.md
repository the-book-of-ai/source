---
video_id: "P2S_TH10hvE"
title: "Agent Zero 🤖 Vision & Multitasking"
channel: "Agent Zero"
speaker: null
published: 2025-04-01
url: "https://www.youtube.com/watch?v=P2S_TH10hvE"
duration: "PT4M31S"
topics:
  - vision attachments in context
  - visual tokens and image compression
  - context window management
  - terminal sessions
---

# Agent Zero 🤖 Vision & Multitasking

## One-sentence summary

The developer previews two features going into Agent Zero's testing branch:
vision, where images are compressed and added to the context window, and
terminal multitasking through multiple sessions.

## Key claims

These are the developer's explanations and demonstrations, taken from the
timed transcript.

- **[00:02–00:56]** If the model supports vision, as Gemini, Claude, and GPT
  models do, it can be enabled in settings and the agent can use a vision tool
  to load image information into context. He asks it to explain three images
  and calls the descriptions pretty accurate.
- **[00:56–02:10]** Images are sent directly to the API and counted as visual
  tokens, estimated from image size. History shows a placeholder for base64
  image data. The agent decides whether to use vision; images are compressed
  to save tokens and bandwidth, and like other history are summarized over
  time and discarded when no longer relevant.
- **[02:10–03:30]** Context management changed substantially to support vision
  attachments, so he expects some bugs, though it seemed stable enough for
  testing. With terminal multitasking, the agent runs an infinite counting
  loop in one session, runs `date` in another, and returns to the first.
- **[03:30–04:19]** This helps run a server in one session while developing in
  another, and may benefit the Kali-based hacking edition, avoiding multiple
  agents. The changes go to the testing branch, available with the testing
  Docker tag, before later moving to the main branch.

## Concepts

- Vision attachments in context
- Visual tokens and image compression
- Context window management
- Terminal sessions

## Relevance to the book

The video covers how image attachments are managed in an agent's context and
how terminal sessions enable parallel work, supporting Chapters 03 and 04.

## Transcript

The full transcript is
[`transcripts/transcript_P2S_TH10hvE.md`](transcripts/transcript_P2S_TH10hvE.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
