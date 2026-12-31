---
video_id: "9iS-YYLIXiw"
title: "What is Human In The Loop with AI? How HITL Shapes AI Systems"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-03-17
url: "https://www.youtube.com/watch?v=9iS-YYLIXiw"
duration: "PT10M44S"
topics:
  - human-in-the-loop
  - AI agents
  - RLHF
  - active learning
  - human oversight
  - AI governance
---

# What is Human In The Loop with AI? How HITL Shapes AI Systems

## One-sentence summary

Martin Keen explains human-in-the-loop AI as a spectrum of human involvement across training, tuning, and inference, and argues that oversight should be placed strategically until a system earns enough trust to operate with less human involvement.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:37]** Human-in-the-loop is built around whether AI should perform a task on its own or whether a human must be involved somewhere in the process. As AI systems become more powerful and agents can run autonomously for hours, people must decide how much unsupervised work to allow.
- **[00:37–01:37]** Keen describes a spectrum: strict human-in-the-loop systems stop and wait for a person to approve before proceeding; human-on-the-loop systems operate autonomously while a human monitors and can veto or override; human-out-of-the-loop systems sense, decide, and act with no human intervention.
- **[01:37–03:18]** He offers examples: medical AI that flags potential tumors but requires a radiologist's final diagnosis; supervised self-driving where the driver must remain ready to take over; and high-frequency trading, where algorithms act faster than humans can react.
- **[03:18–05:46]** Human involvement can be injected at training time, tuning time, or inference time. At training time, supervised learning depends on human-provided labels, while active learning concentrates human labeling effort on the cases the model is least confident about.
- **[05:46–07:50]** At tuning time, RLHF collects human preference comparisons between model responses and uses them to train a separate reward model that coaches the original LLM through reinforcement learning. This incorporates human judgment without requiring a human at runtime.
- **[07:50–08:50]** At inference time, especially for agentic AI that takes actions, common patterns include confidence thresholds that route uncertain predictions to humans, approval gates before actions such as file-system changes, and escalation queues for edge cases.
- **[08:50–10:13]** Keen summarizes the contributions as knowledge from labeling, judgment from preference tuning, and guardrails from runtime oversight. He also notes trade-offs: human touch points create scalability bottlenecks, and human labeling can vary because of fatigue, bias, and subjectivity. The goal is not to keep humans in the loop forever but to move along the spectrum as trust is earned.

## Concepts

- Human-in-the-loop, human-on-the-loop, and human-out-of-the-loop
- Training-time, tuning-time, and inference-time oversight
- Supervised learning and active learning
- RLHF and reward models
- Confidence thresholds, approval gates, and escalation queues
- Scalability and consistency trade-offs in human oversight
- Trust and the AI deployment maturity curve

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses and approval gates, Chapter 05's treatment of evaluations and human feedback, and Chapter 06's governance and production concerns. It is useful for framing human oversight as a design choice distributed across training, tuning, and runtime rather than as a single binary switch.

## Transcript

The full transcript is
[`transcripts/transcript_9iS-YYLIXiw.md`](transcripts/transcript_9iS-YYLIXiw.md).
Cite ranges from the `[mm:ss]` prefixes in that file.
