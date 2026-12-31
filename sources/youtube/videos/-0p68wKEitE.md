---
video_id: "-0p68wKEitE"
title: "Why OpenAI is calling for a ‘cyber defense surge.’ Plus: Find Evil! winners and TeamPCP losers"
channel: "IBM Technology"
speaker: "Matt Kosinski, Michelle Alvarez, Nick Bradley, J.R. Rao"
published: 2026-09-02
url: "https://www.youtube.com/watch?v=-0p68wKEitE"
duration: "PT29M9S"
topics:
  - cyber defense
  - AI agents
  - incident response
  - threat intelligence
  - credential hygiene
  - open-weight models
---

# Why OpenAI is calling for a ‘cyber defense surge.’ Plus: Find Evil! winners and TeamPCP losers

## One-sentence summary

The Security Intelligence panel discusses an OpenAI-led open letter calling for
a global surge in cyber defense, the SANS Institute's Find Evil! hackathon
winners for autonomous incident-response agents, and how Flare unmasked alleged
TeamPCP leaders through poor credential hygiene.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:03–01:34]** The host notes that roughly a hundred organizations,
  including IBM, signed an OpenAI open letter urging a "global surge in cyber
  defense" to get ahead of AI-enabled attacks, and that the letter includes
  three principles: go beyond status quo security, empower more defenders with
  cyber-capable AI, and mobilize a collective response.
- **[02:21–03:40]** J.R. Rao argues the letter shifts the discussion from
  restricting powerful AI toward getting defensive capabilities into the hands
  of trusted defenders early, and that the industry must move from sharing
  threat intelligence and indicators of compromise to sharing remediation
  strategies and patches, making time to remediation the critical metric.
- **[04:26–05:28]** Michelle Alvarez reads the letter as a call for broader
  sharing between private and public sectors and for organizations to assess
  their own gaps, noting that many signers already implement the recommended
  baseline security while others have not yet reached that baseline.
- **[07:10–08:08]** Nick Bradley argues defenders must be empowered to do much
  of what adversaries can do, since attackers strip off the guardrails placed
  on AI while defenders remain constrained; the host adds that a guest had
  predicted defenders would gravitate to open-weight models for that reason.
- **[11:30–12:00]** Rao warns that collective defense will be asymmetric:
  banks and technology companies will get sophisticated AI defenses, but
  hospitals, municipalities, water systems, and small critical infrastructure
  operators must not be forgotten.
- **[12:43–13:38]** Alvarez observes that the five Find Evil! winners, all
  available on the SANS SIFT Workstation, were not necessarily the fastest
  harnesses but the smarter ones — agents that question themselves the way a
  human investigator would during a real incident.
- **[15:46–16:37]** Rao distinguishes finding evil from acting on evil: he
  says the hackathon shows autonomous cyber investigation is becoming credible,
  but it does not justify handing unrestricted incident-response authority to
  agents, since actions like shutting down servers, revoking identities,
  changing firewall policies, and terminating processes still warrant a human
  in the loop.
- **[21:54–22:54]** The host recaps that TeamPCP stole a service account token
  for the security scanner Trivy, published a malicious release that LiteLLM
  ran, and that alleged TeamPCP leaders were arrested in Australia after Flare
  researchers attributed accounts sharing the name deadCatX3 and reused
  passwords to the same person; **[24:12–24:56]** Rao frames this as a symmetry
  between attackers exploiting the software trust graph and investigators
  traversing the identity graph, adding that ego created the telemetry that
  exposed them.

## Concepts

- Collective cyber defense and the OpenAI open letter
- Sharing remediation and patches, not just threat intelligence
- Time to remediation as a security metric
- Empowering defenders versus constraining them with guardrails
- Autonomous incident-response harnesses (Find Evil!, SIFT Workstation)
- Agent self-questioning and hallucination risk
- Human-in-the-loop for high-consequence response actions
- Credential hygiene, identity-graph attribution, and supply chain compromise

## Relevance to the book

This episode supports Chapter 04 (Agents & Harnesses) by showing real-world
harness design trade-offs — self-questioning investigation agents versus
bounded autonomy for response actions — and Chapter 05 by illustrating how
practitioners evaluate agent output, keep humans accountable for
high-consequence actions, and treat agents as force multipliers rather than
replacements. It also touches Chapter 03's open-weight discussion, since
panelists argue defenders may need open-weight models to match attacker
capability.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_-0p68wKEitE.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
