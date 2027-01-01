---
video_id: "tNQPNBQC5kg"
title: "Build, Reuse, or Hybrid? How Orchestration Powers Agentic AI"
channel: "IBM Technology"
speaker: "Katie McDonald and Brianne Zavala"
published: 2026-04-25
url: "https://www.youtube.com/watch?v=tNQPNBQC5kg"
duration: "PT6M8S"
topics:
  - agentic AI
  - orchestration
  - build vs. reuse
  - hybrid AI systems
  - governance
  - tool integration
---

# Build, Reuse, or Hybrid? How Orchestration Powers Agentic AI

## One-sentence summary

Katie McDonald and Brianne Zavala frame agentic AI adoption as a choice between building, reusing, or combining components, and argue that an orchestration layer is what coordinates tools, governance, identity, and handoffs into one coherent system.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[00:00–00:30]** A dinner-party analogy introduces two approaches with the same outcome: cooking from scratch for control over timing and ingredients, or assembling a meal using something already prepared while focusing effort elsewhere.
- **[00:30–01:08]** Teams face the same choice with agentic AI: build components, reuse existing ones, or mix them in a hybrid approach. The speakers say coordination is what makes any of those paths work.
- **[01:08–01:45]** Agentic AI is described as systems that plan, act, use tools, make decisions, and move tasks forward across the stack rather than only generating text. The orchestration layer manages task routing, applies policies, enforces identity, handles tool invocation, and coordinates handoffs between agents and systems.
- **[01:45–02:13]** Orchestration supplies timing, sequencing, and flow so agents work together as a single system; without it, components operate independently and become isolated.
- **[02:13–03:12]** Building is presented as appropriate for specialized workflows, deep control, or tools that pre-built patterns cannot handle. It requires defining planning logic, tooling, guardrails, and evaluation, plus engineering time and long-term ownership, but can improve reliability and behavior over time. The speakers suggest asking whether the workflow is truly unique, whether engineering capacity exists, and whether a longer ramp-up is acceptable.
- **[03:12–04:02]** Reusing pre-built agents or components provides working patterns quickly, but still requires engineering to integrate data sources, align with the identity model, and fit the orchestration layer. The speakers warn that without orchestration even good pre-built components become isolated point-to-point solutions, and they stress security, guardrails, and monitoring around integration.
- **[04:02–04:55]** Reuse decisions should ask whether a pre-built component covers most needs, behaves predictably enough, fits the governance model, and delivers most of what is needed with minimal engineering. The orchestration layer is said to hold shared prompts, governance, tooling standards, routing rules, and evaluation methods, allowing models or tools to be updated without breaking downstream experiences and providing consistent governance, performance, and safety.
- **[04:55–05:49]** The speakers offer a checklist: list use cases, decide whether to build, reuse/buy, or go hybrid, define the orchestration layer, then pilot and measure results. A final dinner-party example combines a reused dish with a custom-baked dessert, with timing and coordination—orchestration—making the meal work.

## Concepts

- Agentic AI systems
- Orchestration layer
- Build, reuse, and hybrid approaches
- Task routing and tool invocation
- Identity enforcement and handoffs
- Guardrails, monitoring, and governance
- Shared prompts, tooling standards, and evaluation methods
- Pilot-and-measure adoption checklist

## Relevance to the book

This source supports Chapter 04's discussion of agents and harnesses by describing orchestration as the layer that sequences tasks, routes work, invokes tools, enforces identity, and coordinates handoffs. It also connects to Chapter 05's stack and evaluation themes through shared prompts, tooling standards, routing rules, and evaluation methods, and to Chapter 06's governance concerns through guardrails, monitoring, and consistent safety controls.

## Transcript

The full transcript is
[`transcripts/transcript_tNQPNBQC5kg.md`](transcripts/transcript_tNQPNBQC5kg.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
