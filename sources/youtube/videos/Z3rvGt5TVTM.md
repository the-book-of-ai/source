---
video_id: "Z3rvGt5TVTM"
title: "AI APIs vs. Self Hosted AI: Which Should You Use?"
channel: "IBM Technology"
speaker: "Prachi Modi"
published: 2026-12-29
url: "https://www.youtube.com/watch?v=Z3rvGt5TVTM"
duration: "PT4M35S"
topics:
  - hosted AI APIs
  - self-hosted models
  - data privacy
  - observability
  - cost trade-offs
  - digital sovereignty
---

# AI APIs vs. Self Hosted AI: Which Should You Use?

## One-sentence summary

Prachi Modi compares calling a hosted AI API with running a model yourself
across data control, customization, observability, operational burden, and
cost, and argues the real decision is where to draw the boundary between
convenience and control — sometimes by combining both approaches.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:27]** With an API, an application sends its input (her example is
  a contract to be summarized) to an AI provider, whose model processes it and
  returns the result. She describes this as an easy way to start because you
  do not need to buy GPUs, deploy a model, or build the infrastructure to keep
  it running, and the provider absorbs much of the scaling as usage grows.
- **[00:27–00:56]** She compares the API model to ordering food instead of
  running a kitchen: you pay for the result while someone else handles what
  happens behind the scenes. When the data is sensitive, however, the decision
  changes, because you may need to know where the data is processed, stored,
  and logged.
- **[00:56–01:27]** Self-hosting means running the model in your own data
  center or in cloud infrastructure you manage directly, which puts more of the
  stack under your control. That control extends beyond data: for focused jobs
  such as identifying clauses, dates, or extracting a few fields, you might
  choose a smaller model, customize it for that job, or optimize how it runs
  for your workload.
- **[01:27–01:56]** Self-hosting also provides deeper visibility into the
  system — for example, inspecting resource usage, latency logs, and behavior
  under load when requests become slow. She calls this observability and says
  it can be especially useful when AI is an important part of a production
  application.
- **[01:56–02:27]** The trade-off is that all the infrastructure becomes your
  responsibility: handling doubled demand, testing and deploying model updates,
  and managing security, monitoring, capacity, and failures. The API provider
  was doing a lot of invisible work that self-hosting brings back to your own
  team.
- **[02:27–02:58]** Cost comparison is therefore complicated. With an API you
  often pay according to usage, which she says can work well for smaller or
  unpredictable workloads; with self-hosting you pay for compute yourself plus
  the engineering work required to operate it. For large and predictable
  workloads the calculation may look different, but she states there is no
  simple rule that one approach is always cheaper.
- **[02:58–03:22]** Running models yourself has become much more practical
  because more open-weight models are available, including smaller models
  useful for focused tasks — which opens up a third option: using both.
- **[03:22–03:51]** In a hybrid setup, the contract application could keep
  sensitive or predictable tasks on a self-managed model while sending
  particularly difficult requests to a larger hosted model through an API,
  still appearing as one application to the user. She frames this as the
  practical side of digital sovereignty: not keeping everything inside your own
  building, but understanding who controls each part of the system. Convenience
  and speed favor an API; tighter control over data, model, or infrastructure
  favors self-hosting; sometimes the answer is a mixture.

## Concepts

- Hosted AI APIs and pay-per-use pricing
- Self-hosting in your own data center or managed cloud
- Data privacy, residency, storage, and logging
- Model customization and smaller task-specific models
- Observability: resource usage, latency logs, load behavior
- Operational burden: scaling, updates, security, monitoring, capacity
- Open-weight models lowering the barrier to self-hosting
- Hybrid deployment and digital sovereignty

## Relevance to the book

This source is a compact framing of the deployment decision that underlies
Chapter 03 (running models) and the stack-building discussion in Chapter 05:
API access trades control for convenience, while self-hosting trades
operational effort for visibility and data control. Its emphasis on hybrid
routing — sensitive or predictable work local, hard requests to a hosted
model — and on "who controls each part of the system" maps directly onto the
book's local-first and agentic-engineering themes.

## Transcript

The full transcript is
[`transcripts/transcript_Z3rvGt5TVTM.md`](transcripts/transcript_Z3rvGt5TVTM.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
