---
video_id: "CNKGgOphAPM"
title: "LLM‑D Explained: Building Next‑Gen AI with LLMs, RAG & Kubernetes"
channel: "IBM Technology"
speaker: "Cedric Clyburn"
published: 2026-01-03
url: "https://www.youtube.com/watch?v=CNKGgOphAPM"
duration: "PT5M17S"
topics:
  - distributed inference
  - Kubernetes
  - LLM serving
  - retrieval-augmented generation
  - latency optimization
---

# LLM‑D Explained: Building Next‑Gen AI with LLMs, RAG & Kubernetes

## One-sentence summary

Cedric Clyburn explains LLM-D as an open-source distributed inference approach that uses an inference gateway, intelligent request routing, and prefill/decode disaggregation on Kubernetes to improve latency and cost for LLM workloads.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:56]** Clyburn compares AI inference to air traffic control: requests arrive with different sizes and needs, and LLM-D is presented as an open-source project that routes them across a Kubernetes cluster. He says the "D" stands for distributed and that the project is used for workloads such as RAG applications, agents, and coding assistants.
- **[00:56–01:50]** He contrasts a RAG-style request with many input tokens and few output tokens against a larger agentic request. He claims that ordinary round-robin balancing across uniform replicas can cause congestion and inter-token latency for these mixed workloads.
- **[01:50–02:39]** Because many LLM requests contain similar content, Clyburn says prefix routing or caching can route similar requests to similar workloads, reduce hardware-accelerated calculations, and increase throughput.
- **[02:39–03:37]** He describes an inference gateway that evaluates incoming prompts using current load, predicted latency, and the likelihood that data is already cached. An endpoint picker then processes requests in prefill and decode phases.
- **[03:37–04:29]** Clyburn says LLM-D disaggregates prefill and decode so prefill can use high-memory GPUs while decode scales separately, with both using the same KV cache for similar requests. He claims this improved P90 latency by three times and time to first token by 57 times.
- **[04:29]** He connects these improvements to service-level objectives and quality-of-service agreements for high-demand or mission-critical AI workflows.

## Concepts

- Distributed LLM inference
- Kubernetes-based serving
- Inference gateway and endpoint picker
- Prefill and decode disaggregation
- KV cache and prefix routing
- Inter-token latency and time to first token
- Service-level objectives and quality of service

## Relevance to the book

This source supports Chapter 03's discussion of serving models and Chapter 05's treatment of building an inference stack. It also connects to production concerns in Chapter 06+, especially routing, latency targets, and capacity management for LLM workloads.

## Transcript

The full transcript is
[`transcripts/transcript_CNKGgOphAPM.md`](transcripts/transcript_CNKGgOphAPM.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
