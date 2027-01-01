---
video_id: "HycfWDXMr5Q"
title: "Promptware, cloud security trends for 2026, and what the Xbox One hack means for cybersecurity"
channel: "IBM Technology"
speaker: "Matt Kuzinski, Kimmie Farrington, Ian Molloy, and Seth Glasgow"
published: 2026-03-25
url: "https://www.youtube.com/watch?v=HycfWDXMr5Q"
duration: "PT40M49S"
topics:
  - promptware kill chain
  - AI agent security
  - cloud attack trends
  - living-off-the-land ransomware
  - critical infrastructure OT
  - Xbox One hardware hack
---

# Promptware, cloud security trends for 2026, and what the Xbox One hack means for cybersecurity

## One-sentence summary

The Security Intelligence panel discusses promptware as a seven-stage LLM attack kill chain, cloud ecosystem attack trends, living-off-the-land ransomware, aging OT infrastructure, and the Xbox One hardware hack, emphasizing assume-breach, identity, logging, and ecosystem risk.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[00:42–01:31]** A paper by Bruce Schneier, Oleg Brott, Elad Feldman, and Ben Nassi argues that prompt injection is only the first step in a seven-step "promptware" kill chain that also includes privilege escalation, reconnaissance, persistence, command and control, lateral movement, and action on objective.
- **[07:04–07:39]** Ian Molloy recommends assuming the model and agent are potentially malicious insider threats, then limiting what they can do, where they can propagate, and what permissions they can leverage.
- **[08:04–08:34]** Kimmie Farrington says defenders need new logging for AI conversations and better identity and access management for agents, because prompt-injection sources may not appear in ordinary defender logs.
- **[11:40–12:11]** An IBM X-Force analysis by Omari Jones says threat actors are targeting cloud ecosystems and edges—identities, integrations, APIs, workflows, and administrative tools—rather than only hardened cloud infrastructure.
- **[19:46–20:33]** Reports from Google Threat Intelligence Group and Coveware, summarized by Dark Reading, say ransomware attackers are increasingly using built-in tools such as PowerShell and Windows utilities instead of external tooling like Mimikatz and Cobalt Strike.
- **[26:11–26:40]** Ian Molloy suggests living-off-the-land ransomware could be accelerated by AI agents that automatically make tool calls and execute commands using tools already present on compromised systems.
- **[28:56–29:35]** Chuck Everett's "rusting edge" op-ed argues that critical infrastructure and manufacturing depend on OT and PLC systems running Windows 95 or custom DOS kernels where patching is physically impossible, sometimes relying on an "eBay supply chain" for replacement parts.
- **[34:29–35:16]** At RE//verse 2026, Markus Gaasedelen described breaking the Xbox One's security after 13 years by using carefully timed voltage manipulation; panelists discuss preservation value and the different threat model of consumer hardware versus critical infrastructure.

## Concepts

- Promptware kill chain
- Prompt injection and indirect prompt injection
- Assume-breach and insider-threat threat modeling
- Agent identity and access management
- AI conversation logging and telemetry
- Cloud ecosystem and shared responsibility
- Living-off-the-land ransomware
- OT/ICS and the "rusting edge"
- Hardware voltage fault injection
- Xbox One security and preservation

## Relevance to the book

This source supports Chapter 04's discussion of agents, harnesses, permissions, and execution traces by framing agents as privileged identities that must be monitored and constrained. It also supports Chapter 06+ security and governance material on assume-breach design, logging, identity, cloud ecosystem risk, and critical-infrastructure constraints.

## Transcript

The full transcript is
[`transcripts/transcript_HycfWDXMr5Q.md`](transcripts/transcript_HycfWDXMr5Q.md).
Cite ranges from the `[mm:ss]` prefixes in that file.
