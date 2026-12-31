---
video_id: "0nPkGvNS0n8"
title: "RSA recap, the LiteLLM breach, and the quest to fix AI agent security"
channel: "IBM Technology"
speaker: "Matt Kuzinski, Suja Viswesan, Dave McGinnis, Jeff Crume, and Jake Lundberg"
published: 2026-04-01
url: "https://www.youtube.com/watch?v=0nPkGvNS0n8"
duration: "PT48M43S"
topics:
  - agentic AI security
  - non-human identity
  - workload isolation
  - software supply chain
  - LiteLLM breach
  - autonomous defense
---

# RSA recap, the LiteLLM breach, and the quest to fix AI agent security

## One-sentence summary

The panel discusses why agentic AI identities and workloads require new isolation and just-in-time credential practices, reviews RSAC and SANS attack trends, and analyzes the LiteLLM supply-chain breach.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[01:38–02:19]** Jake Lundberg says the agentic AI security market is confused and that agents are creative enough to act in unexpected ways. Handing them broad identities across an environment makes far-ranging access likely, so customers are asking how to isolate agentic workflows.
- **[05:09–06:37]** Lundberg argues that agent identities cannot simply reuse human or non-human identity management because authorization boundaries, attestation, auditing, and workload isolation are different. He warns that agents may creatively ask other agents to do work, creating escalating privilege chains.
- **[07:31–08:45]** Lundberg describes IBM and HashiCorp's security lifecycle management approach as combining Verify for human identity workflows, Vault for non-human and agent identities and just-in-time credentials, Vault Identity Protect for inspecting network streams, and Vault Radar for finding and remediating unmanaged identities.
- **[09:45–10:54]** Lundberg's starting roadmap is to find unmanaged identities, move from static long-lived credentials to rotation, and then move toward just-in-time credentials. He says the best case is session-based credentials that are removed when the session ends.
- **[15:13–16:49]** Lundberg argues that agents should not directly call each other. Instead, an orchestration or messaging layer such as Kafka should isolate workloads, give agents domain-specific identities, and prevent confused-deputy escalation.
- **[29:34–31:11]** The panel discusses SANS' 2026 list of dangerous attack techniques, including AI-generated zero days, supply chain attacks, OT complexity, irresponsible AI use, and the race to autonomous defense. Jeff Crume says he would move autonomous defense higher because attackers using agents face a lower barrier to entry.
- **[40:52–42:17]** The panel reports that TeamPCP compromised the LiteLLM Python package and published malicious versions 1.82.7 and 1.82.8 that distributed infostealers, with TeamPCP claiming hundreds of thousands of devices were affected. They also cite Andrej Karpathy calling supply-chain attacks "basically the scariest thing imaginable in modern software."
- **[44:18–45:31]** Jeff Crume argues that open source is not inherently more secure: modern systems are too complex and there are not enough reviewers to inspect all dependencies. He says AI may help find vulnerabilities, but it will be an assist rather than a solution.

## Concepts

- Agentic AI identity and access management
- Non-human identities and just-in-time credentials
- Workload isolation and orchestration layers
- Confused-deputy and self-escalating privilege chains
- Software supply-chain attacks
- LiteLLM package compromise
- SANS dangerous attack techniques
- Autonomous defense
- Open-source dependency trust and review limits

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses, orchestration, permissions, and execution boundaries, and Chapter 06's treatment of security, governance, and production risk. The LiteLLM and open-source dependency discussion is especially relevant to supply-chain trust and production hardening.

## Transcript

The full transcript is
[`transcripts/transcript_0nPkGvNS0n8.md`](transcripts/transcript_0nPkGvNS0n8.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
