---
video_id: "rrQHnibpXX8"
title: "Unlock Better RAG & AI Agents with Docling"
channel: "IBM Technology"
speaker: "Cedric Clyburn and Ming Zhao"
published: 2026-01-08
url: "https://www.youtube.com/watch?v=rrQHnibpXX8"
duration: "PT6M50S"
topics:
  - document parsing
  - retrieval augmented generation
  - multimodal RAG
  - Model Context Protocol
  - structured extraction
  - open-source tooling
---

# Unlock Better RAG & AI Agents with Docling

## One-sentence summary

Cedric Clyburn and Ming Zhao argue that data preparation is the real bottleneck
in RAG and agentic pipelines, and present Docling as an open-source framework
that converts unstructured documents into structured, provenance-tagged output
usable by LLMs, agents, and existing RAG stacks.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[00:00–00:54]** Data preparation is described as one of the biggest missing
  pieces in RAG pipelines and AI agents: models need to fully understand the
  source data, which in data-heavy organizations arrives as PDFs, Word files,
  PowerPoint, scanned images, spreadsheets, tables, and audio. Docling is
  presented as an open-source framework that converts these into Markdown,
  plain text, or JSON for RAG and agentic workflows, as an alternative to
  tedious custom scripting and OCR.
- **[00:54–01:32]** The speakers claim the real challenge in RAG or agentic AI
  is not building the agent but curating the knowledge and context behind it,
  and preview Docling's document processing features: the Docling MCP server,
  structured information extraction, and multimodal RAG.
- **[01:32–02:28]** Docling's MCP server is described as plugging directly into
  desktop clients such as Claude Desktop, LM Studio, or Cursor, and as running
  on the local machine. An application can then request, in natural language,
  that a PDF be converted into Markdown and receive the extracted structured
  file format back.
- **[02:28–03:06]** Because of the standardization, the speakers claim any LLM
  or agent that supports tool calling can use the Docling MCP server for
  conversion. They also claim Docling outputs a rich hierarchical document with
  element types, headings, and per-element metadata, enabling chunking by
  sections, tables, and captions while carrying parent context such as titles
  and headers — which they say produces more cohesive chunks and better
  retrieval signals than fixed-size splits.
- **[03:06–03:45]** Docling is claimed to enable multimodal RAG by preserving
  images and tables and optionally enriching figures with text descriptions so
  they are retrievable alongside text. Every element is said to include
  provenance with page and bounding box information, allowing highlights,
  links back to source pages, and easier review and trust in results.
- **[03:45–04:22]** The speakers contrast typical OCR, which returns only text,
  with Docling, which they claim returns the hierarchy of the actual document.
  They describe an information extraction feature where the user defines
  exactly what to extract — for example an invoice number or price — which is
  otherwise hard to parse from unstructured data.
- **[04:22–05:01]** With information extraction, a user can define a template
  or schema of desired fields and receive clean, validated, structured data
  matching that schema or Pydantic model, ready to feed into an application,
  API, or RAG pipeline. The speakers call this type safety and validation from
  the start, and claim Docling output drops into LangChain, LlamaIndex,
  Haystack, and LangFlow.
- **[05:01–05:52]** The speakers describe Docling as sitting at the center of a
  pipeline — documents become Markdown chunks for retrieval and prompting,
  teams wire it into batch or real-time data processing pipelines, and product
  chat apps, agents, and analytics sit at the edge — so that "parse once" and
  framework choice become configuration decisions with less glue code. They
  also claim Docling is open-source under the MIT license and part of the Linux
  Foundation's Data and AI Foundation, which they present as making it suitable
  for secure, regulated, on-premises environments such as healthcare and
  financial services.

## Concepts

- Data preparation as the bottleneck in RAG and agent pipelines
- Docling and the DoclingDocument hierarchical representation
- Structure-aware chunking with parent context
- Multimodal RAG with preserved images and tables
- Provenance: page numbers and bounding boxes
- Schema- and Pydantic-based information extraction
- Docling MCP server and tool calling
- RAG framework integrations (LangChain, LlamaIndex, Haystack, LangFlow)
- MIT license and Linux Foundation governance

## Relevance to the book

This source supports Chapter 05's treatment of context and building a stack:
the speakers' central claim is that retrieval quality depends on how source
documents are parsed and chunked, not just on the model. The provenance and
bounding-box features are useful for the reviewability and trust arguments that
carry into Chapter 06's governance discussion, and the MCP server running
locally connects to Chapter 03's local-first execution and Chapter 04's tool
interfaces for agents.

## Transcript

The full transcript is
[`transcripts/transcript_rrQHnibpXX8.md`](transcripts/transcript_rrQHnibpXX8.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
