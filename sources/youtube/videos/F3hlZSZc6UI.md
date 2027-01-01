---
video_id: "F3hlZSZc6UI"
title: "How AI Agents, LLMs & APIs Use Real-Time Data at the US Open"
channel: "IBM Technology"
speaker: "Aaron Baughman"
published: 2026-09-24
url: "https://www.youtube.com/watch?v=F3hlZSZc6UI"
duration: "PT9M46S"
topics:
  - ai agents
  - apis
  - tool calling
  - real-time data
  - context engineering
  - llm limitations
---

# How AI Agents, LLMs & APIs Use Real-Time Data at the US Open

## One-sentence summary

Aaron Baughman uses the US Open's Serve Quality system to show why LLMs need
APIs and tools for real-time, high-volume data, and how an agent harness loops
between the model and specialized services to turn raw measurements into an
answer a person can act on.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:24]** At the US Open, an AI-infused system uses cameras to watch
  each tennis serve and give it a score, with the model wrapped inside agents
  that connect down into an API.
- **[00:24–01:22]** A large language model has read essentially everything
  written about tennis in its training data, but that data predates the end of
  the training run, so the model cannot accurately answer how a player is
  serving in the match happening right now.
- **[01:22–02:55]** Retrieving a player's current match stats and pasting them
  into the context window grounds the model in the present match, but stats
  like serve speed and aces are outcome-based and say little about how the
  player moved to produce the serve. A video clip gives only a broad impression
  from a non-specialized model, not a precise measurement.
- **[02:55–03:48]** Serve Quality was introduced at the 2026 US Open across all
  254 singles matches, with courtside cameras tracking the ball, the racket, and
  21 joints on the player's body — adding up to one billion data points over
  the tournament, far more than a person or a language model would read.
- **[03:48–04:46]** Specialized services process the stream into two scores:
  efficiency, which covers biomechanics such as knee flexion and hip-shoulder
  separation, and effectiveness, which covers outcomes like speed, placement,
  and whether the ball found a hard-to-return zone. Combined, they produce the
  quality score, developed using IBM Bob and grounded in biomechanics and
  kinetic chain research.
- **[04:46–06:09]** With 21 track points of three coordinates each sampled 50
  times per second, the raw data is over 3,000 numbers for every second of
  play. The speaker argues that bulk number crunching like deriving joint angles
  is not a next-token predictor's strong suit, so backend services reduce the
  camera spot, joints, and biomechanics into scores — a few kilobytes of
  structured data by the time it reaches the LLM.
- **[06:40–08:07]** In the US Open example, a fan asks the tournament app a
  question and an agent is used to answer it. The model is handed a list of
  tools defined in its context — each with a name, description, and parameters
  — and the ServeQuality API appears as one of those tools. When the model
  needs data it outputs a structured request, the harness makes the API call,
  and the API returns data into the context for the model to reason over.
- **[08:07–09:04]** This runs as a continuous loop: the model reasons about
  what it is missing, requests another tool, reads the results, and decides
  whether it has enough to answer. A model with tools and a goal is the
  speaker's working definition of an agent, and the same pattern applies to an
  agent investigating a production outage by pulling from monitoring and log
  APIs.

## Concepts

- Real-time data grounding versus stale training data
- Context window as a place to paste retrieved stats
- Outcome-based statistics versus biomechanical measurement
- Serve Quality: efficiency, effectiveness, and quality scores
- Specialized backend services as data reduction
- Tool definitions: name, description, parameters
- Agent harness and the tool-calling loop
- Division of labor between computation and reasoning

## Relevance to the book

This source is a concrete worked example for Chapter 04 (Agents & Harnesses)
and Chapter 05 (Building a Stack / Context Engineering / Evaluation). It shows
the harness as the component that turns a model's structured request into an
actual API call and feeds the result back into context, and it illustrates the
agent loop of reason, call a tool, read results, and decide whether to continue.
It also supports the Chapter 02 and 03 argument that models are next-token
predictors whose strengths are reasoning and language, not bulk numeric
computation — which is why specialized services and APIs do the measuring and
the model does the explaining.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_F3hlZSZc6UI.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
