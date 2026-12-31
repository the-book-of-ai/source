---
video_id: "AIh04-APeHo"
title: "Ransomware whack-a-mole, AI agents as insider threats and how to hack a humanoid robot"
channel: "IBM Technology"
speaker: "Matt Kazinski, Michelle Alvarez, JR Rao, and Jeff Crume"
published: 2026-01-14
url: "https://www.youtube.com/watch?v=AIh04-APeHo"
duration: "PT41M18S"
topics:
  - ransomware
  - identity security
  - AI agents
  - insider threats
  - prompt injection
  - robotics security
---

# Ransomware whack-a-mole, AI agents as insider threats and how to hack a humanoid robot

## One-sentence summary

The Security Intelligence panel discusses why ransomware persists despite takedowns, how stolen credentials enabled a single actor to breach dozens of corporate clouds, why AI agents can become insider threats, and how voice-command hijacking of humanoid robots combines AI, OT, and physical-world risk.

## Key claims

These are the panelists' claims, taken from the timed transcript.

- **[00:53–02:29]** The panel cites an analysis showing ransomware activity continued at roughly the same pace despite law enforcement wins, with average victims per group staying in the 60s as groups fragment. Jeff Crume calls ransomware defense "whack-a-mole" and expects AI agents to lower barriers for attackers.
- **[05:32–06:52]** JR Rao describes the ransomware ecosystem as a hydra: decentralized, resilient, evasive, and modular, with ransomware-as-a-service, low barriers to entry, and transferable tools and exploits. Disrupting one attacker is not enough because the ecosystem regrows.
- **[09:15–10:54]** A Hudson Rock report describes Zestix using stolen credentials from infostealer logs to access the corporate clouds of 50 global enterprises. JR Rao says identity is the weakest link and credential theft is a leading attack vector.
- **[13:29–15:48]** Jeff Crume says passwords are weak and recommends MFA where passwords remain, with passkeys as the better option. He says IBM now requires passkeys for internal websites and that initial resistance faded.
- **[18:45–20:25]** Palo Alto's Wendi Whitmore warns that unsecured agentic tools could create a new class of insider threats, including AI doppelgangers with executive-like permissions. Michelle Alvarez says insider threats are costly because they are already inside and often have unnecessary elevated privileges.
- **[21:12–24:22]** JR Rao says AI agents are "ultimate insiders" because of autonomy and non-determinism, and that insider-risk programs must add technical safeguards such as human anchors, token exchange, and delegated entitlements to bound agent access.
- **[26:57–29:18]** Jeff Crume defines agents as models using tools in a loop autonomously. He says prompt injection is the top LLM attack type, tools need safety controls, loops need oversight or pacing, and important actions need a human in the loop.
- **[31:24–33:49]** A GEEKCon 2025 Dark Navy demonstration hacked AI-powered humanoid robots through voice commands, instructed a robot to attack a mannequin, and said the exploit could spread to nearby robots via Bluetooth. JR Rao says this combines traditional OT vulnerabilities, AI-specific vulnerabilities, and physical effects, raising the possibility of physical botnets.

## Concepts

- Ransomware-as-a-service and the hydra metaphor
- Credential theft and infostealer logs
- MFA and passkeys
- Identity-centric security and least privilege
- AI agents as insider threats
- Human anchor and token exchange
- Prompt injection and indirect prompt injection
- Agents as models using tools in a loop autonomously
- Voice-command hijacking of humanoid robots
- OT security and physical botnets

## Relevance to the book

This source supports Chapter 04's treatment of agents as models using tools in a loop and the need for oversight, and Chapter 06's security and governance discussion of least privilege, prompt injection, human anchors, and physical-world risks.

## Transcript

The full transcript is
[`transcripts/transcript_AIh04-APeHo.md`](transcripts/transcript_AIh04-APeHo.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
