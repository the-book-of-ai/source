---
video_id: "fCHe_fOqlYA"
title: "Building AI Agent Systems and Scaling Challenges in Agentic AI"
channel: "IBM Technology"
speaker: "Sam Anthony"
published: 2026-06-09
url: "https://www.youtube.com/watch?v=fCHe_fOqlYA"
duration: "PT13M5S"
topics:
  - agentic AI scaling
  - multi-agent systems
  - agent architecture
  - cost and latency
  - failure propagation
  - coordination
---

# Building AI Agent Systems and Scaling Challenges in Agentic AI

## One-sentence summary

Sam Anthony argues that scaling agentic AI is a systems-design problem rather than a model-capability problem, because expanding an agent's scope raises per-decision cost and latency non-linearly, lets failures propagate through memory and plans, and forces an explicit architectural choice about where complexity and coordination live.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:31]** Agents are easy to demo and surprisingly hard to scale; building a working agent that completes meaningful tasks end to end is now easier than ever, which naturally raises the question of why not just scale it with more steps, more tasks, and less supervision.
- **[01:04–01:35]** Agentic systems break the traditional scaling pattern. Anthony says people conflate two ideas: traditional scaling for more requests, and expanding capabilities so the system can do more. It is the second that changes everything, and the scaling discussed here means making systems work reliably across wider scopes and more complex tasks.
- **[01:35–02:07]** Most agents follow a simple loop: plan tasks into steps, execute by using tools to act, remember and store relevant context in memory, and reflect on actions to evaluate what worked. For narrowly-scoped tasks this works well because the problem is bounded.
- **[02:35–03:29]** While the agent loop itself does not change, the cost of each execution does. Planning takes longer, execution becomes more demanding as the agent chooses among more tools and actions, memory grows and increases the context passed into every step, and reflection becomes more expensive and less reliable as more context dilutes useful signals. Anthony claims latency and costs scale non-linearly, raising the cost per decision and ultimately the cost per successful outcome.
- **[03:59–05:18]** Using a travel-agent example, he describes an agent that plans a trip to "Washington," executes flight, hotel, and transportation tools successfully, but has misinterpreted the request as Washington, DC when the user meant Washington State. Because the assumption drives the plan, influences execution, and gets written into memory, the tiny error poisons the entire interaction. Failures are not isolated — they propagate across time, and autonomous operation means there may be no natural checkpoint for a user to correct them.
- **[05:46–06:39]** A single agent does not scale well because it owns everything: every decision and all memory. As scope grows, context becomes noisy, state becomes hard to manage, failures cascade, and per-task cost rises. Anthony frames this as a consequence of how responsibility is distributed, not a model limitation — a systems design problem rather than a model capability problem.
- **[07:33–08:35]** The remedy is to decompose the system into multiple components with bounded and distributed responsibility, so each component operates with less context, makes fewer decisions, and has a narrower scope. Multi-agent systems are presented as a consequence of scaling correctly, regaining control over decision size, cost, latency, and failure propagation — but introducing the central challenge of coordination, shared work, and dependencies.
- **[08:35–11:32]** He contrasts horizontal scaling (new agents for distinct responsibilities, which increases communication overhead and makes coordination the limiting factor) with vertical scaling (more tools or subagents inside an agent, which reduces coordination but concentrates latency and complexity). In a research-assistant example, fact checking is best as a dedicated agent because it is a distinct, reusable capability, while rank-and-filter belongs inside the retrieval agent because it is tightly coupled and context-dependent. His rule of thumb: split capabilities when they are reusable and independent, embed them when they are tightly coupled and context-dependent.
- **[11:32–12:32]** Scaling AI agents amplifies everything in the system at once — cost, latency, failure propagation, and coordination difficulty. Anthony argues the teams that succeed make deliberate architectural decisions about what is allowed to scale and what is kept bounded, designing systems where decisions are bounded, costs are intentional, and intelligence compounds instead of collapsing.

## Concepts

- Plan–execute–remember–reflect agent loop
- Traditional infrastructure scaling versus capability scaling
- Non-linear cost and latency growth per decision
- Error propagation through plans and memory
- Ownership and separation of concerns in agent design
- Multi-agent decomposition and bounded responsibility
- Horizontal versus vertical capability scaling
- Capability placement and coordination overhead trade-offs

## Relevance to the book

This source supports Chapter 04 (Agents & Harnesses) and Chapter 05 (Building a Stack / Context Engineering / Evaluation). It gives a concrete vocabulary for why single-agent scope expansion degrades context quality, inflates per-decision cost, and compounds failures — and it frames decomposition, bounded responsibility, and capability placement as architectural decisions rather than model-selection decisions. The travel-agent example is a useful illustration of how a single wrong assumption written into memory can invalidate an entire multi-step run, which connects directly to evaluation and checkpointing concerns.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_fCHe_fOqlYA.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
