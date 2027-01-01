---
video_id: "AM5A4yig7UY"
title: "How Does Medallion Architecture Deliver Real-Time Data to AI Agents?"
channel: "IBM Technology"
speaker: "Shelby Fink"
published: 2026-12-27
url: "https://www.youtube.com/watch?v=AM5A4yig7UY"
duration: "PT8M1S"
topics:
  - medallion architecture
  - streaming data
  - streamhouse
  - agentic AI
  - data pipelines
  - data governance
---

# How Does Medallion Architecture Deliver Real-Time Data to AI Agents?

## One-sentence summary

Shelby Fink argues that the Bronze/Silver/Gold medallion layers are sound as levels of data refinement, but that the scheduled waits between them leave AI agents acting on stale information, and that a continuous "streamhouse" flow of capture, transport, transform, govern, and serve keeps that refinement current enough for real-time agent decisions.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:27]** Medallion architecture — refining data from bronze to silver to gold — works, but between every stage there is a clock, a scheduled job, a wait. That is acceptable for dashboards but not for AI agents acting in real time, which is the conversation "streamhouse" is starting.
- **[00:56–01:27]** Agentic AI changes the decision loop: instead of people periodically checking in on accumulated data through BI dashboards, AI agents act continuously and respond as system state changes. That shift changes what the data behind those decisions must look like and how quickly it must be ready.
- **[01:27–01:58]** In the medallion model, bronze is raw data from the source, silver is cleaned and enriched data (for example, connecting a transaction to the right customer and adding account information), and gold is business-ready data organized for a particular use such as reporting, analytics, or an AI agent. Data becomes more useful as it moves through those layers.
- **[02:26–02:58]** In many implementations each layer runs on a schedule, so data lands and waits; those waits can add up to minutes or hours, and a daily pipeline's refined view may still reflect yesterday's data. A decision made in milliseconds can still be wrong if it is based on yesterday's information. She also claims some batch pipelines rerun transformations over data already processed even when only a small portion changed, spending compute and time repeating work.
- **[03:23–03:52]** In her fraud example, a transaction may exist in the bank's payment system without having reached the business-ready view the agent relies on; an overnight refresh means the agent could be looking at yesterday's account activity while the customer asks about a charge from five minutes ago. The information is inside the bank but has not reached the agent in a useful form.
- **[04:26–05:00]** The medallion architecture itself does not require these delays — the layers describe levels of refinement, and the waiting comes from how teams implemented movement between them. A streamhouse is a streaming-focused architecture that captures changes, processes them continuously, and serves the resulting information to the systems that need it, pushing processing closer to where data is generated.
- **[05:27–05:59]** The streamhouse architecture is made up of five pillars running continuously: capture the event the moment it happens; transport moves and retains it reliably so nothing is lost or out of order; transform cleans, enriches, and shapes it into business-ready information; govern applies quality checks, access controls, and oversight throughout the flow rather than after the fact; and serve makes the information available to applications, AI agents, and people as soon as it is ready.
- **[06:53–07:28]** In the revisited fraud example, the charge moves through refinement and updates the customer's account view, so when the customer reports it the agent can connect the complaint with the recent transaction and relevant account history and route it through the bank's fraud process. She notes the same foundation can still support reporting and analysis, and frames the practical question as how fresh data needs to be to make decisions in real time.

## Concepts

- Medallion architecture (bronze, silver, gold layers)
- Scheduled batch pipelines and pipeline latency
- Agentic AI operating at machine speed
- Stale data and decision quality
- Streamhouse architecture
- Five pillars: capture, transport, transform, govern, serve
- Continuous refinement "in flight"
- Data freshness requirements and governance in the flow

## Relevance to the book

This source supports Chapter 05's treatment of context engineering and data supply for agents: it makes the case that agent capability is bounded by the freshness and refinement of the data delivered to it, and that a more capable model does not close an information gap. It also illustrates the harness-versus-model distinction from Chapter 04 — the agent's behavior depends on the pipeline that feeds it, not only on the model — and offers concrete vocabulary (capture, transport, transform, govern, serve) for discussing local-first and streaming data stacks.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_AM5A4yig7UY.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
