---
video_id: "uU1EP9_4qBU"
title: "What Are Large Database Models? AI for SQL Data"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-08-04
url: "https://www.youtube.com/watch?v=uU1EP9_4qBU"
duration: "PT13M55S"
topics:
  - large database models
  - embeddings
  - SQL
  - relational databases
  - semantic search
  - data gravity
---

# What Are Large Database Models? AI for SQL Data

## One-sentence summary

Martin Keen introduces large database models (LDMs), which train embeddings
directly on selected tables and columns inside a relational database so that
similarity, clustering, analogy, and commonality queries can run as standard
SQL without moving data out to a separate AI system.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:25–01:03]** Keen defines an LDM as a different kind of model from LLMs
  and LRMs: rather than training on books, articles, or Wikipedia, it is trained
  on a selected number of tables or views in a relational database using the
  columns chosen for inclusion — which he notes is where most enterprise data
  resides.
- **[01:03–01:31]** By his estimate, only 1% of enterprise data ever reaches an
  LLM, while the other 99% stays locked inside relational databases, often
  behind encryption and access control. He argues something must reach into that
  99% for AI to be useful in day-to-day business work, and that something can be
  an LDM.
- **[02:57–03:53]** Keen argues the traditional approach produces a rigid list
  because someone had to guess the right constraints, and the process is slow
  (extract, load into an analytics platform, analyze, report back) and
  expensive. He cites IBM reporting that customers spend roughly 32% to 40% of
  their IT budget just moving data around, and notes data becomes harder to
  secure and track once it leaves its protected environment.
- **[03:53–05:22]** An LDM query instead asks for customers most similar to a
  given customer ID according to the model trained on the table, so nobody has
  to hand-pick which fields belong in a WHERE clause. Keen notes the model
  learns from the columns selected for an AI object across rows, and answers
  using vector representations learned from how values co-occur — while still
  allowing a standard WHERE clause to be combined with the semantic query.
- **[05:48–06:50]** Keen describes LDM operation as five steps: pick a table,
  then classify each column as categorical, numeric, or the key column that
  identifies the row; then turn every value into a token, which he calls the
  clever part and ties to embeddings.
- **[08:24–09:21]** Because continuous columns have many rare values, numeric
  values are binned first by a clustering algorithm so numerically close values
  share an ID and become literally the same token. Every value, numeric or
  categorical, is also tagged with its column name so identical strings in
  different columns are not confused.
- **[10:46–12:28]** The trained vectors are exposed through SQL for similarity,
  clustering, analogy, and commonality queries, running as standard SQL against
  the database with data used in place. Keen says LDMs are already in
  production in insurance (retrieving similar past contracts), fraud detection,
  contract portfolio review, and food and retail product similarity search.
- **[13:02–13:30]** Keen states IBM launched the first database product built
  around an LDM in 2022, SQL Data Insights, shipping as part of Db2 for z/OS,
  and that SQL Data Insights Pro shipped in March 2026, extending the approach
  to unstructured text alongside structured columns and adding incremental model
  refresh.

## Concepts

- Large database model (LDM) versus LLM and LRM
- Embeddings and vector representations of values
- Column typing: categorical, numeric, and key columns
- Binning of continuous values into bucket IDs
- Column-name tagging to disambiguate identical strings
- Rows as unordered "bag of words" sentences for self-supervised training
- SQL-exposed similarity, clustering, analogy, and commonality queries
- In-place analytics versus extract-load-analyze pipelines

## Relevance to the book

This source is a concrete case study for Chapter 05's context engineering and
evaluation discussion: it shows an alternative to shipping data to a model,
where the model is trained and executed where the data already lives. It also
supports Chapter 03's local-first framing by illustrating how embeddings and
semantic queries can be embedded in existing infrastructure, and it gives
Chapter 02 a useful contrast between language-model training corpora and
structured, column-scoped training data.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_uU1EP9_4qBU.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
