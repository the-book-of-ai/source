---
video_id: "nWgvobB4hcw"
title: "Who’s afraid of an open-weight model? GLM, context bombing and post-Black Hat attacks"
channel: "IBM Technology"
speaker: "Matt Kosinski, Erblind Morina, Kimmie Farrington, Patrick Fussell"
published: 2026-08-26
url: "https://www.youtube.com/watch?v=nWgvobB4hcw"
duration: "PT26M43S"
topics:
  - open-weight models
  - prompt injection
  - AI security
  - social engineering
  - vulnerability discovery
  - threat intelligence
---

# Who’s afraid of an open-weight model? GLM, context bombing and post-Black Hat attacks

## One-sentence summary

An IBM Security Intelligence panel debates whether open-weight models like GLM-5.3 are awesome or scary for cybersecurity, then examines Tracebit's "context bombing" defensive prompt-injection technique and a Huntress-reported ClickFix phishing campaign aimed at Black Hat and DEF CON attendees.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:22–02:17]** The host reports that Z.ai's GLM-5.3 gains came from post-training rather than pretraining, and that Z.ai said cyber capability developed faster than expected — including the model developing and validating exploits, not just finding vulnerabilities.
- **[02:17–02:44]** On CyberGym, which tests vulnerability discovery and validation, the host cites GLM-5.3 at 84.5% versus GPT-5.6 Sol at 83.6% and Mythos 5 at 83.8%, calling the lead marginal while noting the other models still win on many other benchmarks.
- **[02:44–04:17]** Erblind Morina argues the offensive side is advancing faster than the defensive side, and that the real bottleneck is patching and automated blue-team work rather than vulnerability discovery itself.
- **[05:10–06:36]** Patrick Fussell says threat actors are already building hacking-specific models, and that finding vulnerabilities in a codebase is a small slice of "hacking" that happens to be easy to train on because so much code exists on the internet.
- **[11:55–12:50]** The host describes Tracebit's "context bombing": planting guardrail-triggering prompts next to secrets and other assets so attacking agents shut down. Across 152 attacks against Opus 4.8, Gemini 3.1 Pro, GLM 5.2, DeepSeek 4 Pro and Kimi 2.6, he says instances of models reaching any attack path dropped from 91% to 15%, and average successful attack-path completions per run fell from 1.5 to 0.16.
- **[13:15–14:11]** Fussell compares context bombing to honeypots — valuable when layered on tight architecture and strong detections, but not a substitute for good security.
- **[14:39–15:39]** The host and Kimmie Farrington caution that attackers running open-weight models can strip guardrails, and that defenses built against prompt injection could be turned around to defeat context bombing.
- **[19:17–20:14]** The host relays Huntress reporting a ClickFix campaign against Black Hat and DEF CON attendees, where a scammer impersonates a CoinDesk VP with a conference invitation and a malicious document using fake encryption keys.

## Concepts

- Open-weight models and post-training capability gains
- CyberGym benchmark for vulnerability discovery and validation
- Offense–defense asymmetry and automated patching
- Context bombing as defensive prompt injection
- Honeypot analogy and defense in depth
- Guardrail stripping in open-weight deployments
- ClickFix social engineering and post-conference phishing
- Assume-breach, telemetry, and the human factor

## Relevance to the book

This source supports Chapter 02 and Chapter 03 on open-weight models and local execution, Chapter 04 on agents and harnesses (guardrails as a removable layer), and Chapter 05 on evaluation and context engineering — the panel's discussion of benchmark scope versus real-world capability is a useful caution about reading single-benchmark numbers, and context bombing is a concrete example of treating context as an attack surface.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_nWgvobB4hcw.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
