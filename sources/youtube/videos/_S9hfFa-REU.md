---
video_id: "_S9hfFa-REU"
title: "Quantum deadlines move up, and AI targets government agencies"
channel: "IBM Technology"
speaker: "Patrick Lucas Austin, Dave McGinnis, Jeff Crume, J.R. Rao"
published: 2026-12-09
url: "https://www.youtube.com/watch?v=_S9hfFa-REU"
duration: "PT46M35S"
topics:
  - agentic offensive frameworks
  - post-quantum cryptography
  - credential theft
  - cyber insurance
  - AI security
  - government cyber defense
---

# Quantum deadlines move up, and AI targets government agencies

## One-sentence summary

On this Security Intelligence episode, host Patrick Lucas Austin and panelists
Dave McGinnis and Jeff Crume walk through three AI-accelerated security stories
— agentic offensive frameworks hitting government agencies, the React2Keys
credential-theft campaign, and underinsured retailers — before J.R. Rao argues
that AI-driven cryptanalysis and an NSA advisory mean post-quantum migration
must start now rather than at a future 2030 milestone.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[02:12–03:06]** Jeff Crume defines an "agentic offensive framework" (AOF)
  as AI agents leveraged to run attacks, arguing that this lowers the expertise
  required — "point and click here to hack" — and acts as a force multiplier
  for attackers the same way agents do for defenders. He notes agents do not
  get tired and will keep trying until one of many attempts succeeds.
- **[05:16–06:51]** Dave McGinnis stresses that agents do not get tired,
  frustrated, or distracted, and can learn from each other, but that the
  underlying vulnerabilities are the same ones defenders already know how to
  fix. He argues the problem is not alien technology attacking alien
  technology, but a "vulmageddon" of new vulnerabilities where the known
  solutions simply have to be executed much faster.
- **[14:56–16:41]** Discussing the React2Keys campaign, Crume says agents are
  becoming able to value and prioritize stolen credentials — user IDs,
  passwords, API keys, tokens, database credentials — learning over time which
  loot is most useful. He claims the pace has compressed from weeks and days to
  minutes, describing it as "ants to a picnic."
- **[17:09–18:13]** Austin relays CloudSEK's findings from the attackers' own
  infrastructure: a 1.9 million line exfiltration log with 900,000 files
  including AWS access keys, Google Cloud account keys and API keys, and GitHub
  access tokens, accumulated over roughly ten days and affecting about 400
  organizations.
- **[23:11–24:06]** Austin cites a Reuters report on insurer CFC data showing
  only 43% of small and midsize retailers carry cyber insurance, compared with
  81% of financial services companies and 71% of technology companies, amid
  rising ransomware and AI-powered attacks ahead of peak season.
- **[33:50–34:47]** J.R. Rao says AI is now demonstrating an ability to
  discover cryptographic weaknesses at a pace and scale not seen before, and
  that recent announcements from OpenAI, Anthropic, and the National Security
  Agency should serve as a wake-up call to accelerate crypto modernization
  toward "crypto resiliency" now, not when quantum computers arrive.
- **[39:44–41:16]** Rao points to an NSA cybersecurity advisory dated December 2
  that advises an "immediate" transition to post-quantum cryptography to
  protect national security systems, alongside statements from OpenAI and
  Anthropic that they would migrate their systems in the first half of 2027,
  and reiterates CNSA 2.0 policy and the presidential executive order.
- **[41:47–45:00]** Rao lays out five steps for migration: build cryptographic
  visibility including a cryptographic bill of materials (CBOM), prioritize by
  business and security risk, develop and start executing a migration roadmap
  without waiting for perfection, bake in crypto agility and resilience rather
  than coupling to one algorithm, and account for supply chain and procurement
  dependencies.

## Concepts

- Agentic offensive frameworks (AOFs)
- AI as a force multiplier for both attackers and defenders
- Credential theft, hard-coded secrets, and vaulting
- AI usage governance and cloud/AI billing as a detection signal
- Cyber insurance underwriting and due diligence
- Post-quantum cryptography (ML-KEM, ML-DSA, SL-DSA)
- Shor's algorithm and public-key cryptography assumptions
- Cryptographic bill of materials (CBOM) and crypto agility

## Relevance to the book

This episode is a useful grounding source for Chapter 04 and Chapter 05: the
panel describes agents as tireless, parallel, and self-improving, which is the
same harness-and-orchestration picture the book uses, but applied to offense.
McGinnis's point that AI usage should be part of an organization's governance
and monitoring system connects directly to the evaluation and observability
material in Chapter 05. Rao's migration guidance — visibility first, then
risk-based prioritization, then execution, with crypto agility and supply chain
in scope — is a concrete example of the "you cannot protect what you cannot
see" inventory discipline that underpins the foundations in Chapter 01, and it
illustrates how a standards-driven migration is an enterprise transformation
rather than a patch.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript__S9hfFa-REU.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
