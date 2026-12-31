---
video_id: "4Vg2aVtrX8k"
title: "Building AI Agents for Real-World Problems & Workflows"
channel: "IBM Technology"
speaker: "Shailaja Patel-Pranav"
published: 2026-06-18
url: "https://www.youtube.com/watch?v=4Vg2aVtrX8k"
duration: "PT7M53S"
topics:
  - ai agents
  - agentic workflows
  - production systems
  - human-in-the-loop
  - policy governance
  - orchestration
---

# Building AI Agents for Real-World Problems & Workflows

## One-sentence summary

Shailaja Patel-Pranav argues that the hard part of production AI agents is
not reasoning but reliably orchestrating actions across multiple systems while
respecting policies, timing constraints, exception handling, and human
oversight.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:26]** Impressive demos of agents that plan, reason, and act
  across tools do not answer the real question, which is what it takes to make
  an agent effective in real-world environments.
- **[00:26–00:49]** Agents often fall short when moving from demo into
  production not because the technology is incapable, but because real-world
  problems are complex, constrained, and interconnected; the speaker therefore
  focuses on how agents behave in practice when embedded in real systems.
- **[00:49–01:16]** Most real-world agent problems share the same core
  challenges: they span multiple systems, involve many policies, approvals, and
  rules, must fit into existing workflows, and require the human to stay in the
  loop.
- **[01:16–01:56]** Successful agents are not standalone decision makers but
  coordination layers that maintain context, orchestrate actions across
  systems, enforce rules, and decide when control transitions to a human; a
  common pattern is coordinating a sequence of actions across systems while
  managing state, timing, rules, and exceptions.
- **[01:56–02:54]** Employee onboarding illustrates this pattern: agents do not
  replace people but use context-based signals such as role, location, and
  start date to sequence actions across systems, monitor workflow state, and
  flag deviations — and the hard part is reliably orchestrating systems under
  policy and timing constraints, not reasoning.
- **[02:54–03:50]** A second recurring pattern is policy-governed action
  execution, where risk, rules, and access control shape what actions are
  permitted; in IT support, an effective agent interprets request intent,
  evaluates applicable policies, executes permitted low-risk actions
  automatically, and escalates ambiguous or high-risk cases.
- **[04:18–05:08]** A third pattern is operating inside well-defined processes
  where exceptions are the real challenge, such as invoice processing or order
  management; the happy path is straightforward, and the complexity lies in
  missing data, mismatched data, and non-standard conditions, so agents add
  value by handling predictable flows consistently and surfacing only
  exceptions for human review.
- **[05:40–07:23]** A fourth pattern is triaging and routing large volumes of
  incoming work, as in customer service, where humans still resolve issues but
  agents apply priority, context, and routing decisions consistently at scale;
  across all patterns, successful agents are narrowly scoped, orchestrate
  across systems, apply rules, keep humans in the loop, and are designed for
  integration rather than isolation — the real power is alignment with real
  workflows, limits, and control structures.

## Concepts

- Demo-to-production gap for AI agents
- Agents as coordination layers rather than standalone decision makers
- Multi-system orchestration with state, timing, and exception management
- Policy-governed action execution and explicit control boundaries
- Human-in-the-loop escalation for ambiguous or high-risk cases
- Exception handling in structured processes (invoice, order management)
- Triage and routing of high-volume work at scale
- Narrow scoping and integration-first agent design

## Relevance to the book

This source supports Chapter 04 (Agents & Harnesses) by framing agents as
coordination layers embedded in existing workflows rather than autonomous
decision makers, and Chapter 05 (Building a Stack / Context Engineering /
Evaluation) by emphasizing policy enforcement, exception surfacing, and
human-in-the-loop control boundaries as design requirements. It is a useful
counterweight to capability-focused demos: the speaker's claim is that
reliability comes from scoping, rules, and accountability rather than raw
reasoning ability.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_4Vg2aVtrX8k.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
