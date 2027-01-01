---
video_id: "XN3xNJvWXsc"
title: "Essential Skills for Becoming an AI Engineer: RAG, AI Agents, & More"
channel: "IBM Technology"
speaker: "Cedric Clyburn"
published: 2026-09-13
url: "https://www.youtube.com/watch?v=XN3xNJvWXsc"
duration: "PT10M54S"
topics:
  - ai engineering skills
  - career path
  - retrieval-augmented generation
  - embeddings
  - ai agents
  - deployment and observability
---

# Essential Skills for Becoming an AI Engineer: RAG, AI Agents, & More

## One-sentence summary

Cedric Clyburn argues that AI engineering is the discipline of building
systems around existing foundation models rather than training them, and lays
out a three-tier skill stack — non-AI foundations, RAG and agents, then
deployment and observability — that learners should work through in order.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:27–00:58]** Because AI coding tools make code generation easy, the
  hard part is no longer writing code but judgment: how to structure
  applications, what to build, and why one approach beats another. Clyburn
  argues that judgment is something a class cannot always teach but that you
  can learn by building.
- **[01:23–02:19]** An AI engineer is not a machine learning researcher.
  Researchers train foundation models from scratch, publish papers on new
  architectures, and typically need deep math and an advanced degree; AI
  engineers take existing frontier or open-source models and wire them into
  systems by connecting them to data, tools, external information, memory
  loops, and guardrails. His framing: researchers build the engine, AI
  engineers build the car.
- **[02:19–02:53]** The skill stack has three tiers, and the order matters.
  He warns that people often skip the foundation and jump straight to
  building or deploying agents, then spend a lot of time relearning the
  basics.
- **[02:53–04:30]** Tier one is the non-AI-specific foundation: Python
  (fluent enough to read code and understand what your agent writes, since
  libraries like PyTorch and TensorFlow run on it), Git, command-line
  utilities, and Linux (which many AI tools use underneath), plus APIs —
  making programmatic model calls, handling responses, and dealing with rate
  limits. He describes every AI solution as well-structured API calls between
  application, model, tools, and services.
- **[04:30–06:38]** Tier two begins with embeddings and vector search:
  converting text from formats like PDFs into numerical vectors and searching
  by similarity so a system captures meaning rather than matching keywords.
  This feeds RAG, where documents are chunked, embedded, and stored, and
  retrieved chunks are combined with the user's question in the LLM's context
  window so answers about company policies or legal documents are grounded
  instead of hallucinated. He claims almost every company experimenting with
  AI wants some version of RAG.
- **[07:04–07:57]** Agents and tool use are described as the most in-demand
  applied AI skill right now, because agents move from answering questions to
  actually doing things. Unlike a workflow that follows a predefined path, an
  agent dynamically decides what to do next, calls tools, observes results,
  and loops; building those loops reliably and at scale is what he says makes
  a good AI engineer.
- **[07:57–08:59]** Tier three is shipping and operations: containerization
  and Kubernetes to deploy agents (and sometimes models) across environments
  in hybrid cloud; observability to understand why an agent made a final
  decision across its database and model calls; and monitoring for token
  spend and security. He notes AI dev tools make this area dramatically
  faster, whether deploying on bare metal or via hosted cloud services.
- **[08:59–09:47]** He names the most common production use cases he sees:
  RAG knowledge systems powering HR services, hospitals, and chatbots; agents
  that query databases and visualize data, doing work previously limited to a
  subject matter expert; and AI-assisted deployment that helps engineers ship
  code in hours rather than weeks. He encourages learners to build projects
  in these areas around their own interests.

## Concepts

- AI engineer versus machine learning researcher
- Three-tier AI engineering skill stack
- Python, Git, Linux, CLIs, and APIs as foundations
- Embeddings and vector similarity search
- Retrieval-augmented generation (RAG) pipelines
- Agents, tool use, and dynamic decision loops
- Containerization, Kubernetes, and hybrid cloud deployment
- Observability, monitoring, and token cost control

## Relevance to the book

This source maps directly onto the book's chapter progression: the tier-one
foundations (Python, Git, Linux, APIs) underpin Chapter 01 and Chapter 03,
the model-versus-application distinction belongs to Chapter 02, and the
tier-two material on embeddings, RAG, and agent loops supports Chapter 04 and
the context-engineering discussion in Chapter 05. The tier-three emphasis on
containerization, observability, and monitoring reinforces the evaluation and
operations material in Chapter 05, and the framing of AI engineering as
building systems around existing models is a useful orientation for readers
deciding where to start.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_XN3xNJvWXsc.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
