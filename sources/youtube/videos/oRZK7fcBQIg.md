---
video_id: "oRZK7fcBQIg"
title: "LLMjacking: How hackers steal your AI API keys and stick you with the bill"
channel: "IBM Technology"
speaker: "Matt Kazinski, Michelle Alvarez, Urban Marina, and Patrick Facel"
published: 2026-05-13
url: "https://www.youtube.com/watch?v=oRZK7fcBQIg"
duration: "PT31M27S"
topics:
  - LLMjacking
  - API key security
  - cloud security
  - incident response
  - adversary simulation
  - patch management
---

# LLMjacking: How hackers steal your AI API keys and stick you with the bill

## One-sentence summary

The Security Intelligence panel explains LLMjacking—stealing AI API keys to run up victim bills and access models—and connects it to cloud security, adversary simulation, human-in-the-loop incident response, and faster patching.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[01:28–02:05]** The panel describes LLMjacking as stealing AI API keys and other credentials to use someone else's AI tools, often to stick the victim with the bill. A developer from a small startup reportedly saw a normal $180 monthly spend become $82,000 in 48 hours after a stolen Gemini key was used.
- **[02:05–02:53]** Urban Marina frames LLMjacking as an evolution from earlier hijacking for sabotage or command-and-control and from cryptocurrency mining on victims' cloud accounts. He says attackers can now use stolen API access for research and to build tools while the victim or cloud provider absorbs the cost.
- **[04:19–05:03]** The panel notes that stolen legitimate API keys can bypass access restrictions that frontier labs place on their tools. Michelle Alvarez agrees with the recommendation to treat AI API keys like the crown jewels, comparing them to passwords that must be kept secret.
- **[05:52–06:38]** Alvarez points out that usage limits or spending caps may not stop attackers who move fast enough to blow through them before the service detects an anomaly. The panel treats the incident as evidence of a guardrail gap that organizations should close.
- **[08:15–09:04]** Urban Marina argues that cloud defaults are often insecure and that defenders need education, security testing, multi-layer defense, controls across cloud control and data planes, incident-response readiness, automation, DevSecOps, and proper secrets management rather than keys in public GitHub or plain variables.
- **[13:03–13:51]** Patrick Facel says adversary simulation should account for how attackers use AI across attack phases, not only for vulnerability discovery in source code. He notes that attackers often do not have access to the victim's source code and that AI can make them more effective in other phases.
- **[18:04–18:52]** Urban Marina says AI is useful in incident response for low-hanging automation, decoding, and direction, but humans remain important for the full attack chain, chain of custody, and accountability. He summarizes the point as “AI is good as you are.”
- **[22:29–23:10]** The panel discusses reports that CISA is considering cutting the federal patch window from two weeks to three days after AI-driven vulnerability discovery and exploitation. The host cites a claim that exploitation time went from an average of two years in 2018 to less than a day.

## Concepts

- LLMjacking
- AI API keys and secrets management
- Cloud control plane and data plane security
- Spending caps and anomaly detection
- Adversary simulation with AI
- Human-in-the-loop incident response
- Chain of custody and accountability
- Patch windows and defense in depth
- Assume-breach security posture

## Relevance to the book

This source supports Chapter 06+ material on security, governance, and production operations: API-key theft, cloud misconfiguration, secrets management, incident response, and patch management are concrete operational risks for AI systems. The discussion of keys embedded in application flows and attacker use of AI also connects to Chapter 04's treatment of agent harnesses, credentials, and tool access.

## Transcript

The full transcript is
[`transcripts/transcript_oRZK7fcBQIg.md`](transcripts/transcript_oRZK7fcBQIg.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
