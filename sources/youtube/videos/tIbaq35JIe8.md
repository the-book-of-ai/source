---
video_id: "tIbaq35JIe8"
title: "Open-Weight vs. Open-Source AI: What's the Difference?"
channel: "IBM Technology"
speaker: "Jeff Crume"
published: 2026-12-20
url: "https://www.youtube.com/watch?v=tIbaq35JIe8"
duration: "PT13M48S"
topics:
  - open-weight models
  - open-source AI
  - licensing
  - model governance
  - AI security
---

# Open-Weight vs. Open-Source AI: What's the Difference?

## One-sentence summary

Jeff Crume distinguishes open APIs, open-weight models, and open-source AI by
the materials and rights each provides, and argues that none of those labels
by itself establishes transparency, security, or suitability for a workload.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:51–02:33]** Trained model weights encode the relationships used to make
  predictions. When those parameters are downloadable, users can run the model
  on their own infrastructure, inspect its parameters, and fine-tune it.
- **[02:33–04:01]** Open weights provide the finished artifact without
  necessarily providing the training data, training code, or enough information
  to reproduce the model. Access to the result is not full visibility into its
  creation.
- **[04:01–06:01]** Crume summarizes the Open Source Initiative's definition as
  requiring freedoms to use, study, modify, and share an AI system, plus the
  preferred materials for modification: parameters, relevant source code, and
  sufficiently detailed training-data information. The license must preserve
  those freedoms.
- **[06:01–07:06]** An open API exposes a published interface while leaving the
  underlying model opaque. Public availability, a download link, and marketing
  uses of "open" do not by themselves establish open-source rights.
- **[07:06–09:00]** His cake analogy contrasts receiving a slice (open API),
  receiving the cake and ingredient proportions (open weights), and receiving
  the cake, ingredients, and recipe (open source), while cautioning that the
  analogy does not capture training-data complexity or reproducibility.
- **[09:00–10:56]** Self-hosting an open-weight model can improve control over
  data processing, access, and updates, but it does not reveal training-data
  provenance or prove that the model resists attacks, protects sensitive
  information, or produces reliable outputs. Those properties require testing,
  access controls, infrastructure protection, monitoring, and update management.
- **[10:56–13:14]** Model selection should examine weights, code, training data,
  documentation, and licensing separately, then assess security, privacy,
  performance, and operational needs for the specific workload. Managed,
  open-weight, and open-source options involve different trade-offs rather than
  a universally correct choice.

## Concepts

- Model weights and fine-tuning
- Open Source Initiative definition of open-source AI
- Training-data and provenance transparency
- Open APIs and black-box models
- Licensing and redistribution rights
- Self-hosting and deployment control
- Security assurance versus access
- Workload-specific model governance

## Relevance to the book

This source supplies precise terminology for Chapters 02 and 03: downloadable
weights enable local execution and adaptation, while reproducibility, licensing,
and security require separate evidence. It is a useful caution against treating
"open" as a single property when comparing model deployment options.

## Transcript

The full transcript is
[`transcripts/transcript_tIbaq35JIe8.md`](transcripts/transcript_tIbaq35JIe8.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
