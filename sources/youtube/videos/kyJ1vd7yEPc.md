---
video_id: "kyJ1vd7yEPc"
title: "AI Is Exposing Your Data: An AI Security Problem You Can't See"
channel: "IBM Technology"
speaker: "Jeff Crume"
published: 2026-09-27
url: "https://www.youtube.com/watch?v=kyJ1vd7yEPc"
duration: "PT11M29S"
topics:
  - AI security
  - data lineage
  - data loss prevention
  - RAG pipelines
  - AI agents
  - compliance
---

# AI Is Exposing Your Data: An AI Security Problem You Can't See

## One-sentence summary

Jeff Crume argues that sensitive data flows through every layer of a modern AI
architecture — training data, prompts, RAG sources, context and policy, tools,
vector databases, and spawned agents — and that traditional DLP cannot trace
that movement, so organizations need continuous, AI-aware classification,
lineage-driven risk visibility, and unified investigation across both the
workload and workforce streams.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–01:08]** Crume cites a study finding that 31% of organizations had a
  data privacy violation due to an AI-related incident. He points to shadow AI
  projects that lack the security controls policy would require, and to public
  cloud chatbots where a user may paste a sensitive spreadsheet that then
  becomes effectively public because the provider can use it to train models.
- **[01:08–01:35]** He frames three questions organizations must answer: what
  data did the AI use, where did it get that data, and how do we manage AI data
  exposure proactively. Traditional DLP and AI tools, he claims, cannot answer
  these questions.
- **[01:35–02:31]** He walks through a high-level architecture: training data
  feeding a model; a user prompt; retrieval-augmented generation adding other
  data sources; context or policy that may itself contain sensitive material;
  and agents that call tools which write code, access databases, or spawn
  further agents.
- **[03:57–04:51]** He argues sensitive information is "all over" this
  architecture and flowing through it. Organizations need to know what
  sensitive data AI is using, what is exposed, whether it was authorized and
  governed, how to investigate what happened, and how to enable adoption
  without creating security gaps — viewed through a workload stream (inside AI
  systems) and a workforce stream (employee use).
- **[04:51–06:06]** For the workload stream, he says you must look inside AI
  apps, RAG pipelines, and vector databases, and track data transformations —
  because searching only for the original form of the data may miss a leak
  after it has been transformed. You must be able to show sources,
  transformations, and destinations.
- **[06:06–07:04]** For the workforce stream, he calls for monitoring file
  uploads and downloads, copy-paste operations, derived "child" files, and how
  employees consume and share information — all within a unified end-to-end
  visibility and protection platform.
- **[07:04–09:00]** He lists platform requirements: lineage showing source,
  AI processing, and endpoint destination; policies shared and enforced across
  both streams; a single pane of glass rather than disconnected monitors; and
  proactive risk identification. He then describes three discovery lenses —
  agentic platform discovery (who prompted which model, which agent ran, which
  MCP tool was called), endpoint DLP discovery (agents, extensions, MCP
  servers, files, memory, digital residue on devices), and cloud or on-prem
  discovery (data sources, classification, sensitivity, ownership) — noting
  that each sees only part of the picture.
- **[09:00–10:57]** He argues the requirements are: continuous, AI-aware
  automated data classification and discovery across all platforms covering
  PII, PHI, financial data, and intellectual property; lineage-driven risk
  visibility across RAG and agent transformations; context-aware intelligent
  investigation that cuts investigation time from weeks to minutes; and
  compliance reporting against GDPR, the EU AI Act, SOC 2, ISO 27001, and
  HIPAA. He closes with the analogy that data is the lifeblood of AI and that
  without monitoring you could be hemorrhaging without knowing it.

## Concepts

- Shadow AI and unsanctioned AI deployments
- Public chatbot data exposure and model training reuse
- Data loss prevention (DLP) limits for AI systems
- Retrieval-augmented generation and vector databases
- Data lineage and transformation tracking
- Agentic platform discovery and MCP tool invocation
- Endpoint DLP discovery and digital residue
- AI-aware classification, investigation, and compliance reporting

## Relevance to the book

This source supports Chapter 04 and Chapter 05 by mapping where context,
retrieval, tools, and agent spawning introduce data exposure, and by arguing
that observability must follow data lineage rather than only inventory tools.
It also informs the evaluation and governance material: classification,
investigation, and compliance reporting are presented as operational
requirements, and the appendix ai-tools directory can use the three discovery
lenses (agentic platform, endpoint DLP, cloud/on-prem) as a taxonomy for
categorizing security tooling.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_kyJ1vd7yEPc.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
