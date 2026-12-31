---
video_id: "x_fBn7lto4Q"
title: "Claude Mythos: Marketing hype or the end of cybersecurity?"
channel: "IBM Technology"
speaker: "Matt Kosinski, Sridhar Muppidi, Michelle Alvarez, and Dustin \"EvilMog\" Heywood"
published: 2026-04-15
url: "https://www.youtube.com/watch?v=x_fBn7lto4Q"
duration: "PT29M32S"
topics:
  - AI security
  - vulnerability discovery
  - insider threats
  - social engineering
  - zero trust
  - agent identity
---

# Claude Mythos: Marketing hype or the end of cybersecurity?

## One-sentence summary

The Security Intelligence panel weighs Anthropic's limited-release Claude Mythos Preview and Project Glasswing against the hype, argues that AI vulnerability discovery is a force multiplier requiring triage and automation, and connects that shift to rising scam losses and insider-recruitment trends.

## Key claims

These are the speakers' claims and characterizations, taken from the timed transcript.

- **[01:03–01:50]** Anthropic's Project Glasswing gives a handful of partners, including AWS, Apple, JP Morgan Chase, and the Linux Foundation, access to Claude Mythos Preview. Anthropic says the model has found thousands of zero-day vulnerabilities across major operating systems and web browsers, including in OpenBSD, FFmpeg, and the Linux kernel, and says it is too powerful to release widely.
- **[03:31–04:21]** Sridhar Muppidi says finding vulnerabilities is relatively easy but creates a noise problem: defenders need exploit validation and prioritization so they can focus limited time on the holes that matter.
- **[04:56–05:29]** Dustin Heywood says many AI-generated bug reports are low-quality "AI slop," citing curl as an example, but that higher-quality bugs are now appearing. He cautions that Anthropic disabled guardrails such as browser sandboxing when producing proof-of-concept exploits.
- **[08:21–08:52]** Michelle Alvarez describes a dual-use dynamic in which defenders use these models to write better code and find vulnerabilities while attackers use them for nefarious purposes. She says the first response is not to panic, but to understand exposure and have a plan.
- **[12:06–12:55]** The panel cites the FBI's 2025 Internet Crime Report: more than one million complaints, more than $20 billion in reported losses, a 26% year-over-year jump, and 22,000 complaints with an AI component totaling nearly $900 million, mostly investment scams, romance scams, and business email compromise.
- **[14:22–14:50]** Sridhar Muppidi argues that generative AI cleans up previously obvious bad emails, DNS, images, and videos, broadening the attack surface beyond gullible users to ordinary people and organizations.
- **[20:33–21:20]** The panel discusses a possible Lapsus recruiting ad offering to pay for VPN, VDI, Citrix, or AnyDesk credentials, and cites Accenture data showing a 69% increase in insiders offering access in 2025 versus 2024 and a 127% surge in hackers recruiting insiders compared with 2022.
- **[26:51–27:16]** Sridhar Muppidi says insider threats now include agents as well as people, since agents can have identities and be coerced into giving up tokens; he frames the response around understanding the expanded attack surface and applying zero-trust principles.

## Concepts

- Claude Mythos Preview and Project Glasswing
- Zero-day vulnerability discovery
- AI-generated bug reports and "AI slop"
- Responsible disclosure and bug bounty strain
- IC3 Internet Crime Report and business email compromise
- Generative AI social engineering
- Insider threat and access selling
- Lapsus recruiting
- Zero trust, least privilege, and just-in-time access
- Agent identity as an insider-threat surface

## Relevance to the book

This source supports Chapters 06+ on security, governance, and production, and connects to Chapter 04's treatment of agents and identity. The panel's discussion of vulnerability triage, responsible disclosure, insider access, and agents as a new insider-threat surface is useful for explaining why AI capability increases both defensive leverage and governance burden.

## Transcript

The full transcript is
[`transcripts/transcript_x_fBn7lto4Q.md`](transcripts/transcript_x_fBn7lto4Q.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
