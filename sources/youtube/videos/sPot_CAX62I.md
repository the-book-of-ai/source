---
video_id: "sPot_CAX62I"
title: "Agent Zero 🤖 v0.9.2 - Kokoro!"
channel: "Agent Zero"
speaker: null
published: 2025-07-21
url: "https://www.youtube.com/watch?v=sPot_CAX62I"
duration: "PT8M12S"
topics:
  - text-to-speech in agent interfaces
  - streaming speech synthesis
  - speech-to-text with whisper
  - attachment synchronization
---

# Agent Zero 🤖 v0.9.2 - Kokoro!

## One-sentence summary

The developer presents Agent Zero version 0.9.2, which adds speech output
using the Kokoro text-to-speech model, improves voice input with Whisper, and
redesigns attachments, and previews per-agent tools and configurable model
providers for the next version.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript. The captions render Kokoro as "kakoro" or "cakoro".

- **[00:03–00:47]** Version 0.9.2 lets the agent talk using the Kokoro
  text-to-speech model and improves attachments. He notes the GitHub and
  Docker Hub repositories moved to a new organization namespace.
- **[00:47–02:35]** Kokoro has 82 million parameters and is included in the
  prebuilt Docker image, so speech works after enabling it in the sidebar. The
  agent speaks the headlines of the current task and the final response, and
  skips tables and long code blocks, saying a table or code is attached.
- **[02:35–03:57]** Speech lets users follow progress without watching. The
  streaming system chunks and synthesizes text piece by piece, so speech can
  start before the full message is generated.
- **[03:57–05:38]** For voice input, users can choose the audio device and the
  size of the Whisper model used for transcription, which is built into the
  container and downloaded automatically. The microphone button shows status.
  The agent is told when a message was transcribed and may contain errors, so
  it does not ask for clarification over obvious transcription mistakes.
  Because speech is processed on the backend, it works from a phone without
  extra load on the device, and both models run on CPU, though they add memory
  load.
- **[05:38–06:34]** Attachments look better, open in an image viewer, and are
  synchronized between devices because they are uploaded to the backend. He
  shows the agent creating a password-protected zip of attached files.
- **[06:34–07:35]** He previews a rework of subordinate agents so each has its
  own folder with specialized tools and extensions, enabling context
  injection, and moving predefined model providers into a config file, which
  will allow adding Venice AI, a community proposal.

## Concepts

- Text-to-speech in agent interfaces
- Streaming speech synthesis
- Speech-to-text with Whisper
- Attachment synchronization
- Specialized subordinate agents

## Relevance to the book

The video shows voice input and output added to an agent harness and plans
for more specialized subordinate agents, relating to the agents-and-harnesses
discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_sPot_CAX62I.md`](transcripts/transcript_sPot_CAX62I.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
