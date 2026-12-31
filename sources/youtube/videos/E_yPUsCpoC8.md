---
video_id: "E_yPUsCpoC8"
title: "Securing & Governing Autonomous AI Agents: Risks & Safeguards"
channel: "IBM Technology"
speaker: "Jeff Crume and Josh Spurgin"
published: 2026-02-03
url: "https://www.youtube.com/watch?v=E_yPUsCpoC8"
duration: "PT11M43S"
topics:
  - AI agent security
  - AI governance
  - prompt injection
  - data poisoning
  - autonomous agents
  - AI risk management
---

# Securing & Governing Autonomous AI Agents: Risks & Safeguards

## One-sentence summary

Jeff Crume and Josh Spurgin describe how autonomous agents amplify security and governance risks, then outline safeguards including discovery, posture management, penetration testing, AI firewalls, lifecycle governance, and continuous evaluation.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[00:00–01:51]** Agentic AI introduces governance and security challenges because agents learn and adapt in real time and can be attacked through their sensing, thinking, or acting functions. Crume calls an agent a potential risk amplifier and identifies hijacking and prompt injection as major threats, with prompt injection described as the top attack type according to the Open Worldwide Application Security Project.
- **[01:51–02:38]** Models can be infected like software, and poisoned training or tuning data can cause subtle but devastating later effects. Crume compares this to a small amount of toxin in drinking water and says data sources must be kept pure.
- **[02:38–04:23]** Evasion attacks manipulate inputs rather than the model itself, while extraction attacks can steal model behavior or sensitive organizational information. Crume also describes a zero-click email attack that exfiltrates data and denial-of-service attacks that overwhelm an agent with requests.
- **[04:23–05:46]** Spurgin's recruiting-firm scenario shows an agent sending an offer without human approval, raising questions about autonomy versus oversight and the need for human-in-the-loop controls. The scenario also highlights hidden reasoning and the need for transparency and explainability.
- **[05:46–06:41]** Biased training data can cause an agent to favor applicants from certain schools or backgrounds, leading to discrimination and unclear accountability among the agent, HR team, and vendor.
- **[06:41–08:30]** Crume argues that organizations cannot secure or govern what they cannot see, so they must discover all AI instances, including shadow AI. AI security posture management should check encryption, multifactor authentication, public exposure, and policy compliance, while penetration testing should probe prompt-injection resistance.
- **[08:30–10:08]** An AI-specific firewall can sit between users and agents, inspecting prompts and responses to block improper commands and detect extraction attacks. Governance should rest on lifecycle governance, risk and regulation, and monitoring and evaluation.
- **[10:08–11:05]** Governance requires approval from inception through production, compliance assessment, and evaluation during development, testing, and production, consolidated into a dashboard for compliance reporting. Crume argues that governance without security is fragile and security without governance is blind.

## Concepts

- Agent hijacking and prompt injection
- Model infection and data poisoning
- Evasion, extraction, zero-click, and denial-of-service attacks
- Shadow AI discovery
- AI security posture management
- AI-specific firewalls
- Human-in-the-loop oversight
- Lifecycle governance and continuous evaluation
- Accountability and explainability

## Relevance to the book

This source supports Chapters 04 and 06 by connecting agent autonomy to concrete security and governance controls: discovery, posture management, penetration testing, runtime firewalls, human oversight, lifecycle approval, and continuous evaluation. It is also useful for Chapter 05's discussion of evaluations and monitoring, since the speakers treat testing and production evaluation as part of the same governance system.

## Transcript

The full transcript is
[`transcripts/transcript_E_yPUsCpoC8.md`](transcripts/transcript_E_yPUsCpoC8.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
