---
video_id: "UE_vuadQrJ0"
title: "AI That’s Too Dangerous For You? What we learned from S.A.T.A.N"
channel: "IBM Technology"
speaker: "Jeff Crume"
published: 2026-06-11
url: "https://www.youtube.com/watch?v=UE_vuadQrJ0"
duration: "PT12M58S"
topics:
  - AI security
  - zero-day vulnerabilities
  - vulnerability scanning
  - responsible disclosure
  - DevSecOps
  - dual-use technology
---

# AI That’s Too Dangerous For You? What we learned from S.A.T.A.N

## One-sentence summary

Jeff Crume argues that AI models capable of finding and exploiting zero-day
vulnerabilities are a repeat of the 30-year-old S.A.T.A.N. controversy — a
dual-use tool whose risks are best managed through responsible disclosure and
DevSecOps rather than fear — and that defenders can win the race if they use
the same technology better than attackers do.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:28]** Crume opens with the claim that AI can now find thousands
  of zero-day vulnerabilities — bugs exploitable because no patch exists yet —
  and cites one recently discovered zero-day in an operating system known for
  its security that had eluded human detection for 27 years.
- **[01:20–02:44]** He traces the precedent to S.A.T.A.N. (System Administrator
  Tool for Analyzing Networks), developed by Dan Farmer and Wietse Venema — the
  latter a former IBMer — as one of the first automated vulnerability
  assessment tools. It was dual-use, controversial, and its name fueled the
  flames.
- **[02:44–03:40]** The argument that S.A.T.A.N. was too dangerous to release
  because it lowered the skill, time, and cost of attacks overlooked that
  defenders could use it too; it was a race, and vulnerability scanners such as
  Nessus are now an ordinary, uncontroversial industry.
- **[03:40–04:40]** He claims AI vendors have recently announced models capable
  of identifying and then exploiting zero-day vulnerabilities in every major
  operating system and every major web browser, and that the bugs found are
  often subtle — including one in OpenBSD that had been hiding in plain sight
  for nearly three decades despite the code being open source.
- **[04:40–07:00]** He walks through a risk-over-time timeline: a bug is
  introduced, discovered, publicized, patched, and the patch applied. Risk
  spikes at discovery — higher if only a few know — stays high once publicized,
  and falls only when the patch is applied. The danger zone is between
  discovery and application.
- **[07:26–08:21]** Because the technology is already out and there is "no
  unringing this bell," he argues leaked AI source code and leaked models will
  lead attackers to build versions without guardrails, as already happened with
  WormGPT, which he says will write malware and exploits on request.
- **[08:45–10:15]** He recommends responsible disclosure — notifying the vendor
  and giving a 30-, 60-, or 90-day head start — because the built-in timeframe
  pressures vendors to patch while limiting exposure, and asks why the same
  model shouldn't apply to AI vulnerability models.
- **[10:15–10:44]** He proposes integrating this next-level testing into the
  standard DevOps process as DevSecOps, so that no code ships without first
  being run through the AI wringer and defenders get a chance to plug holes
  before attackers exploit them.
- **[11:39–12:26]** He cites Mozilla's announcement that Firefox 150 included
  fixes for 271 vulnerabilities identified using one of these AI models, frames
  the situation as "AI versus AI," and quotes Mozilla's conclusion that "the
  defects are finite and we're entering a world where we can find them all" —
  while stopping short of declaring the end of zero days.

## Concepts

- Zero-day vulnerabilities and the patch gap
- S.A.T.A.N. and automated vulnerability assessment
- Dual-use security tooling
- Risk-over-time timeline (introduction → discovery → publicity → patch → application)
- Responsible disclosure and disclosure windows
- DevSecOps and shifting security into the pipeline
- Unguarded models and WormGPT
- AI versus AI: defender and attacker velocity

## Relevance to the book

This source is a concrete case study for Chapter 01's framing of AI capability
trends and dual-use risk, and for Chapter 05's argument that evaluation and
verification must be built into the engineering pipeline rather than bolted on
afterward — DevSecOps here is the security analogue of continuous evaluation.
It also illustrates the book's recurring point that capability is not the same
as safety: the same model that finds a bug can be used to exploit it, so the
harness, process, and disclosure norms around the model determine outcomes.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_UE_vuadQrJ0.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
