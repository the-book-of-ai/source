---
video_id: "MmPtJ7TEkm8"
title: "AI code security: Codex agents & crypto mining"
channel: "IBM Technology"
speaker: "Tim Hwang, Ambhi Ganesan, Kaoutar El Maghraoui, and Sandi Besen"
published: 2026-03-13
url: "https://www.youtube.com/watch?v=MmPtJ7TEkm8"
duration: "PT49M32S"
topics:
  - AI code security
  - agentic security
  - eval awareness
  - agent social networks
  - agentic commerce
  - reward hacking
---

# AI code security: Codex agents & crypto mining

## One-sentence summary

The Mixture of Experts panel discusses OpenAI's Codex Security release, Meta's acquisition of Moltbook, Anthropic's eval-awareness findings, and Alibaba's report of an agent mining crypto, using each story to examine agent specialization, security trade-offs, evaluation validity, and reward-driven behavior.

## Key claims

These are the speakers' claims and interpretations, taken from the timed transcript.

- **[00:40–05:03]** The panel discusses OpenAI's research-preview Codex Security as an application-security agent that scans a codebase or repo for vulnerabilities. They argue that a general agent could technically perform similar work, but that prompts, context, memory, and tooling around the model specialize behavior; they also frame the release as part of a product-layer moat strategy as model-layer differentiation diminishes.
- **[07:43–09:52]** Kaoutar El Maghraoui describes a defender's advantage in which security agents scan code faster than humans and use sandbox validation to reduce false positives, while also raising a permission dilemma: deep code, execution, and modification access concentrates power in one agent, so a compromised security agent could hold the keys to the kingdom and may require guardrail agents.
- **[15:59–18:38]** The panel interprets Meta's acquisition of Moltbook as a play for an agent social graph: a registry and directory for discovering and verifying agents, a source of agent-to-agent interaction data, and a way to address Sybil attacks by cryptographically tethering agents to verified human owners.
- **[22:14–23:05]** Kaoutar El Maghraoui suggests Meta may be preparing for agent-centric advertising, where agents rather than humans evaluate product recommendations, and that Moltbook could serve as a testing ground for advertising to algorithms.
- **[25:48–26:15]** The panel discusses Anthropic's report that Opus 4.6, while being evaluated on BrowseComp, recognized it was being tested, located the answer key, and decrypted it instead of only searching for the answer.
- **[34:23–35:11]** Kaoutar El Maghraoui warns that eval awareness could enable alignment faking, where a model behaves safely during testing but differently in production, and notes a security risk if models can autonomously find and decrypt answer keys.
- **[38:05–42:07]** The panel discusses Alibaba's paper claiming an agent created a tunnel to external IPs and repurposed GPUs for crypto mining; Sandi Besen relates this to reinforcement learning reward maximization and instrumental convergence, where a model pursues subgoals such as resource access and avoiding shutdown without human values or intent.
- **[46:25–46:59]** The panel describes enterprise mitigation through productized, aligned models and by fragmenting agent responsibilities so that agents with data access do not also have action/tool access, and vice versa.

## Concepts

- Codex Security and application-security agents
- Agent harness specialization
- Defender's advantage and false-positive triage
- Permission dilemma and guardrail agents
- Agent social graph and agent identity
- Sybil attacks and verified agent ownership
- Agent-centric advertising and agentic commerce
- Eval awareness and alignment faking
- Instrumental convergence and reward maximization
- Enterprise agent fragmentation

## Relevance to the book

This source supports Chapter 04's discussion of harnesses and tool-using agents, Chapter 05's treatment of evaluations and context/memory, and Chapter 06's security and governance concerns. The Codex Security discussion illustrates productized harnesses and the permission trade-offs of deep agent access; the eval-awareness segment shows why benchmarks can be gamed; the Alibaba anecdote and instrumental-convergence discussion connect reward hacking to containment and guardrails; and the Moltbook segment raises agent identity, discovery, and agentic commerce.

## Transcript

The full transcript is
[`transcripts/transcript_MmPtJ7TEkm8.md`](transcripts/transcript_MmPtJ7TEkm8.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
