---
video_id: "uvnB5U1Iego"
title: "ETL Isn't Dead: Why AI Agents Need Real-Time Data Pipelines"
channel: "IBM Technology"
speaker: "Michael Dobson"
published: 2026-12-22
url: "https://www.youtube.com/watch?v=uvnB5U1Iego"
duration: "PT9M16S"
topics:
  - streaming ETL
  - Apache Kafka
  - Apache Flink
  - change data capture
  - AI agents
  - data governance
---

# ETL Isn't Dead: Why AI Agents Need Real-Time Data Pipelines

## One-sentence summary

Michael Dobson argues that ETL is not being replaced but moved into continuous
streaming pipelines — a "streamhouse" pattern built on change data capture,
Apache Kafka, and Apache Flink — because AI agents act at machine speed and
need a current, schema-checked view rather than a nightly batch rebuild.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:05–02:05]** Batch ETL jobs run on a schedule, often once a night, and
  rebuild the required view each time, so they only know what happened up to
  their last run. ELT loads raw data straight into a warehouse or lakehouse;
  warehouse compute scales well and gets data in sooner, but every raw reading
  lands unfiltered and the transform still runs on a schedule, so the agent
  waits either way.
- **[02:05–02:36]** Dobson reports seeing more teams put the transform back
  between extract and load, running it on each reading as it arrives so the
  view stays current and what lands in the warehouse is already clean and
  joined. He argues batch workloads were built for human speed — someone reads
  a report the next morning and catches a bad number — whereas an agent acts
  the moment data changes with no one checking first.
- **[03:11–03:44]** He describes the streamhouse as an architecture pattern
  that runs five steps continuously: capture, transport, transform, govern, and
  serve. Capture uses change data capture (CDC), where every insert, update,
  and delete in a source database becomes its own event written to a named
  Kafka topic, with separate topics for readings, accounts, and weather.
- **[04:10–04:43]** Kafka stores events in a topic in a log and keeps each
  meter's readings in the order they were written; events stay in the log after
  being read, so the transform, the warehouse, and other consumers can read the
  same events at their own pace. Transform cleans, joins, and reshapes events
  so usage lines up with the account and the weather for that night.
- **[04:43–05:23]** The transform uses Apache Flink, an engine that processes
  events as they flow. Govern checks data against an agreed schema per topic;
  a reading missing its energy amount goes to a dead letter queue — a separate
  topic someone can use to fix the record — which Dobson calls the reject path
  that prevents untrustworthy readings from reaching the agent.
- **[06:20–06:53]** He notes the pipeline shape is unchanged: extract is
  capture, load is serve, and transform sits in the middle where it always has
  been — it just runs continuously instead of on a schedule. In the Flink SQL
  example, usage (the last 24 hours of meter readings) is joined to the account
  by meter and to weather by zip code, the same join a batch job would use.
- **[07:29–07:54]** The Flink statement keeps running and inserts into a
  `detect` table as each event is processed, holding the latest account and
  weather records so a new meter reading triggers an immediate lookup and row
  update. Dobson says the statement should be treated like any other shipped
  code: kept in git, reviewed as a pull request, tested like a dbt model, and
  deployed through CI/CD.
- **[08:24–08:56]** Because an agent acts at machine speed, the check on a bad
  number has to happen in the stream rather than with a person the next
  morning. He concludes that applying data engineering practices to streaming
  gives a current, trusted view of system state delivered through the
  streamhouse to agents and applications — "ETL isn't dead."

## Concepts

- Batch ETL versus ELT trade-offs
- Streaming ETL and the streamhouse pattern
- Change data capture (CDC)
- Apache Kafka topics, ordered logs, and replayable events
- Apache Flink and continuous Flink SQL statements
- Schema enforcement and dead letter queues
- Machine-speed agents versus human-speed review
- Git, pull requests, dbt-style testing, and CI/CD for pipelines

## Relevance to the book

This source supports Chapter 05's treatment of the data and context layer of a
stack: an agent is only as current as the view it reads, and governance checks
must move upstream into the pipeline when no human reviews output first. It
also reinforces Chapter 04's point that agents change the operating tempo of
the systems around them, and gives a concrete example of the engineering
practices — version control, review, testing, CI/CD — that should apply to
pipeline code just as they do to harness code.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_uvnB5U1Iego.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
