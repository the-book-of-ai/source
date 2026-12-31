---
video_id: "qreMmsOY86A"
title: "What is OpenRAG? Unlocking the Future of RAG in Generative AI"
channel: "IBM Technology"
speaker: "David Jones-Gilardi"
published: 2026-02-12
url: "https://www.youtube.com/watch?v=qreMmsOY86A"
duration: "PT7M58S"
topics:
  - retrieval-augmented generation
  - agentic RAG
  - document ingestion
  - hybrid search
  - open-source AI stack
  - workflow orchestration
---

# What is OpenRAG? Unlocking the Future of RAG in Generative AI

## One-sentence summary

David Jones-Gilardi argues that RAG remains necessary for cost, performance, and accuracy even as context windows grow, and presents OpenRAG as an open-source, preconfigured stack combining Docling, OpenSearch, and Langflow for agentic RAG.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:53]** Jones-Gilardi argues that even if context windows were infinite, RAG would remain relevant for cost, performance, and response accuracy in agentic and generative AI systems. He describes RAG as a runtime method for injecting information the model does not already have, especially domain-specific, protected, or non-public knowledge.
- **[00:53–01:48]** He claims that injecting large amounts of data into a model can increase token costs and processing time, and that models still perform better when given exactly the information they need rather than a large volume of data.
- **[01:48–02:27]** He describes OpenRAG as an open-source platform of tightly integrated tools for standing up an agentic RAG system. He says a complete RAG system needs quality data ingestion, hybrid search for fast retrieval, and an orchestration layer, and that OpenRAG combines Docling, OpenSearch, and Langflow for those roles.
- **[02:27–02:57]** He claims Docling handles intelligent document ingestion by identifying components such as tables, images, and text in PDFs and extracting them in a form optimized for LLMs and agents. Without that processing, he says, junk data can reduce agent accuracy and effectiveness.
- **[02:57–03:49]** He describes OpenSearch as arguably the leading open-source search platform and says processed documents are stored there as vector representations for fast retrieval. He presents Langflow as the agentic and RAG foundation and workflow execution engine, providing connectivity to model and vector-store providers.
- **[03:49–04:37]** He claims that once OpenRAG is installed, users can begin ingesting knowledge immediately, ingest many document types, have an agent ingest URLs on the fly during conversations, chat with the corpus, and search either the whole corpus or filtered document groups.
- **[04:37–06:23]** He demonstrates using Langflow's studio UI to customize model providers, embedding models, and data handling. In his example, an external data source is added as a tool alongside OpenSearch, and he stresses that tool names and descriptions must be unique and descriptive because the agent uses them to choose which data source to query.
- **[06:23–07:19]** He says users can modify the Langflow workflow from OpenRAG settings to change how data is processed before it reaches OpenSearch, with changes reflected immediately. He also says applications can be built using the Langflow API, and claims OpenRAG can stand up a RAG platform in minutes while remaining fully open source and customizable.

## Concepts

- Retrieval-augmented generation
- Context-window cost and accuracy trade-offs
- Agentic RAG
- Docling document ingestion
- OpenSearch vector retrieval
- Langflow workflow orchestration
- Tool naming and agent tool selection
- Open-source RAG stack customization

## Relevance to the book

This source supports Chapter 05's discussion of context, retrieval, memory, and building an AI stack, and Chapter 04's treatment of agent tools, orchestration, and tool descriptions. It also illustrates an open-source component stack relevant to Chapter 03's discussion of running and integrating models locally or through configurable providers.

## Transcript

The full transcript is
[`transcripts/transcript_qreMmsOY86A.md`](transcripts/transcript_qreMmsOY86A.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter are in
`.agents/skills/youtube-source/SKILL.md`.
