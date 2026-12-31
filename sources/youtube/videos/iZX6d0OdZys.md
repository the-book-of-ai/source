---
video_id: "iZX6d0OdZys"
title: "What Is MLflow? Tracing AI Agents & LLM Workflows"
channel: "IBM Technology"
speaker: "Legare Kerrison"
published: 2026-09-17
url: "https://www.youtube.com/watch?v=iZX6d0OdZys"
duration: "PT9M38S"
topics:
  - LLM observability
  - MLflow tracing
  - multi-agent systems
  - LLM-as-a-judge
  - OpenTelemetry
  - evaluation
---

# What Is MLflow? Tracing AI Agents & LLM Workflows

## One-sentence summary

Legare Kerrison argues that request-level monitoring cannot explain why a
multi-agent application produced a wrong answer, and presents MLflow tracing,
LLM-as-a-judge evaluation, a prompt registry, and OpenTelemetry-based export as
the observability stack needed to debug and govern agentic systems in
production.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–01:29]** Traditional dashboards report HTTP status codes, error
  rates, and response times, so a request can return "200 OK" in 2.3 seconds
  while the user still receives a wrong answer. Kerrison argues multi-agent
  systems require visibility into whether the agent called the wrong tool, an
  MCP server returned empty data, or LLM calls burned tokens on a stale prompt
  — concerns he frames as new to the AI era.
- **[01:29–01:57]** He describes MLflow as an OpenTelemetry-compatible platform
  that captures inputs, outputs, and metadata from every step of a request
  after the user sends it, and states the video will cover tracing, evaluating
  agent quality with LLM judges, and configuration choices that separate a demo
  from a production deployment.
- **[02:24–03:56]** In his mortgage-lending example, a FastAPI service routes
  to five agents with different personas (prospector, borrower, loan officer,
  underwriter, and a CEO assistant for internal analytics) that call databases,
  LLMs, and MCP servers. He names four failure modes that hide in the gaps:
  silent tool failures where an agent answers confidently from empty MCP data,
  cascading latency where a slow database query delays an LLM call and the
  bottleneck is invisible, context overflow where an oversized prompt fails
  with a cryptic error while the user sees a generic timeout, and
  nondeterminism, which he says removes any quality baseline and becomes a
  compliance problem in a regulated domain like lending.
- **[03:56–04:56]** MLflow's core observability primitive is the trace, a
  complete record of one request composed of spans — a single LLM call, tool
  invocation, or database query — organized into a parent-child tree showing
  what called what, with what inputs and outputs, and how long each step took.
  He says traces also carry token counts, per-step latency, tool parameters,
  prompt-completion pairs, and database results, and can be tagged with user
  and session IDs so an agent's decision path can be replayed; during the inner
  loop of development, a notebook allows prompt tweaks and evals with fast
  feedback before users hit the system.
- **[04:56–06:24]** Alongside deterministic scores such as regex checks, exact
  match, and latency thresholds, Kerrison describes LLM-as-a-judge scoring,
  where a second model grades agent output against criteria including tool call
  correctness, call efficiency (minimal steps versus wandering), relevance,
  safety, and guidelines — natural-language compliance instructions such as
  "be helpful, never promise a rate, keep it professional." He also presents
  the prompt registry, which versions system prompts like Git.
- **[06:24–08:18]** He offers four production tips: point `--backend-store-URI`
  at Postgres or MySQL because the default file-based backend "falls over with
  concurrent writers," put artifacts on object storage, and run behind an auth
  proxy on Kubernetes or OpenShift since MLflow ships with no authentication
  story of its own; enable asynchronous trace logging so spans ship in the
  background rather than in the request path, and add sampling under heavy
  traffic while always keeping 100% of errors; choose the judge model
  deliberately, since judges default to a hosted OpenAI model that may be a
  non-starter in enterprise or air-gapped environments, and budget for judge
  cost because every judge call is an LLM call — 500 examples scored by five
  judges means 2,500 inference requests; and run evaluations in CI as a quality
  gate, wiring `mlflow.genai.evaluate()` into the pipeline with the prompt
  registry plus versioned eval runs providing the audit trail.
- **[08:18–09:25]** MLflow tracing is built on OpenTelemetry, so traces are not
  locked in and can be dual-exported to Jaeger, Grafana Tempo, or whatever
  backend a platform team already runs. He says MLflow integrates with dozens
  of LLM providers and agent frameworks, and that for supported frameworks a
  single `mlflow.langchain.autolog()` call at startup captures LangChain and
  LangGraph operations, LLM calls, tool invocations, and agent decisions with
  no changes to agent logic; custom Python glue code between frameworks can be
  decorated with `@mlflow.trace` to land in the same tree.

## Concepts

- Request-level monitoring versus LLM observability
- Traces and spans as a parent-child call tree
- Silent tool failures and empty MCP responses
- Cascading latency and context overflow
- Nondeterminism and quality baselines
- LLM-as-a-judge evaluation criteria
- Prompt registry and version control
- OpenTelemetry export and framework autologging

## Relevance to the book

This source is a direct fit for Chapter 05's evaluation and observability
material and for Chapter 04's treatment of agents and harnesses: it shows why
per-request HTTP telemetry is insufficient once a harness fans work out across
multiple agents and tools, and it names the artifacts — traces, spans, judge
scores, versioned prompts, CI quality gates — that make agent behavior
inspectable. The production tips (durable backend store, auth proxy, async
logging and sampling, judge cost budgeting, CI enforcement) also support the
book's argument that a working notebook demo and a deployable stack are
different engineering problems.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_iZX6d0OdZys.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
