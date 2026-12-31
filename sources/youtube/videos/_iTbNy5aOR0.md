---
video_id: "_iTbNy5aOR0"
title: "AI Agent Architecture: Where Does Your Agent Actually Run?"
channel: "IBM Technology"
speaker: "Legare Kerrison"
published: 2026-11-26
url: "https://www.youtube.com/watch?v=_iTbNy5aOR0"
duration: "PT7M0S"
topics:
  - agent architecture
  - inference
  - orchestration
  - tool execution
  - state persistence
  - deployment
---

# AI Agent Architecture: Where Does Your Agent Actually Run?

## One-sentence summary

Legare Kerrison argues that "where does your agent run" is really four
questions about four distinct workloads — model inference, the agent loop,
tool execution, and persistent state — each with its own resource, security,
and failure profile, and each needing its own deployment and scaling strategy.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:31]** An AI agent is not one workload but four: the reasoning
  workload (inference), the agent itself (lightweight looping code), the action
  plane (where tool calls occur), and state (tracking what the agent has done).
  Kerrison argues these have radically different resource, security, and
  failure profiles, so on a cluster they are four workloads with four different
  scaling signals.
- **[01:10–01:38]** The reasoning plane is model inference — forward passes
  through the transformer that produce output tokens — and he describes it as
  compute-heavy and GPU, memory, and compute bound. It runs wherever model
  weights are loaded: an API provider's data center, in-pod on your cluster, or
  a local process on a laptop; on a cluster he cites vLLM or llm-d deployments
  pinned to GPU nodes.
- **[02:12–02:45]** The agent loop assembles a prompt, calls the model, parses
  the response, decides whether a tool was requested, dispatches it, and
  appends the result. He claims the overall shape is the same regardless of
  framework — a while loop over message history — with frameworks adding state
  management, persistence, human-in-the-loop gates, and structured handoffs
  between multiple loops.
- **[02:45–03:15]** Because the loop is lightweight code whose latency comes
  from waiting on network responses, he recommends a stateless deployment on
  cheap CPU nodes scaled horizontally with HPA, and warns against
  co-scheduling it on GPU nodes — "paying GPU prices for a while loop that's
  asleep 99% of the time."
- **[03:46–04:20]** The action plane is the security-crucial portion, where
  model output has side effects; he frames the "where" question as a trust
  question about what the code can reach and with whose credentials. He
  recommends sandboxing with ephemeral, short-lived pods, jobs, or containers,
  a default-deny network policy with an explicit egress allow list, and a
  service account scoped to exactly the tools the task needs — the tool gets
  its own identity, never the loop's credentials.
- **[04:55–05:25]** Whether state lives inside the agent process or is
  externalized is, he claims, the single biggest architectural fork: on
  Kubernetes it is the difference between a StatefulSet clinging to a PVC and a
  stateless Deployment checkpointing to Postgres or Redis. Externalized state
  lets pods crash, be rescheduled mid-task, or scale to zero overnight and
  resume from the last checkpoint; in-process state means every pod restart
  equals amnesia.
- **[05:25–06:02]** He advises scaling each plane on its own signal — KV cache
  pressure, request concurrency, job queue depth, and storage — arguing one
  autoscaler for all four will be wrong for at least three of them. He also
  recommends checkpointing before every tool call, not just after, and making
  tool calls idempotent because a resumed loop may retry the call it died on.
- **[06:02–06:34]** He stresses giving the action plane its own credentials
  with the shortest lifetime tolerable, so model output never inherits the
  agent's keys, and keeping the loop boring so it stays stateless and
  disposable. He closes with four questions to ask of any claimed agent
  deployment: where do the weights live, where does the loop run, what can the
  tools touch and as whom, and where does state survive after restart.

## Concepts

- Four-workload decomposition of an agent: reasoning, loop, action, state
- Reasoning plane and GPU-bound inference (vLLM, llm-d, KV cache)
- Agent loop as a framework-agnostic while loop over message history
- Stateless loop deployment on CPU nodes with horizontal autoscaling
- Action plane sandboxing: ephemeral pods, default-deny egress, scoped service accounts
- State externalization: StatefulSet with PVC versus stateless Deployment with Postgres or Redis
- Per-plane scaling signals and checkpointing before tool calls
- Idempotent tool calls and least-privilege, short-lived credentials

## Relevance to the book

This source maps directly onto Chapter 04 (Agents & Harnesses) and Chapter 05
(Building a Stack), where the agent loop, tool execution, and context/state
management are treated as separate concerns rather than a single monolith.
Kerrison's four-plane split gives a concrete vocabulary for the harness
discussion — the loop as disposable orchestration code, the action plane as the
trust boundary, and state as the thing that must outlive the process. It also
supports Chapter 03's local-first framing by locating inference wherever the
weights happen to be loaded, from an API provider to a laptop, and it supplies
a deployment checklist (per-plane scaling signals, pre-tool-call checkpoints,
idempotency, scoped credentials) that fits the evaluation and reliability
material in Chapter 05.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript__iTbNy5aOR0.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
