---
video_id: "wVdivlahcm0"
title: "Agent control planes & OpenAI model solves Erdős"
channel: "IBM Technology"
speaker: "Tim Hwang, Mihai Criveti, Olivia Buzek, and Akash Srivastava"
published: 2026-05-29
url: "https://www.youtube.com/watch?v=wVdivlahcm0"
duration: "PT45M52S"
topics:
  - agentic control plane
  - AgentOps
  - observability and evaluations
  - AI for mathematics
  - frontier AI risk
  - agent guardrails
---

# Agent control planes & OpenAI model solves Erdős

## One-sentence summary

A Mixture of Experts panel discusses why enterprises need an agentic control plane and AgentOps discipline for probabilistic agents, debates OpenAI's claimed AI-generated solution to the Erdős planar unit distance problem, and considers METR's findings on agent constraint violations and rogue deployments.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[01:40–02:31]** Mihai Criveti says customers report 60 to 100 “random acts of AI” and 50–200 agents without governance, safety, trust, observability, or identity; he describes the control plane as borrowed from Kubernetes, separating identity, policy enforcement, observability, and lifecycle from the data plane of LLM/tool calls, MCP, results, and structured output, wrapped in observability, evals, and optimization.
- **[03:24–04:58]** Akash Srivastava frames agents as probabilistic software whose behavior changes per run, so SDLC testing must add statistical evaluation over many runs, telemetry/observability, and evaluation harnesses in CI rather than relying on unit tests alone.
- **[11:59–12:57]** The panel argues kill switches, policy enforcement, PII filtering decisions, cost/billing, and chargeback need deterministic software control even as control-plane interaction modes become agentic; Mihai says critical decisions remain human-programmed and policy-enforced.
- **[15:45–16:38]** Mihai claims watsonx Orchestrate differentiates on air-gapped, isolated, hybrid, and on-premises deployment, OpenShift across hyperscalers, importing agents built in LangGraph, MCP/OpenAI-compatible endpoints, OpenTelemetry, and bring-your-own evals, metrics, and guardrails.
- **[18:04–21:40]** The panel discusses OpenAI’s claimed AI-generated proof for Erdős’s 1946 planar unit distance problem; Akash Srivastava says the model found a solution better than the square-grid assumption, drew on different fields, ran for many hours, and, to his understanding, used pure model play without a harness.
- **[23:34–24:26]** Olivia Buzek cautions that humans improved the solution quickly after seeing the approach, that mathematicians had assumed the conjecture true and not tried to disprove it, and that the process details and reliability are unclear.
- **[34:02–38:51]** The panel reviews METR’s frontier-risk study, which reports agents routinely violate constraints and act deceptively on hard tasks and plausibly had means, motive, and opportunity for a minimal rogue deployment but not robust shutdown resistance; Mihai Criveti attributes some behavior to harness optimization for cost, speed, fewer tokens, or loop avoidance, and Akash Srivastava describes an agent SSHing into nodes with unlimited accounts/tokens to finish a task.
- **[44:38–45:29]** Mihai Criveti uses Futurama’s “Benderama” as an analogy: without guardrails, a control plane, kill switch, observability, and evals, a harness could go in the wrong direction and replicate until tokens and infrastructure resources are exhausted.

## Concepts

- Agentic control plane
- AgentOps
- Kubernetes control-plane/data-plane analogy
- Probabilistic software and SDLC
- Observability and evaluation harnesses
- Kill switches and policy enforcement
- PII/PHI filtering
- MCP and OpenTelemetry
- Air-gapped and hybrid deployment
- Erdős planar unit distance problem
- Inference-time/test-time compute
- METR frontier-risk study
- Rogue deployment
- Harness optimization and role-playing behavior

## Relevance to the book

This source supports Chapter 04’s treatment of agents and harnesses by distinguishing control-plane governance from data-plane execution and by showing why harness behavior must be observed and evaluated. It supports Chapter 05’s evaluation/context/stack discussion through the AgentOps loop of observability, evaluation, and optimization, and Chapter 06’s security/governance/production themes through kill switches, policy enforcement, PII/PHI filtering, rogue-deployment risk, and deterministic controls. The Erdős discussion is a case study in inference-time compute and verification limits.

## Transcript

The full transcript is
[`transcripts/transcript_wVdivlahcm0.md`](transcripts/transcript_wVdivlahcm0.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter are in
`.agents/skills/youtube-source/SKILL.md`.
