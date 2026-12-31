---
video_id: "MZgAj3OZVPo"
title: "Agent Zero using Jev to control JFK air traffic over radio"
channel: "Agent Zero"
speaker: null
published: 2026-09-19
url: "https://www.youtube.com/watch?v=MZgAj3OZVPo"
duration: "PT3M27S"
topics:
  - classification models with confidence scores
  - simulated multi-agent environments
  - structured options for model decisions
  - agent zero plugins
---

# Agent Zero using Jev to control JFK air traffic over radio

## One-sentence summary

A short demo of a simulated JFK airport in which audio-driven virtual
controllers and pilots communicate by radio while a classification model,
called Jev in the title, decides traffic conflicts and clearances, followed by
a plug for an Agent Zero plugin built on the same model.

## Key claims

These are the presenter's claims and demonstrations, taken from the timed
transcript. The captions spell the model "Jeff". Accuracy and speed remarks
are the presenter's claims and have not been independently verified.

- **[00:02–00:29]** The presenter says he got access to a new model by
  Type-Safe AI that he considers promising for fraud detection and other
  classification tasks. He says GPT-6 Astra created the depiction of JFK
  airport, and that both controllers and pilots are driven by audio models.
- **[00:29–01:10]** The model is asked to classify traffic conflicts and
  takeoff and landing clearances from a JSON state vector with airport and
  aircraft information, choosing among given options to grant or block a
  clearance.
- **[01:10–02:09]** Radio exchanges between the tower and aircraft are heard.
  He says the model returns confidence scores, calls it very accurate, and
  says the virtual airport ran on its own for about 20 to 30 minutes without
  any conflict, giving taxi, takeoff, and landing clearances.
- **[02:09–03:07]** He says he built an Agent Zero plugin for the model, with
  fraud detection as a first use case, and shows a test refund request where
  the model is given structured data and a tree of options and returns a
  probability or confidence score. He says it can take about four decisions
  per second.

## Concepts

- Classification models with confidence scores
- Simulated multi-agent environments
- Structured options for model decisions
- Agent Zero plugins

## Relevance to the book

The clip is a small demonstration of a classification model making decisions
inside a simulated environment and being wrapped as an Agent Zero plugin,
loosely related to the agents discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_MZgAj3OZVPo.md`](transcripts/transcript_MZgAj3OZVPo.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
