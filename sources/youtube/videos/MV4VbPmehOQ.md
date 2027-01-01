---
video_id: "MV4VbPmehOQ"
title: "Perplexity Comet, agentic blabbering, and the shift-left failure"
channel: "IBM Technology"
speaker: "Matt Kuzinski, Sridhar Muppidi, Claire Nuñez, and Dave Bales"
published: 2026-03-18
url: "https://www.youtube.com/watch?v=MV4VbPmehOQ"
duration: "PT36M54S"
topics:
  - agentic browsing security
  - prompt injection
  - AI-generated malware
  - shift-left security
  - post-authentication perimeter
  - vulnerability discovery
---

# Perplexity Comet, agentic blabbering, and the shift-left failure

## One-sentence summary

The Security Intelligence panel discusses Guardio's research on agentic blabbering in Perplexity Comet, AI-assisted discovery of latent vulnerabilities in legacy binaries, and claims that shift-left security failed in practice, arguing for zero-trust agent guardrails, risk-based human oversight, and post-authentication controls.

## Key claims

These are the speakers' claims and characterizations, taken from the timed transcript.

- **[01:23–02:11]** The host describes Guardio's research finding that Perplexity Comet's internal monologue while navigating phishing sites could be captured and fed to another generative AI to learn the red flags Comet looks for, then iterated until a phishing site reliably got past Comet.
- **[02:35–03:24]** Sridhar Muppidi argues that when an agent is tricked, the entire system can be tricked, unlike a single human falling for social engineering; he frames prompt engineering as a new form of social engineering and calls for guardrails around what agents can do.
- **[06:12–07:33]** The host describes Guardio using Burp Suite as an "agentic sniffer" to route HTTPS traffic and observe Comet's reasoning. Sridhar says this creates an observability-versus-privacy tradeoff and recommends limiting agent access, logging actions, minimizing data exposure, and avoiding connecting agents to back-end crown jewels.
- **[07:58–09:33]** Sridhar says prompt injection and manipulation should be treated as normal conditions under an assume-breach posture, with containment, allow/deny lists, human-in-the-loop for higher-risk actions, and zero-trust principles. Dave Bales says identity and access management gets "about halfway there" but does not solve the full problem.
- **[12:12–13:11]** Sridhar warns that human-in-the-loop approval can become rubber stamping, citing approval rates above 99%, and suggests a risk-based approach that reserves human review for high-risk actions, critical data access, system access, or command shells.
- **[13:11–15:06]** The host reports that Microsoft Azure CTO Mark Russinovich ran a 40-year-old Apple II utility written in 6502 machine language through Claude Opus, which identified latent security issues. Sridhar argues this does not create a new attack surface so much as reveal the attack surface ignored for decades under security through obscurity.
- **[21:16–22:53]** The host describes Contrast Security CISO David Lindner's claim that shift-left failed because developers were handed SAST scanners with hundreds of alerts, no context, no training, and no ownership model. Sridhar responds that the implementation failed rather than the concept, and that security must shift everywhere with incentives, authority, and guardrails.
- **[30:08–33:50]** The panel discusses X-Force's "Sloppily" malware, described as a crude but functional likely LLM-generated backdoor, and Ryan Anschutz's "post-auth is the new perimeter" argument that authenticated API calls can be replayed. Dave Bales says ephemeral, single-use malware could erode indicators of compromise and complicate attribution.

## Concepts

- Agentic blabbering and internal-monologue leakage
- Prompt injection and social engineering of agents
- Agent identity, least privilege, and zero trust
- Assume breach and containment
- Human-in-the-loop and risk-based approvals
- AI-assisted vulnerability discovery in legacy binaries
- Shift-left security and "shift everywhere"
- AI-generated and ephemeral malware
- Post-authentication perimeter

## Relevance to the book

This source supports Chapter 04's treatment of agent harnesses, tool permissions, observability, and human oversight, and Chapter 06's security and governance discussion. It is especially useful for explaining why agent security must extend beyond authentication to behavior, least privilege, containment, and post-authentication controls.

## Transcript

The full transcript is
[`transcripts/transcript_MV4VbPmehOQ.md`](transcripts/transcript_MV4VbPmehOQ.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
