---
video_id: "jAkB_qeATag"
title: "AI & Data Science Periodic Tables: How They Work Together"
channel: "IBM Technology"
speaker: "Aaron Baughman and Martin Keen"
published: 2026-08-13
url: "https://www.youtube.com/watch?v=jAkB_qeATag"
duration: "PT13M20S"
topics:
  - data science
  - RAG pipelines
  - embeddings
  - data governance
  - drift and fine-tuning
  - AI architecture
---

# AI & Data Science Periodic Tables: How They Work Together

## One-sentence summary

Aaron Baughman and Martin Keen combine their separate data science and AI
"periodic tables" into a single system view, then walk through a document
question-answering pipeline element by element to show that real-world AI
applications run on data science foundations and form a feedback loop rather
than a one-way line.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:53]** The speakers argue that AI sits on top of decades of data
  science work: an embedding is just a series of numbers until the data behind
  it has been cleaned, and a large language model is only as good as its
  training data set. They describe the relationship as a loop, where data feeds
  the models and the models now feed back into how data gets prepared, for
  example through AI-assisted labeling and synthetic data generation.
- **[01:18–02:34]** Baughman presents the data science periodic table as a
  learning aid rather than an official standard, structured like the chemistry
  table with named elements and two-letter symbols. Rows track data maturity
  (raw data, prepared data, model data, and validated insight), columns cover
  acquisition, preparation, modeling, generation, and evaluation, and a quantum
  addendum holds five elements such as quantum encoding and quantum metrics.
- **[02:34–04:21]** Keen presents the AI periodic table with five groups
  (reactive, retrieval, orchestration, validation, models) and four rows:
  primitives such as prompt, embed, and LLM; composition such as function
  calling; deployment such as frameworks; and emerging items such as
  multi-agent systems. He characterizes retrieval as the memory side of AI,
  covering embeddings and vector databases.
- **[04:45–05:39]** For a document question-answering example, the speakers
  frame the requirements as grounding answers in actual company documents,
  preferably with citations, and preventing leakage outside the analyst's
  permissions. They claim the scenario can be built from twelve elements, six
  from each table.
- **[05:39–07:45]** The data science half of the pipeline is described as
  extract, transform, and load to gather scattered policies; data ingest to keep
  the pipeline current as policies change weekly; data cleansing to strip
  letterheads, watermarks, and OCR junk; structuring that chunks documents by
  section and tags them with metadata such as department, effective date, and
  sensitivity; encoding that turns categorical metadata into a filterable form;
  and governance that enforces permissions and audit trails.
- **[08:11–09:35]** The AI half begins with embeddings that turn cleaned chunks
  into vectors so similar passages get similar vectors, a vector database for
  semantic search at runtime, and RAG, which embeds the incoming question,
  queries the vector database for closest matches, and returns top chunks — with
  governance deciding which chunks the analyst is allowed to retrieve. A prompt
  template then embeds the retrieved chunks with the question to provide
  grounding.
- **[09:35–10:38]** The large language model generates an answer grounded in
  the retrieved chunks, and guardrails act as a final filter on output,
  checking whether a cited claim actually appeared in the source and redacting
  PII before the analyst sees it. The speakers note this is a linear reaction:
  a question goes in and an answer comes out.
- **[10:38–12:32]** Because the pipeline forgets each run, the speakers add
  three elements to close the loop: drift detection that watches distributions
  such as query embeddings and user feedback rates and fires when they move
  away from a baseline; synthetic data generation of Q&A pairs covering failing
  patterns; and fine-tuning of the embedding model so questions land near the
  right chunks in vector space. The improved embedding model returns to the
  embeddings element, which they claim improves answers over time without
  manual updating.

## Concepts

- Data science periodic table (rows of data maturity, columns of activity)
- AI periodic table (reactive, retrieval, orchestration, validation, models)
- Extract, transform, and load versus incremental data ingest
- Data cleansing and metadata-tagged chunking
- Embeddings and vector databases
- Retrieval augmented generation (RAG) and prompt grounding
- Guardrails, citation checking, and PII redaction
- Data governance, permissions, and audit trails
- Drift detection, synthetic data, and embedding fine-tuning
- Linear pipeline versus feedback loop

## Relevance to the book

This source is a compact vocabulary map for Chapter 05's context engineering
and evaluation material: it separates the data-preparation stages (ingest,
cleansing, chunking, metadata encoding) from the runtime retrieval stages
(embeddings, vector store, RAG, prompt template) and from output controls
(guardrails, citation checks, PII redaction). It also supports Chapter 04's
discussion of agentic and RAG architectures by showing governance as a
cross-cutting constraint on retrieval, and it illustrates the evaluation loop —
drift detection feeding synthetic data and fine-tuning — that Chapter 05 treats
as the mechanism for improving a deployed system. The periodic-table framing is
useful as a teaching device for the glossary and for distinguishing jargon
across data engineering and AI.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_jAkB_qeATag.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
