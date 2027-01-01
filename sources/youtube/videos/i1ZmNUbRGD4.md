---
video_id: "i1ZmNUbRGD4"
title: "AI Agents vs Business Rules: Which Should Make Decisions?"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-08-20
url: "https://www.youtube.com/watch?v=i1ZmNUbRGD4"
duration: "PT10M25S"
topics:
  - business rules engines
  - AI agents
  - determinism
  - guardrails
  - human-in-the-loop
  - enterprise decision automation
---

# AI Agents vs Business Rules: Which Should Make Decisions?

## One-sentence summary

Martin Keen contrasts deterministic business rules engines with probabilistic
LLM-based agents and argues that the practical answer is a hybrid flow where
cheap, auditable rules handle clear-cut decisions first and agents are escalated
to for messy data or judgment calls, with deterministic guardrails and human
review above a threshold.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:26–01:05]** Keen defines a business rule as logic a person wrote down
  explicitly in a rules engine, structured as conditions plus an action — for
  example, approve a refund if the order is under 30 days old and the item was
  not marked as a final sale.
- **[01:05–01:44]** An AI agent does not work from written rules; it is given a
  goal, context about the situation, and access to tools it is allowed to call,
  and it works out the steps itself.
- **[02:08–02:39]** A rules engine checks facts against conditions using simple
  boolean logic, so the output is a fixed function of the input — which is what
  Keen means by deterministic.
- **[02:39–03:45]** Agents are built on large language models that predict next
  tokens and pick from a probability distribution over possible responses, so
  approve may be the most likely outcome while deny still carries some
  probability; running the same request twice can yield different calls.
- **[04:09–05:06]** Keen argues business rules fit well-defined decisions with
  structured inputs — refund policies, loan eligibility checks, insurance
  pricing tiers — and add auditability (the rule is its own explanation),
  unit-testable branches, and no AI inference cost.
- **[05:06–05:58]** Agents are for cases where the logic cannot be written down
  ahead of time because the result depends on understanding context: messy or
  unstructured input, unanticipated cases, or judgment calls such as whether a
  stated reason for a return is legitimate.
- **[05:58–07:42]** Keen recommends running both together: rules go first
  because they are comparatively cheap and quick, auto-approving or declining
  clear-cut requests, and only requests the rules cannot decide are escalated.
- **[07:42–09:51]** Escalated requests reach an agent that can handle
  unstructured input and choose tools itself — such as a vision model for a
  photo of a defective blender or a query to the order system — but its
  recommendation then passes through deterministic guardrails, with
  human-in-the-loop review for anything above a certain threshold.

## Concepts

- Business rules engines and explicit condition/action logic
- Deterministic versus probabilistic decision-making
- Next-token prediction and sampling from a probability distribution
- Structured versus unstructured input
- Tool calling and agent-selected tool sequences
- Auditability and unit testing of rule branches
- Hybrid rules-first escalation architecture
- Deterministic guardrails and human-in-the-loop thresholds

## Relevance to the book

This source is a direct fit for Chapter 04 (Agents & Harnesses) and Chapter 05
(Building a Stack / Context Engineering / Evaluation). It gives a clear
vocabulary for the determinism-versus-probability trade-off, shows where tool
calling and context expansion justify an agent, and models a layered
architecture in which deterministic guardrails and human review wrap
probabilistic model output — a useful pattern for evaluation and safety
discussion.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_i1ZmNUbRGD4.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
