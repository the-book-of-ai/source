---
video_id: "qV36V-WOsDo"
title: "The patching gap: Hacked fridges, AI ransomware and Mythos finds"
channel: "IBM Technology"
speaker: "Patrick Austin, Claire Nunez, MJ Vaidya"
published: 2026-10-21
url: "https://www.youtube.com/watch?v=qV36V-WOsDo"
duration: "PT29M28S"
topics:
  - OT security
  - patching
  - AI ransomware
  - agent identity
  - vulnerability management
  - cyber insurance
---

# The patching gap: Hacked fridges, AI ransomware and Mythos finds

## One-sentence summary

On episode 56 of Security Intelligence, host Patrick Austin and panelists
Claire Nunez and MJ Vaidya walk through three stories — hijacked supermarket
refrigeration controllers, a Semperis survey linking AI to most ransomware
attacks, and Bank of America's hiring of 1,000 contractors to patch
vulnerabilities surfaced by Anthropic's Mythos — and argue that patching,
agent governance, and identity controls must be continuous rather than
one-time activities.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:02–01:57]** The panel describes French supermarkets including
  Carrefour, Monoprix, and Intermarché whose refrigeration systems were
  hijacked, with cases reaching 50°C (122°F) and some units smoking or
  catching fire. The affected Danfoss, Copeland, and Dixell management systems
  were internet-connected and running outdated firmware; Danfoss had issued a
  firmware update earlier in the year after Team82 reported the
  vulnerabilities, yet many units were still unpatched.
- **[02:21–04:06]** Vaidya argues the problem spans the whole product
  lifecycle: testing of network connectivity, hardware and chips, and software
  at build time; timely manufacturer rollout of firmware updates; third-party
  and supply-chain risk, since such products are not built by a single
  manufacturer; and a design that lets customers stay continuously protected
  after purchase.
- **[04:39–05:50]** Nunez frames patching as a risk trade-off: taking systems
  offline is expensive, but unplanned downtime is worse — lost product,
  millions of euros of spoilage across the country, or in manufacturing and
  power settings, potential loss of life. Controlled, scheduled downtime
  should be weighed against unknown-duration outage and reputational risk.
- **[10:42–11:40]** The panel cites the 2026 Ransomware Risk Report from
  Semperis, which surveyed 1,200 IT professionals across nine countries and
  eight industries, reporting that 84% of ransomware attacks were generated
  with AI help, 69% of victims were attacked multiple times, and 59% of those
  victims paid at least once. Nunez notes that payment statistics are
  understated because not every company discloses paying.
- **[13:08–14:44]** Vaidya recommends treating AI agent identities as an
  insider threat: apply controls across the lines of defense, consider kill
  switches and incident triggers for anomalous agent behavior, test in a
  harnessed environment, run continuous monitoring and governance rather than
  point-in-time checks, plan for resilience and a "minimum viable company,"
  and account for third-party agents reaching into the environment.
- **[19:44–21:22]** Bank of America hired an additional 1,000 contractors this
  year to remediate vulnerabilities found with Anthropic's Mythos tool, used
  as part of Anthropic's Project Glass Wing initiative, in service of
  regulatory compliance. Vaidya agrees with CEO Moynihan's claim that once you
  patch, remediation costs fall, but stresses that patching must not be a
  point-in-time activity for manufacturers or customers.
- **[22:53–23:44]** Nunez argues humans and machines must work hand in hand
  for now, because AI may find issues without full context while humans supply
  experience; she points to Bank of America's contractor hiring as evidence
  that institutions are improving posture with both humans and machines rather
  than automating everything immediately.
- **[25:06–26:10]** Onboarding 1,000 contractors on top of 3,000 existing
  workers raises access-management concerns. Vaidya says identity and access
  management fundamentals — onboarding, offboarding, user access reviews, and
  insider monitoring — should not change just because headcount was added, and
  that digital assets can assist but the processes must be continuously
  verified.

## Concepts

- OT/IoT firmware patching and internet-exposed controllers
- Planned versus unplanned downtime trade-off
- Cyber insurance clauses and shared manufacturer/customer responsibility
- AI-assisted ransomware generation and detection difficulty
- Agent identities as insider threats
- Kill switches, guardrails, and continuous agent governance
- AI-driven vulnerability discovery and remediation pipelines
- Contractor onboarding, offboarding, and access reviews

## Relevance to the book

This episode supports Chapter 04 and Chapter 05: it treats AI agents as
identities that need guardrails, kill switches, harnessed testing, and
continuous monitoring rather than one-off review, and it illustrates how
AI-accelerated vulnerability discovery changes remediation workload and
evaluation cadence. It also reinforces the book's argument that tooling
outputs — whether from Mythos or from an agent — require human context and
sustained process, not a single push.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_qV36V-WOsDo.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
