---
video_id: "kOD9rMhn4f4"
title: "How far are we from \"Her\"?"
channel: "Julia Turc"
speaker: "Julia Turc; Neil Zeghidour"
published: 2026-07-24
url: "https://www.youtube.com/watch?v=kOD9rMhn4f4"
duration: "PT21M29S"
topics:
  - voice AI
  - full duplex
  - Moshi
  - speech models
  - cascaded pipelines
---

# How far are we from "Her"?

## One-sentence summary

Julia Turc, with clips from Kyutai founder Neil Zeghidour, explains how
voice assistants moved from cascaded pipelines to end-to-end and then
full-duplex models such as Moshi, and why cascades remain the practical
choice for now.

## Key claims

These are the speaker's claims, taken from the timed transcript, including
interview clips with Neil Zeghidour. Names in the automatic captions are
often misspelled; spellings here follow the video description and title.
Performance figures are as stated in the video.
- **[00:03–01:25]** She frames the video around the 2013 film Her and recent
  launches such as OpenAI's GPT Live and Thinking Machines' interaction
  models, and introduces Zeghidour, whose nonprofit lab Kyutai built the
  first full-duplex assistant.
- **[01:25–04:03]** ChatGPT's standard voice mode is a cascade: voice
  activity detection decides when the user stops, speech recognition
  transcribes, a text LLM responds, and text-to-speech reads it out.
  Acoustics are lost in transcription, and latency accumulates; she says
  predecessors took multiple seconds, versus a little over 200 milliseconds
  for humans.
- **[04:03–05:39]** Advanced voice mode uses GPT-4o, an end-to-end omnimodal
  model that keeps the acoustics and brings latency close to human level,
  but it can only speak or listen at one time.
- **[05:39–09:24]** GPT Live handles backchanneling and overlapping speech.
  She says the difference is not mainly scale but modeling conversations as
  continuous, time-based streams rather than alternating turns, which she
  and a quoted Mira Murati clip describe as full duplex, as opposed to
  half-duplex, walkie-talkie-style systems.
- **[09:51–11:20]** Moshi, open-sourced by Kyutai, came two years before GPT
  Live. Zeghidour says the motivation was partly ideological, favoring
  end-to-end learning, and that they only later learned the term full
  duplex. Moshi takes in the user's audio and generates its own in parallel,
  so backchannels need not switch turns.
- **[11:20–14:30]** Predicting raw amplitudes would need at least 24,000
  predictions per second, so audio is split into frames of about 80
  milliseconds. Following AudioLM, Moshi decomposes each frame into one
  semantic and seven acoustic tokens, delaying acoustic tokens so semantics
  come first. It also outputs a text stream, an inner monologue that keeps
  speech tied to language without delaying the audio.
- **[14:30–15:38]** Delaying the text or audio stream turns the same
  architecture into speech-to-text or text-to-speech. She says Moshi was
  trained on about 100 H100 GPUs for about a month, responds faster than the
  average human, and can run on a MacBook when quantized.
- **[15:38–16:56]** Zeghidour explains that Kyutai's later cascade
  framework, Unmute, drew more interest from companies that already had a
  text model and wanted to make it conversational. Turc says end-to-end
  models cannot easily swap in a newer LLM, so cascades are the practical
  choice today.
- **[16:56–19:06]** Tool use is handled by delegating to an asynchronous
  background model while the conversation continues. Moshi RAG emits a
  special token in its inner monologue to request retrieval, fills the wait
  with a rough answer or small talk, and streams the retrieved document in
  as another stream.
- **[19:06–21:07]** Zeghidour expects progress to depend on post-training,
  synthetic in-situ data, and reward models, noting that conversational
  naturalness is hard to measure automatically. He estimates,
  pessimistically, one or two years for end-to-end systems to catch up,
  followed by on-device miniaturization and integration into robots. Turc
  says we are both close to and far from Her, and draws a line at AI
  friendship and love.

## Concepts

- Cascaded versus end-to-end voice assistants
- Half duplex versus full duplex
- Backchanneling and overlapping speech
- Audio tokenization into semantic and acoustic tokens
- Inner monologue text stream
- Background delegation and Moshi RAG
- Conversational evaluation

## Relevance to the book

This source explains the architectures behind real-time voice agents and the
trade-off between modular pipelines and end-to-end models, relevant to how
agents interact with users and to runtime choices in Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_kOD9rMhn4f4.md`](transcripts/transcript_kOD9rMhn4f4.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
