---
video_id: "JB2P5Gk23VI"
title: "RAG's Evolution: From Simple Retrieval to Agentic AI"
channel: "IBM Technology"
speaker: "Sam Anthony"
published: 2026-05-05
url: "https://www.youtube.com/watch?v=JB2P5Gk23VI"
duration: "PT8M48S"
topics:
  - retrieval-augmented generation
  - semantic search
  - hybrid retrieval
  - LLM limitations
  - agentic RAG
  - information retrieval
---

# RAG's Evolution: From Simple Retrieval to Agentic AI

## One-sentence summary

Sam Anthony traces information retrieval from keyword matching through semantic and hybrid search to RAG and agentic RAG, arguing that the hardest part of AI is not generating answers but deciding what to retrieve and how to reason over it.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:28–01:06]** Early search systems used inverted indices mapping keywords to documents, with ranking methods such as TF-IDF or BM25. Anthony says this keyword-matching approach still powers much of the internet but does not understand language, treating words as symbols rather than meaning.
- **[01:31–02:09]** Semantic search represents text as vectors learned by large neural networks trained on massive text corpora. Anthony claims similar concepts end up close together in this representation even when different words are used.
- **[02:38–03:04]** Semantic search complemented rather than replaced keyword search. Hybrid systems emerged to combine keyword precision with semantic recall, which Anthony describes as approximating understanding rather than only matching text.
- **[03:34–04:00]** LLMs predict likely next tokens from patterns learned during training rather than retrieving facts. Anthony says their knowledge is limited to the documents and time period covered by that training.
- **[04:26–05:02]** RAG addresses that limitation by searching an external knowledge base and using retrieved documents to augment the LLM prompt. Anthony says this gave LLMs a form of external memory, enabling citations, adaptation to new information, and specialized-domain use without costly retraining.
- **[05:30–05:55]** Traditional RAG pipelines were linear: documents were embedded offline, retrieved once at query time, and passed to the model. Anthony says this reduced hallucinations but could not adapt to new scenarios, leaving the answer only as good as the search itself.
- **[05:55–06:29]** Later RAG pipelines added rerankers, query rewriting or expansion, and hybrid retrieval. Anthony describes these as more accurate but still fundamentally static, with a predetermined pipeline.
- **[06:57–08:14]** Agents shift RAG from a fixed pipeline to autonomous decision-making: an agent decides whether retrieval is needed, where to search, what to ask, and when enough information has been gathered. Anthony says agentic RAG can compare sources, validate claims, refine queries, iterate, invoke APIs, pull from multiple knowledge bases, and incorporate multimodal data for multistep research and cross-document synthesis.

## Concepts

- Inverted indices and keyword search
- TF-IDF and BM25 ranking
- Semantic search and embeddings
- Hybrid retrieval
- LLM training-data limitations
- Retrieval-augmented generation
- Rerankers and query rewriting
- Agentic RAG and retrieval as a reasoning tool
- Multistep research and cross-document synthesis

## Relevance to the book

This source supports Chapter 05's discussion of context, memory, and evaluation by showing why retrieval quality bounds answer quality and why static pipelines give way to agent-directed retrieval. It also connects to Chapter 04's treatment of agents and harnesses: retrieval becomes a tool invoked during reasoning rather than a fixed preprocessing step.

## Transcript

The full transcript is
[`transcripts/transcript_JB2P5Gk23VI.md`](transcripts/transcript_JB2P5Gk23VI.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
