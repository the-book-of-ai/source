---
video_id: "j04HOCQgRrA"
title: "Can You Prove What Data Your AI Is Using?"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-12-01
url: "https://www.youtube.com/watch?v=j04HOCQgRrA"
duration: "PT10M36S"
topics:
  - data provenance
  - data lineage
  - RAG
  - context window
  - trustworthy AI
  - AI governance
---

# Can You Prove What Data Your AI Is Using?

## One-sentence summary

Martin Keen walks through the four ways data reaches a large language model —
pretraining, fine-tuning, retrieval, and the prompt plus tool calls — and argues
that while exact attribution of a given answer is never fully possible, teams
can still be accountable for the data they propagate by attaching visibility,
lineage, residency, and evidence records to each chunk.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:31]** Keen opens with a chatbot that cites a source when asked
  where its answer came from, then reveals the cited handbook is a hallucination
  that does not exist — showing that a citation alone does not prove what data
  the model actually used.
- **[01:01–01:29]** He identifies the pretraining corpus as data baked into the
  model, where the provider trains on an enormous amount of text and the model
  picks up language and general knowledge, and the fine-tuning dataset as
  additional training on an organization's own data so the model picks up its
  terminology and style.
- **[02:00–02:31]** In retrieval-augmented generation, documents are split into
  chunks, each chunk is turned into an embedding (a long list of numbers
  representing meaning) stored in a vector database, and the chunks most similar
  to a question are pasted into the context window sent to the model.
- **[02:58–03:29]** Attribution is relatively straightforward for retrieval and
  the prompt because the context window stores everything the model sees for a
  request; although the inner workings of an LLM remain something of a black
  box, an answer that lines up with something in the context window — such as a
  quoted figure from a retrieved chunk — can be assumed with some confidence to
  have come from there.
- **[04:02–04:39]** Fine-tuning data is harder to attribute because training
  nudges billions of weights a tiny bit at a time, so there is no pointing at a
  single training record; the best available granularity is per dataset and
  model version, for example "trained on v3, tuned on this dataset, on this
  date."
- **[04:39–05:07]** The pretraining corpus is the hardest of all because it
  belongs to the model provider, so the only evidence is whatever the provider
  publishes, such as a model card — and for many modern providers the
  specification of training data sources is rather vague.
- **[05:07–08:04]** Keen frames provability around five things — visibility,
  lineage, residency, evidence, and trust — and illustrates them with a single
  chunk (chunk 17, from customer refund case notes): visibility scans sources
  with pattern matching and machine learning classifiers and attaches a label
  such as "personal data" that must stay with the chunk through chunking and
  embedding; lineage records the source document and its version, since case
  notes can be updated; residency records the region, in this example the EU,
  for regulations requiring data to stay in a country or region.
- **[08:04–09:27]** Evidence is a record populated when the model answers,
  holding a trace ID for the request, the model version used, and pointers to
  the chunks that were in the context window; trust then runs in two directions
  — backwards from an answer to its evidence record and source, and forwards
  from one piece of customer data to every chunk and request that used it.

## Concepts

- Pretraining corpus, fine-tuning datasets, and retrieval as distinct data sources
- Chunking, embeddings, vector databases, and the context window
- Prompt and tool-call data entering the context window
- Limits of training-data attribution and per-dataset granularity
- Model cards and provider documentation as pretraining evidence
- Visibility labeling of sensitive data (pattern matching, ML classifiers)
- Lineage, document versioning, and data residency
- Evidence records, trace IDs, and bidirectional traceability

## Relevance to the book

This source is a direct fit for Chapter 05's context engineering and evaluation
material: it makes explicit that the context window is the auditable surface for
retrieval, prompts, and tool outputs, while pretraining and fine-tuning remain
provider-side and only partially documentable. It also supports Chapter 02 and
Chapter 03 discussions of model provenance and local-first stacks, where teams
control their own chunks and can therefore attach lineage, residency, and
evidence metadata. The five controls — visibility, lineage, residency, evidence,
trust — are useful glossary and appendix entries for governance and evaluation
vocabulary.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_j04HOCQgRrA.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
