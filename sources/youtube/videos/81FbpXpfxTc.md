---
video_id: "81FbpXpfxTc"
title: "AI Models as a Service: Powering Agentic AI, Privacy, & RAG"
channel: "IBM Technology"
speaker: "Cedric Clyburn"
published: 2026-03-24
url: "https://www.youtube.com/watch?v=81FbpXpfxTc"
duration: "PT10M31S"
topics:
  - models as a service
  - sovereign AI
  - retrieval-augmented generation
  - agentic AI
  - API gateways
  - observability
---

# AI Models as a Service: Powering Agentic AI, Privacy, & RAG

## One-sentence summary

Cedric Clyburn describes models-as-a-service as an API-gateway pattern for serving multiple models internally, giving organizations control over cost, model lifecycle, privacy, governance, and observability while still supporting RAG and agentic AI.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:37–01:22]** Organizations deploying private or sovereign AI need to control costs, protect data privacy and sovereignty, apply governance, and scale access from a few engineers to entire teams and end users.
- **[01:22–02:02]** Models-as-a-service is presented as a pattern for serving multiple vision or language models through one API, with transparency into GPU billing, data privacy, governance, and observability at the API gateway.
- **[03:31–04:13]** The speaker contrasts renting third-party model access with running models internally, claiming internal operation gives control over cost, model access, and maintenance.
- **[04:13–04:48]** Model deprecation can force developers to upgrade, and changes in prompt templates or model behavior between versions can create bugs and downstream maintenance work.
- **[05:46–06:08]** In sensitive environments such as healthcare and financial services, third-party LLM use can introduce data-leakage risk, so data, applications, and hardware are often kept on-premises or in hybrid environments.
- **[07:02–07:38]** The proposed architecture starts with OpenShift or Kubernetes for infrastructure and orchestration across on-premises, cloud, and edge environments, bringing GPUs together for dynamic scaling.
- **[08:05–08:39]** An API gateway is described as adding enterprise capabilities such as rate limiting, authentication, usage tracking, and observability for model endpoints.
- **[09:23–09:58]** Centralized models-as-a-service infrastructure is claimed to let multiple teams independently scale AI efforts while maintaining cost control, data privacy, and control over AI adoption.

## Concepts

- Models as a service
- Sovereign and private AI
- API gateway
- Model lifecycle and deprecation
- Retrieval-augmented generation
- Agentic AI and MCP
- Kubernetes, OpenShift, vLLM, and KServe
- Observability with Prometheus, Grafana, and Jaeger

## Relevance to the book

This source connects to Chapter 03's discussion of local and private model serving, Chapter 04's treatment of agent infrastructure and tool calls, and Chapter 06's concerns around governance, privacy, and production operations. It is useful for explaining how an internal model-serving layer can centralize access control, lifecycle management, and observability for RAG and agentic applications.

## Transcript

The full transcript is
[`transcripts/transcript_81FbpXpfxTc.md`](transcripts/transcript_81FbpXpfxTc.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
