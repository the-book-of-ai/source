---
video_id: "lHt20Ink8Zs"
title: "RL is an infrastructure problem now"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2026-12-21
url: "https://www.youtube.com/watch?v=lHt20Ink8Zs"
duration: "PT17M47S"
topics:
  - reinforcement learning
  - training infrastructure
  - agentic environments
  - sandboxes
  - GPU utilization
---

# RL is an infrastructure problem now

## One-sentence summary

Julia Turc argues that large-scale reinforcement learning now depends as much
on coordinating training, inference, and isolated execution environments as on
the learning algorithm itself.

## Key claims

These are the speaker's claims, taken from the timed transcript. Modal
sponsors the video; its platform-specific performance figures are reported
results, not independent benchmarks.

- **[01:26–03:17]** An LLM reinforcement-learning loop alternates between
  generating rollouts and updating the policy. Sharing one model instance is
  simple but leaves inference efficiency on the table; dedicated engines such
  as vLLM and SGLang add continuous batching and other optimizations but need
  a separate copy of the model.
- **[03:17–05:55]** Colocated training and inference usually run synchronously,
  with one phase releasing GPU resources while the other runs. For models
  sharded across nodes, RDMA reduces the cost of moving weights and other
  training state compared with TCP over Ethernet.
- **[05:55–08:36]** Disaggregating trainers and rollout workers enables
  asynchronous RL and better hardware utilization, but queued rollouts become
  stale and can mix tokens from different policy checkpoints. Turc describes
  tagging tokens by policy version, reweighting them, and discarding rollouts
  beyond an age threshold as responses to that instability.
- **[09:01–11:16]** Agentic RL turns a rollout into a multi-turn exchange with
  an external environment rather than a single generation. Each task needs an
  isolated environment, and reward evaluation needs a fresh one because the
  model may have changed files or tests during its rollout.
- **[11:16–13:07]** Ordinary containers share the host kernel, so untrusted
  model-generated commands need another isolation boundary. Turc contrasts
  gVisor's restricted system-call layer with VM sandboxes for workloads that
  need a complete machine.
- **[13:07–16:21]** Parallel rollouts keep inference GPUs busy while tool calls
  block, and GRPO multiplies environment demand by running a group of attempts
  per task. She describes Kubernetes' centrally coordinated pod scheduling as
  a burst-scaling bottleneck and Modal's distributed, eventually consistent
  scheduler as a way to reach much higher sandbox startup rates.
- **[16:46–17:39]** Open-source projects including slime, Miles, and Modal Dojo
  provide different levels of abstraction for building these RL systems.

## Concepts

- Rollouts, rewards, and policy updates
- Synchronous versus asynchronous RL
- Colocation and disaggregation
- Policy staleness and off-policy rollouts
- Continuous batching and GPU utilization
- Agentic RL and tool-using environments
- gVisor and VM sandbox isolation
- GRPO and concurrent environment scaling

## Relevance to the book

This source connects Chapter 04's agent loop to Chapter 05's training systems.
It shows why tool use changes the infrastructure required for post-training:
the runtime must coordinate model inference, policy updates, environment
execution, isolation, and reward evaluation instead of treating training as a
single GPU workload.

## Transcript

The full transcript is
[`transcripts/transcript_lHt20Ink8Zs.md`](transcripts/transcript_lHt20Ink8Zs.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
