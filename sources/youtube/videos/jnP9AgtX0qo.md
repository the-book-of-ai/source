---
video_id: "jnP9AgtX0qo"
title: "Can Your AI Use Sensitive Data Safely? 5 Capabilities You Need"
channel: "IBM Technology"
speaker: "Jeff Crume"
published: 2026-11-03
url: "https://www.youtube.com/watch?v=jnP9AgtX0qo"
duration: "PT11M35S"
topics:
  - sensitive data
  - data governance
  - data sovereignty
  - access control
  - audit trails
  - AI security
---

# Can Your AI Use Sensitive Data Safely? 5 Capabilities You Need

## One-sentence summary

Jeff Crume argues that using sensitive data with AI requires five foundational
controls — visibility, automated classification, residency and sovereignty
governance, identity and access management, and immutable audit evidence — so
that regulated data becomes a strategic asset rather than a compliance
exposure.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:35]** AI can leak data at machine speed, so the controls built to
  keep humans from accessing sensitive data must also operate at machine speed.
  Crume notes that the data making AI most useful — personally identifiable
  information, personal health information, and financial information — is
  often the most sensitive data an organization holds.
- **[01:02–01:56]** The first control is visibility, because "you can't protect
  what you can see." Most organizations lack a single view of where sensitive
  and regulated data lives, and data moves across on-premises servers and
  endpoints, cloud and SaaS systems, and networks in flight. Organizations also
  need to know who is using the information and why.
- **[01:56–03:36]** The second control is classification by sensitivity level,
  since controls cannot be matched to value without it: too much control blows
  the budget and stifles innovation, too little risks fines and lost customer
  trust. Crume argues manual tagging is slow, error-prone, and leaves gaps, so
  classification must be automated and continuous, applied early and often
  before data reaches AI systems.
- **[03:36–06:48]** Crume distinguishes three concepts: data residency (where
  data is physically stored), data sovereignty (which laws and governmental
  authority apply), and data localization (a legal requirement that certain
  data be stored and processed within a particular country or region). He uses
  the example of a US company storing data in a German data center, which may
  subject that data to German and EU law such as GDPR, and notes that cloud
  environments complicate jurisdiction and may not expose processing location
  as metadata.
- **[07:18–08:33]** The third control is access control, framed through
  identity and access management as "four As": administration (provisioning and
  deprovisioning accounts via approval workflows, applying least privilege),
  authentication (establishing identity using multifactor authentication and
  passkeys), and authorization (determining what an identity may do, using
  role-based and conditional access control).
- **[08:56–10:16]** The fourth A is audit, which Crume pairs with the fifth
  control, evidence. Auditors and regulators want real evidence rather than
  assumptions, and rebuilding lineage and data-movement records after the fact
  is worse than capturing movements through automated logging into an immutable
  audit trail, then analyzing reports. Auditors will ask where the data is, who
  accessed it, what they did with it, and which AI used it.
- **[10:16–11:19]** Crume concludes that trustworthy AI depends on trustworthy
  data, which depends on controls that let you see it, identify its sensitivity,
  constrain it against company policy and national law, control who accesses
  it, and prove it to auditors. With those controls in place, sensitive data
  moves from a compliance exposure to a strategic AI asset.

## Concepts

- Machine-speed data controls for AI systems
- Visibility across on-premises, endpoint, cloud, and in-flight data
- Automated, continuous sensitivity classification
- Data residency, data sovereignty, and data localization
- Jurisdictional complexity in cloud environments (e.g., GDPR)
- Identity and access management: administration, authentication,
  authorization, audit
- Principle of least privilege, MFA, passkeys, RBAC, conditional access
- Immutable audit trails and continuous evidence for regulators

## Relevance to the book

This source supports Chapter 01 (Foundations) and Chapter 05 (Building a Stack,
Context Engineering, Evaluation) by framing data governance as a precondition
for agentic and RAG systems rather than an afterthought: retrieval pipelines and
agent tools that touch PII, PHI, or financial records need classification,
access boundaries, and audit evidence designed in before deployment. The
residency/sovereignty/localization distinction is also useful vocabulary for
the glossary appendix and for local-first stack decisions about where models and
data actually run.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_jnP9AgtX0qo.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
