---
video_id: "i36R5orEXYQ"
title: "4 Ways AI Agents Should Behave for Smarter Systems"
channel: "IBM Technology"
speaker: "Grant Miller"
published: 2026-03-08
url: "https://www.youtube.com/watch?v=i36R5orEXYQ"
duration: "PT13M24S"
topics:
  - AI agents
  - agent architecture
  - least privilege
  - human-in-the-loop
  - agent risk classification
  - agentic security
---

# 4 Ways AI Agents Should Behave for Smarter Systems

## One-sentence summary

Grant Miller argues that agentic systems should be built as collaborating
specialist agents rather than "super agents," and proposes classifying each
agent by capability and risk to decide how much autonomy, access, persistence,
and human oversight it should receive.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:26–01:57]** The "super agent" that can do anything is a Hollywood view;
  Miller argues agents should instead be a set of collaborating agents, each
  with a specific task, working together to complete a larger process. He uses
  a road project as an analogy: separate agents direct work, manage the system,
  and file reports.
- **[01:57–02:49]** Two things to avoid are "super agency" (too much freedom to
  act) and over-privilege (too many permissions). Defining agency means
  specifying which actions an agent may take — read, write, delete, or update.
- **[02:49–03:46]** The desired properties are minimizing actions and access for
  each task — which he frames as high cohesion between an agent, its single
  task, and the access that task requires — and having agents collaborate rather
  than one agent doing everything.
- **[04:40–05:39]** Agents should be placed on a spectrum of risk and
  capability. Low risk means little damage if something goes wrong; high risk
  means connection to sensitive systems. Low capability means little reasoning
  and predetermined actions; high capability means the agent reasons about what
  it interacts with and what it does.
- **[05:39–07:48]** He maps this into a two-by-two matrix with examples: a
  style-guide editor (high capability, low risk), a RAG model over an internal
  wiki (low capability, low risk), a finance data extractor with read-only
  access to sensitive data (low capability, high risk), and an accounts-payable
  agent that initiates payments (high capability, high risk). The low-risk
  quadrant resembles systems operated today; the high-risk, high-capability
  quadrant deserves the most focus.
- **[09:34–10:51]** High-capability agents should be ephemeral — created, given
  a task, and retired — because their reasoning is non-deterministic and their
  path changes each time. They should also have dynamic access: permissions to
  connect to a tool and to read, write, or delete are assessed per path based on
  the context of what the agent is trying to accomplish.
- **[10:51–11:22]** Lower-capability agents can be persistent and use
  traditional non-human identities such as API keys, credentials, and
  certificates, with agentic reasoning applied to the action.
- **[11:22–12:51]** For high-risk, high-capability agents, Miller recommends a
  human in the loop before consequential actions — for example, approving a
  payment before it is issued. High-risk, low-capability agents can rely on
  extra business controls similar to today's systems. He closes by summarizing
  the approach as a two-by-two matrix of capability and risk governing how
  agents should behave.

## Concepts

- Super agency versus collaborating specialist agents
- Over-privilege and least-privilege action scoping
- High cohesion between agent, task, and access
- Risk and capability spectrum
- Two-by-two agent classification matrix
- Ephemeral versus persistent agents
- Dynamic, context-based access assessment
- Non-human identities (API keys, credentials, certificates)
- Human-in-the-loop approval
- Business controls for high-risk agents

## Relevance to the book

This source supports Chapter 04's treatment of agent harnesses and
orchestration: rather than one general-purpose agent, decompose work into
specialist agents with narrow tasks and explicit collaboration. It is also
directly useful for Chapter 06's security and governance discussion, supplying
a simple risk/capability matrix for deciding when to use ephemeral agents,
dynamic scoped permissions, traditional non-human identities, or human
approval gates.

## Transcript

The full transcript is
[`transcripts/transcript_i36R5orEXYQ.md`](transcripts/transcript_i36R5orEXYQ.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
