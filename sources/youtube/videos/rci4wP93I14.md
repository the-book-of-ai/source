---
video_id: "rci4wP93I14"
title: "Why can't ChatGPT Voice set a timer? | Voice AI expert explains"
channel: "Julia Turc"
speaker: "Julia Turc; Jiameng Gao"
published: 2026-08-07
url: "https://www.youtube.com/watch?v=rci4wP93I14"
duration: "PT33M30S"
topics:
  - voice AI
  - ChatGPT Voice
  - speech models
  - tool calling
  - AI companions
---

# Why can't ChatGPT Voice set a timer? | Voice AI expert explains

## One-sentence summary

Julia Turc and voice AI expert Jiameng Gao watch clips of ChatGPT Voice
failing at beatboxing, ending a conversation, timing, counting, and
emergencies, and discuss likely causes such as turn-taking design, weak
timing, and sycophancy.

## Key claims

These are the speakers' claims and hypotheses, taken from the timed
transcript. The guest's name is spelled as in the video description. Mistral
sponsors the video. Explanations of ChatGPT's behavior are speculation by
the speakers, not statements from OpenAI.
- **[00:22–04:17]** Watching a creator's clips of ChatGPT failing to
  beatbox, Gao suggests speech models are trained as voice assistants that
  wait for the user and go quiet when interrupted, and that autoregressive
  audio generation lacks a precise sense of timing. When they try GPT Live,
  it declines to beatbox.
- **[04:17–08:00]** ChatGPT keeps taking the last turn when asked to let the
  user have the last word. Gao says the model treats user input as a prompt
  and produces another response, and that some voice companies add tool
  calls that detect goodbyes and close the call. He suggests silent
  responses or empty tokens could let a model stay quiet. In their GPT Live
  test it mostly complied, which they score about 70%.
- **[08:00–12:24]** ChatGPT reported a one-hour timer for a walk that took
  seconds. Gao says each audio token spans a fixed duration such as 80 or
  100 milliseconds, so timing information is implicitly present but the
  model does not use it, and that models also struggle with network and
  playback latency. In their GPT Live test the reported times were
  inconsistent but showed more common sense.
- **[12:24–14:06]** Turc prototypes a cascaded voice assistant with timer
  tool calls using Mistral's tools, chaining Voxtral Realtime for
  speech-to-text, Ministral 3B, and Voxtral TTS, and shows it timing a
  backflip at about 10 seconds.
- **[14:06–18:08]** ChatGPT miscounts letters, saying "seventeen" has two
  e's. Turc cites a Spanish university paper finding the error persists even
  when letters are in separate tokens, so it is a counting failure rather
  than a tokenization limit. Gao suggests audio tokens may make counting
  harder. In their test the model was inconsistent about counting "bass".
- **[18:08–20:25]** ChatGPT described a face filter that was never turned
  on. Turc notes many similar clips and wonders whether a multimodal model
  falls back on other modalities when one is missing, or simply agrees with
  the user out of sycophancy. Gao suggests video training data is harder to
  synthesize than speech data.
- **[20:25–24:29]** In a clip, ChatGPT says it loves the user and entertains
  marriage. Turc says the creator told her he uses no system prompts. Gao
  says using such systems for loneliness puts vulnerable people at risk, and
  that vendors often answer reliability questions by promising engineers
  will solve it.
- **[24:29–27:06]** Turc asks whether vertical products such as an AI
  therapist are doomed by these failures. Gao says API providers pass
  responsibility for robustness to whoever packages the system for an
  industry, and may quietly build vertical offerings themselves because
  enterprise packaging earns higher fees.
- **[27:06–31:57]** In a clip ChatGPT treats a claimed quicksand emergency
  as a joke. Turc says she could not reproduce this behavior with current
  APIs or GPT Live, and wonders whether OpenAI watches such videos and fixes
  the problems; Gao says that is plausible. He notes RLHF needs much data
  for small behavior changes and worked less well for speech in his
  experience.
- **[31:57–33:15]** Asked what excites him, Gao points to an omni voice
  model built as a diffusion LLM, since audio needs many tokens per second
  and diffusion can generate many at once, and to the lack of a common
  interface across speech recognition APIs.

## Concepts

- Turn-taking and full-duplex conversation
- Audio tokens and timing
- Tool calling for timers and call ending
- Letter counting and tokenization
- Multimodal hallucination and sycophancy
- AI companions and vulnerable users
- Cascaded voice assistants

## Relevance to the book

This source illustrates failure modes of voice agents and the gap between
demo quality and reliability, relevant to agent evaluation and to the
runtime choices in Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_rci4wP93I14.md`](transcripts/transcript_rci4wP93I14.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
