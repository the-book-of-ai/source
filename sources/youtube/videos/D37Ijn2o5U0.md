---
video_id: "D37Ijn2o5U0"
title: "Why Agentic AI Fails: Infinite Loops, Planning Errors, and More"
channel: "IBM Technology"
speaker: "Meenakshi Kodati"
published: 2026-05-14
url: "https://www.youtube.com/watch?v=D37Ijn2o5U0"
duration: "PT12M45S"
topics:
  - agent failure modes
  - infinite loops
  - planning validation
  - tool permissions
  - agent monitoring
  - agent reliability
---

# Why Agentic AI Fails: Infinite Loops, Planning Errors, and More

## One-sentence summary

Meenakshi Kodati argues that agentic AI failures are predictable system-design problems—especially infinite loops, hallucinated planning, and unsafe tool use—and can be mitigated through termination conditions, validation, least-privilege permissions, and monitoring.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:27–01:09]** Kodati claims that agentic failures are now less likely to stem from model failure or prompt quality and more likely to come from flaws in system design. She defines an agentic system as more than an LLM with tools: it is a larger system that observes, plans, acts, and reflects iteratively.
- **[01:36–02:05]** She describes the infinite loop as the most common failure mode, where an agent repeatedly performs similar or identical tasks without making meaningful progress toward its goal.
- **[03:26–04:25]** According to Kodati, infinite loops arise from missing termination conditions, lack of action tracking, and lack of progress tracking, leaving the agent unable to tell whether retries are changing its approach or improving results.
- **[04:56–05:51]** She recommends mitigations such as maximum retries, maximum steps, or maximum runtime, plus action tracking to detect repeated searches and progress tracking to verify that retries produce better outcomes. She notes that loops waste compute and increase API costs.
- **[06:25–07:23]** Kodati defines hallucinated planning as producing a plan that is plausible but not possible—such as booking a flight through an unconfigured travel API or sending email without an email tool or address—because the agent assumes capabilities rather than checking constraints.
- **[07:53–08:48]** She attributes hallucinated planning to poorly defined tool capabilities, planning and execution without validation, and unchecked assumptions. Her mitigations include clear tool descriptions and schemas, a verifier agent between planning and execution, or a human in the loop for high-risk plans.
- **[09:49–10:43]** Kodati describes unsafe tool use as executing a technically valid but risky, destructive, or unintended action, often caused by overprivileged tools, missing approval workflows, and no clear distinction between read and write access.
- **[11:12–12:04]** She recommends least-agency permissions, approval workflows for high-risk tasks, and tiering tools by read, write, or delete access. She concludes that agentic failures are predictable consequences of too much autonomy, too little constraint, or inadequate monitoring.

## Concepts

- Infinite loops and termination conditions
- Action and progress tracking
- Hallucinated planning
- Tool schemas and capability descriptions
- Verifier agents and human-in-the-loop validation
- Unsafe tool use and overprivileged tools
- Principle of least agency
- Read/write/delete permission tiers
- Approval workflows and monitoring

## Relevance to the book

This source directly supports Chapter 04's discussion of agent harnesses, tool interfaces, planning, and execution control. It also connects to Chapter 05's emphasis on evaluation, tracing, and monitoring, and to Chapter 06's treatment of permissions, approval workflows, and governance for production agents.

## Transcript

The full transcript is
[`transcripts/transcript_D37Ijn2o5U0.md`](transcripts/transcript_D37Ijn2o5U0.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
