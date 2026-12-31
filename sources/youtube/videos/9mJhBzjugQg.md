---
video_id: "9mJhBzjugQg"
title: "Mainframe modernization explained: COBOL and AI"
channel: "IBM Technology"
speaker: "Tim Hwang, Skyla Loomis, Maryam Ashoori, and Kaoutar El Maghraoui"
published: 2026-02-27
url: "https://www.youtube.com/watch?v=9mJhBzjugQg"
duration: "PT44M4S"
topics:
  - mainframe modernization
  - COBOL
  - AI adoption
  - small language models
  - agent security
  - agent ops
---

# Mainframe modernization explained: COBOL and AI

## One-sentence summary

A Mixture of Experts episode in which Tim Hwang and IBM guests discuss AI-assisted mainframe modernization, the gap between AI hype and global adoption, and the accountability, evaluation, and policy controls needed for production agents.

## Key claims

These are the speakers' claims and estimates, taken from the timed transcript.

- **[01:37–03:13]** Skyla Loomis argues that mainframe modernization is often wrongly reduced to migration or replacing COBOL. She describes the mainframe as a fully engineered, fit-for-purpose stack and says COBOL compiles to optimized machine-level code; modernization can instead involve operations tooling such as Terraform, Ansible, and OpenTelemetry, plus data integration, eventing, and caching.
- **[04:10–04:58]** Loomis says most clients want to stay in COBOL and better understand their application space. The applications contain decades of undocumented business logic written by people who no longer work at the company, and AI tools can help developers understand and de-risk unfamiliar code.
- **[08:55–12:36]** Loomis describes IBM's approach as not relying on an LLM alone but combining it with static analysis and platform understanding for codebases of tens or hundreds of millions of lines. She says LLM-only translation risks hallucinations and errors, and clients often lack comprehensive tests; the approach is incremental, human-aided, and uses prompt and context engineering, with ROI as the focus.
- **[15:32–16:52]** Maryam Ashoori treats the viral visualization's claim that 84% of people have not used AI as an assumption, translating it to roughly 6.5–6.8 billion people. In a back-of-the-envelope estimate, one AI-assisted customer-care interaction per month for those people would require about 1 billion tokens and roughly 10 million H100 GPUs at 100 tokens per second per GPU, compared with an estimated global GPU count of 100,000 to the low millions.
- **[24:46–26:24]** Kaoutar El Maghraoui says small language models are critical for cheap, local AI but insufficient for deep multi-step reasoning and cross-domain synthesis. She describes a tiered architecture in which SLMs handle routine tasks, larger models act as escalation engines, and agents decide who to ask and when; she says adoption is also blocked by cost, latency, trust, and governance.
- **[31:33–33:46]** Ashoori says client advisory board members identified accountability as the top challenge for operating agents in production: who is accountable when things fail, how to audit lineage, how agent identity and access are managed, and how risk and compliance can enforce guardrails across third-party agents and tools.
- **[33:46–37:46]** Ashoori describes IBM's "agent ops" framing as transparency and traceability, evaluation, optimization, and policy enforcement, noting that evaluation is still immature and rapidly evolving. El Maghraoui adds that security by design must span layers: default-deny autonomy with approval gates, least-privilege agent identities, short-lived credentials, sandboxing, egress controls, policy enforcement between model outputs and tools, and memory/data controls.
- **[39:19–40:40]** Loomis says IBM already offers a domain-specific agentic framework on the mainframe and is working with partners on agents for operations, database administration, problem analysis, and business-analyst work. She says agent actions are tied to the invoking user's credentials, so an agent cannot do anything the user could not do; current agents focus on insight, analysis, and recommendations, with more actions possible as trust grows.

## Concepts

- Mainframe modernization and COBOL
- Static analysis and context engineering
- AI adoption and compute economics
- Small language models and tiered inference
- Agent accountability and identity
- Agent ops
- Security by design
- Policy enforcement and auditability

## Relevance to the book

This source supports Chapter 03's discussion of local and small models and hybrid inference, Chapter 04's treatment of agent harnesses, identity, permissions, and human-in-the-loop workflows, Chapter 05's focus on evaluation, context engineering, and memory/data controls, and Chapter 06's security and governance material. The mainframe discussion is a concrete legacy-system case for incremental, ROI-scoped modernization rather than wholesale migration.

## Transcript

The full transcript is
[`transcripts/transcript_9mJhBzjugQg.md`](transcripts/transcript_9mJhBzjugQg.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter are in `.agents/skills/youtube-source/SKILL.md`.
