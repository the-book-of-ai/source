---
video_id: "pN-LfxNFiTc"
title: "How RAG, GraphRAG, and Context Engineering Improve AI Performance"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-05-02
url: "https://www.youtube.com/watch?v=pN-LfxNFiTc"
duration: "PT10M49S"
topics:
  - context engineering
  - RAG
  - GraphRAG
  - retrieval
  - AI governance
  - agentic AI
---

# How RAG, GraphRAG, and Context Engineering Improve AI Performance

## One-sentence summary

Martin Keen argues that context, not raw model reasoning, is often the bottleneck for useful AI systems, and presents context engineering as an infrastructure problem requiring connected access, a knowledge layer, precision retrieval, and runtime governance.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:31]** Keen says one of the biggest inhibitors to getting an AI model to do what you want may not be the model itself but context. He acknowledges that frontier coding models can perform well while still being confidently wrong.
- **[00:31–01:25]** He attributes many failures less to basic model reasoning and more to failing to know what information is relevant. He defines context engineering as an AI system's ability to discover the right data, understand what it means, and apply it correctly in real time within the constraints and governance of the environment.
- **[01:25–02:26]** In his meeting-preparation example, a model with no context produces a generic template, while a context-engineered system pulls in relevant support tickets and deal history and excludes an internal pricing discussion because the user's role lacks access.
- **[04:06–05:01]** Keen says the needed data is scattered across databases, document stores, APIs, SaaS platforms, cloud and on-premises systems, and varies in structure, freshness, and permissions. Delivering the right context at the right time with the right permissions is therefore an infrastructure problem.
- **[05:01–07:34]** He describes four requirements for a context-engineering solution: connected access through zero-copy federation, a knowledge layer that adds meaning and relationships, precision retrieval that filters by intent, role, time, and policy, and runtime governance enforced at retrieval and response time.
- **[07:34–08:25]** Keen describes basic RAG as chunking documents, embedding them into vectors, and performing similarity search at query time. He says it works well for simple lookups.
- **[08:25–09:17]** He contrasts basic RAG with agentic RAG, where an agent iteratively requests more data after inspecting results, and GraphRAG, which uses graph relationships to identify connected entities and then uses vector search to fill in detail within that scope.
- **[09:17–10:12]** Keen describes context compression as summarizing long documents or ranking relevance to maximize signal and minimize noise. He says that even with large context windows, more noise can mean worse results.

## Concepts

- Context engineering
- Retrieval-augmented generation (RAG)
- Agentic RAG
- GraphRAG
- Context compression
- Zero-copy federation
- Knowledge layer and entity resolution
- Precision retrieval
- Runtime governance
- Contextual intelligence

## Relevance to the book

This source supports Chapter 05's treatment of context, retrieval, memory, and building an evaluation-aware stack. It is also relevant to Chapter 04's discussion of agentic systems: agentic RAG and GraphRAG illustrate retrieval strategies that go beyond one-shot similarity search, while runtime governance connects context delivery to permissions and policy enforcement.

## Transcript

The full transcript is
[`transcripts/transcript_pN-LfxNFiTc.md`](transcripts/transcript_pN-LfxNFiTc.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
