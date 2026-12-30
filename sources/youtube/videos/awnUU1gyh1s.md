---
video_id: "awnUU1gyh1s"
title: "Agent Zero 🤖 v0.8 - Voice mode"
channel: "Agent Zero"
speaker: null
published: 2024-12-10
url: "https://www.youtube.com/watch?v=awnUU1gyh1s"
duration: "PT6M6S"
topics:
  - speech-to-text and text-to-speech
  - local whisper models
  - browser speech synthesis
  - voice activity and silence detection
---

# Agent Zero 🤖 v0.8 - Voice mode

## One-sentence summary

The developer demonstrates voice mode in Agent Zero version 0.8: browser-based
text-to-speech for agent responses and local Whisper speech-to-text for the
user's voice input.

## Key claims

These are the developer's explanations and demonstrations, taken from the
timed transcript.

- **[00:03–00:52]** Speech can be enabled in UI preferences, so each agent
  response is read aloud. The voice sounds robotic because it uses the
  browser's standard speech interface rather than an AI model. It depends on
  the browser and operating system, is fast and low latency, and works on
  mobile.
- **[00:52–02:29]** A microphone button changes color by state: hearing,
  recording, waiting for a pause, or sending. He asks for a joke and gets a
  spoken answer. A stop-speech button can interrupt long responses, and the
  microphone can stay on for a continuing conversation. He notes one
  transcription was not completely precise.
- **[02:29–04:06]** Speech-to-text uses OpenAI Whisper models downloaded into
  the Docker container and run locally, with model size chosen by preference.
  He gives the base model as 74 million parameters, about 1 GB of VRAM, and
  seven times faster than large, and the small model as four times faster and
  about 2 GB. Larger models are more precise but slower and use more memory.
- **[04:06–05:45]** Silence threshold and duration before sending can be set,
  similar to earlier voice chat that sends after a pause, and a language can
  be selected. Output voice configuration is planned later. He says the
  Whisper models are open source and run locally, so no OpenAI API key is
  needed and no data is sent to OpenAI; the only transmission is between the
  browser and the container.

## Concepts

- Speech-to-text and text-to-speech
- Local Whisper models
- Browser speech synthesis
- Voice activity and silence detection

## Relevance to the book

The video covers local speech models and browser-based voice output as
interfaces to an agent, relating to running models locally in Chapter 03 and
agent interfaces in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_awnUU1gyh1s.md`](transcripts/transcript_awnUU1gyh1s.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
