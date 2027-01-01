---
video_id: "10XtOi4Lbes"
title: "Have we finally solved social engineering? Plus: World Cup fraud, AI IDs and an IBM/OpenAI collab"
channel: "IBM Technology"
speaker: "Matt Kosinski, Dave Bales, Kimmie Farrington, J.R. Rao, Jayesh Kamat"
published: 2026-06-24
url: "https://www.youtube.com/watch?v=10XtOi4Lbes"
duration: "PT39M10S"
topics:
  - social engineering
  - AI agents
  - agent identity
  - application security
  - phishing and fraud
  - AI security
---

# Have we finally solved social engineering? Plus: World Cup fraud, AI IDs and an IBM/OpenAI collab

## One-sentence summary

An IBM Security Intelligence panel debates whether AI-native operating
systems can end social engineering, examines World Cup-themed fraud and
Estonia's proposal to give AI agents their own IDs, and hears from Jayesh
Kamat about IBM's Security Harness built on OpenAI models.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:37]** J.R. Rao argues the end of social engineering will not
  arrive because humans get smarter, but because humans are removed from
  routine trust decisions; Dave Bales adds that LLMs are themselves being
  social engineered.
- **[01:09–02:05]** The panel discusses Arun Vishwanath's Dark Reading op-ed,
  which posits that an OS-integrated LLM with visibility across a device's
  apps and platforms could flag social engineering the way endpoint protection
  reduced computer viruses.
- **[03:01–03:58]** Kimmie Farrington argues LLMs are vulnerable to
  instruction flattening and injection prompts, so they can be social
  engineered too; she likes the idea of multiple agents questioning every
  exchange in the operating stack but says the approach is not there yet.
- **[05:28–06:50]** Rao lists three human weaknesses: making security
  decisions without enough context, cognitive overload that attackers exploit
  with volume, and poor phishing detection — concluding that automation is
  needed to counter automated attacks.
- **[06:50–07:41]** Rao argues social engineering will not disappear but
  become an interface problem, with attackers targeting AI assistants, trust
  models, memory systems, and agent instructions.
- **[14:22–17:39]** Cyble Research and Intelligence Labs' Operation FanTrap
  identified nearly 4,000 malicious domains using fraudulent World Cup
  branding to spread malware, steal money, and hijack credentials; Rao calls
  the World Cup a global attack surface and describes the fraud as
  industrialized rather than sophisticated.
- **[26:48–27:43]** Rao argues agent identity must go beyond a user ID,
  password, or passkey to include provenance, owner, purpose, reputation, and
  permissions, and warns that IAM architectures will be strained by agent
  scale — citing Jensen Huang's GTC keynote expectation of 5 million agents
  at Nvidia.
- **[34:12–35:41]** Jayesh Kamat describes IBM's Security Harness, which
  constrains frontier AI models to scan application code, find chained
  vulnerabilities, and prove exploitability, all with enterprise controls
  including logs, audits, and traceability.

## Concepts

- Social engineering and AI-native operating systems
- Prompt injection and instruction flattening
- Behavioral authentication and pattern-based trust
- Human-in-the-loop and on-the-loop oversight
- Operation FanTrap and brand-abuse domain fraud
- Non-human identity and agent identity
- IAM scale for millions of agents
- Security harness for frontier models

## Relevance to the book

This episode is a direct source for Chapter 04's treatment of agents and
harnesses: Kamat's Security Harness is a concrete example of wrapping a
frontier model in enterprise controls, logging, and traceability, while the
panel's discussion of prompt injection and agent frailties supports the
argument that guardrails and human oversight at critical points are design
requirements rather than afterthoughts. The agent-identity segment feeds the
discussion of permissions, accountability, and scoping for non-human actors,
and the fraud segment illustrates how attention-driven social engineering
scales against both individuals and enterprises.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_10XtOi4Lbes.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
