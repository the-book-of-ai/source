---
video_id: "Xmwzp6xVEcI"
title: "Someone Built Evil Version of Claude Code for Hacking"
channel: "Kai"
speaker: null
published: 2026-12-23
url: "https://www.youtube.com/watch?v=Xmwzp6xVEcI"
duration: "PT27M32S"
topics:
  - security
  - agent harnesses
  - coding agents
  - benchmarks

# Someone Built Evil Version of Claude Code for Hacking

## One-sentence summary

Kai reviews Decepticon, an open-source autonomous penetration-testing agent often called "Claude Code for hacking", and argues that its headline benchmark score says little and that several of its safety controls—approval, spending limits, scope enforcement and telemetry defaults—are off, weak or not yet released, so safe use depends on the operator.

## Key claims

These are the creator's claims, summarized from the transcript; they have not been
independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript. Auto-captions garble several names ("capture"/"captcha", "strictement"/"Strix", "Rtex"/"Artex", "theepticon"); the summary uses the names as they appear in
context.

- **[00:01–02:50]** Kai frames the video around systems you own or have written permission to test. Decepticon is Apache 2 licensed, from Bitter Security, with around 22,700 GitHub stars. It captured 102 of 104 XBOW practice challenges (98%), ahead of Strix (96), PentestGPT (86.5) and XBOW's product (about 85), but XBOW's page says those benchmarks are outdated and saturated.
- **[03:27–07:05]** Decepticon runs a Kali Linux container, types model-written commands into a persistent terminal, and uses a planner that hands objectives to specialists (16 listed). Its README lists Claude Code among tools studied for its interface. Kai notes the widely shared captcha run was given the challenge description, which named the attack technique, and vulnerability tags as hints, and that Strix reportedly got descriptions without tags.
- **[07:39–11:46]** Comparing controls with Claude Code: Decepticon's human approval gate is off by default, and when on, ordinary shell commands proceed after a two-minute timeout. Its per-engagement spending cap ships at zero, meaning unlimited. A command-level scope guard in version 2.2.2 was inert because of a bug and was removed on November 12th in favor of a network-level block that is not yet in a release; Kai recommends running it in a VM that can reach only the lab and the model.
- **[11:46–15:25]** Telemetry is described as off by default, but the setup wizard preselects "yes" for the deepest "research" sharing level, which includes objectives, reasoning, commands and results with some masking; a December 22nd change corrects the documentation to say sharing is on by default. A prompt-injection vulnerability let malicious target pages inject instructions; it scored 10/10 and affected self-hosted model servers such as Ollama, LM Studio and vLLM, and was fixed in a later version.
- **[15:25–21:00]** Decepticon brings no model. Anthropic's October figures show newer Claude models blocking most multi-step hacking tasks without special access, and Red Team access is organization-only. Using a Claude subscription with third-party tools is not allowed. AI Multiple's test with a different harness found Qwen 4 35B finding about 20 of 108 holes for 24 cents a run and Claude Mythos 5.2 finding 69 for $27.97. Kai estimates local Qwen 4 35B needs roughly a 24 GB card plus 32 GB RAM, and notes Qwen found none of the 30 chained holes.
- **[21:00–24:27]** Another framework, Artex, was pulled after abuse reports, and an FBI alert and Shadowserver scans describe exposed agent frameworks; Decepticon was not among five frameworks Shadowserver named in attacks. Amazon's decoys showed attacking agents succeeding where basics were missing: default passwords, exposed keys, unprotected admin pages and unpatched software.
- **[24:27–26:54]** Kai recommends Decepticon for professional testers and students with labs, notes a Stanford study where nearly one in five agent findings were invalid, and lists setup steps: isolate in a VM, decline sharing, enable approval, set a spending cap, and use a real model name with an API key.

## Concepts

- Autonomous penetration-testing agents
- Benchmark saturation and hint leakage
- Human approval gates and spending caps
- Scope enforcement
- Telemetry defaults
- Prompt injection through target content
- Model refusals and security access tiers

## Relevance to the book

This supports the agent-harness discussion in Chapter 04 and security considerations in Chapter 05: an agent harness's default permissions, limits and data sharing matter as much as its capability, and agent security reports need human verification.

## Transcript

The full transcript is
[`transcripts/transcript_Xmwzp6xVEcI.md`](transcripts/transcript_Xmwzp6xVEcI.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
