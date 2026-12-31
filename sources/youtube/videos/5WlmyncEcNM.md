---
video_id: "5WlmyncEcNM"
title: "Open Source Security in the Age of AI"
channel: "IBM Technology"
speaker: "Jeff Crume"
published: 2026-10-27
url: "https://www.youtube.com/watch?v=5WlmyncEcNM"
duration: "PT10M17S"
topics:
  - open source security
  - vulnerability remediation
  - AI security
  - software supply chain
  - coordinated disclosure
  - backporting
---

# Open Source Security in the Age of AI

## One-sentence summary

Jeff Crume argues that AI has made finding open-source vulnerabilities the easy
part, so the real security bottleneck is now remediation — validating,
backporting, testing, and deploying fixes — which requires upstream
collaboration and coordinated efforts like Lightwell and Akrites rather than
isolated private forks.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:55]** Crume claims roughly 90% of a modern enterprise codebase is
  open source, spanning banks, hospitals, power grids, telecoms, cloud
  platforms, and AI services, much of it written by volunteers and small teams.
  He argues this model works well for innovation but does not scale for
  time-sensitive maintenance, and that because everything is interconnected, a
  flaw in one obscure library ripples out to thousands of downstream
  applications.
- **[00:55–01:35]** He claims AI is collapsing vulnerability discovery time
  from weeks of skilled research to minutes, citing Anthropic's Project
  Glasswing as an example that found 2,300 vulnerabilities across 400
  open-source projects, including a bug that had sat in plain sight in an
  open-source operating system for 27 years.
- **[01:35–02:09]** Crume argues attackers have access to similar discovery
  capabilities, so the bottleneck is no longer finding the flaw but everything
  that happens afterward — the race is between the good guys shipping a
  well-applied patch and the bad guys shipping a devastating exploit.
- **[02:09–03:36]** He contends that fixing a vulnerability safely is much
  harder than finding it: teams must identify affected versions, map
  dependencies, assess business impact, develop a fix, run regression testing,
  validate compatibility across systems, and deploy to production without
  breaking anything. He adds that simply upgrading to the latest version is
  often unrealistic because of dependency conflicts, regulatory constraints,
  and custom code layered on top, so tailored backports or validated
  alternative fixes are needed — work that requires real engineering judgment
  and that AI can help with but not fully replace.
- **[04:18–04:46]** Crume argues that finding more bugs does not automatically
  make anyone safer and can make things worse if the ecosystem cannot absorb
  the volume of fixes, so a new approach is needed that matches the scale of
  the problem — and that trust starts upstream, at the source of open source.
- **[04:46–05:20]** He claims open-source projects carry years of architectural
  decisions and institutional knowledge that an AI model cannot infer directly
  from the code, making human maintainers essential for validating fixes and
  understanding second-order effects. Contributing remediation upstream
  strengthens the ecosystem for everyone, whereas isolated forks create
  fragmentation.
- **[05:50–06:47]** Crume says no single company can secure open source alone
  and describes two coordinated efforts: Lightwell, which identifies,
  validates, and engineers remediations for enterprise environments and
  contributes fixes upstream where possible, and Akrites, which focuses on
  coordinated discovery, maintainer engagement, and reducing duplicated effort.
  Together he presents them as connecting discovery, remediation, validation,
  disclosure, and deployment into one coordinated workflow.
- **[06:47–07:57]** He describes the Lightwell workflow as discovery of
  vulnerabilities buried in an organization's application stack, AI-assisted
  analysis of what the vulnerability does and how it can be exploited,
  development of a fix that can often be backported to the version a customer
  already runs, engineering review and testing to validate the patch, and
  delivery through trusted software repositories so organizations can
  incorporate it into existing deployment and patching processes — with the fix
  then contributed back upstream.

## Concepts

- Open-source dependency risk and downstream ripple effects
- AI-accelerated vulnerability discovery
- Remediation as the new bottleneck
- Backporting versus version upgrades
- Regression testing and compatibility validation
- Upstream contribution versus private forks
- Coordinated vulnerability disclosure and embargo handling
- Lightwell and Akrites as shared remediation infrastructure

## Relevance to the book

This source supports Chapter 05's treatment of evaluation and validation as
first-class engineering work: Crume's point that a proposed patch is not
automatically trusted and must be reviewed and tested maps directly onto the
book's argument that AI-generated artifacts require verification before
deployment. It also reinforces Chapter 04's framing of agents as tools that
assist rather than replace skilled engineers, and Chapter 06's resource
orientation toward shared infrastructure and coordinated ecosystems. His
closing claim at **[09:17]** — that the future of open-source security will be
defined by who can fix the ecosystem safely, responsibly, and at scale rather
than who finds the most vulnerabilities — is a useful framing for the book's
local-first, accountable-engineering stance.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_5WlmyncEcNM.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
