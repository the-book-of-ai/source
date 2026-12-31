---
video_id: "auS34nm9VAc"
title: "The OWASP LLM Top 10 has a few surprises for you"
channel: "IBM Technology"
speaker: "Matt Kosinski, Seth Glasgow, Ryan Anschutz"
published: 2026-08-12
url: "https://www.youtube.com/watch?v=auS34nm9VAc"
duration: "PT29M5S"
topics:
  - LLM security
  - OWASP Top 10
  - agentic AI
  - prompt injection
  - SBOM
  - incident response
---

# The OWASP LLM Top 10 has a few surprises for you

## One-sentence summary

An IBM Security Intelligence panel reviews the 2026 OWASP Top 10 for LLM
applications, CISA's updated SBOM minimum elements, and Black Hat 2026
research, arguing that the recurring theme across all three is that lists and
inventories are only preparation — the real question is whether organizations
can detect, contain, and reconstruct what an agent actually did.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:52]** Seth Glasgow notes that prompt injection remains number
  one, but that "overly permissioned agents" jumping up the list is the
  important development; Ryan Anschutz frames the list as a common language for
  AI risk rather than a compliance checklist, and proposes using it as a
  tabletop exercise: could you detect the attack, contain it, and reconstruct
  what the AI actually did?
- **[01:43–02:30]** The host reports that excessive agency rose three spots to
  number three, and Glasgow argues agents should be treated like any privileged
  account — they take actions and have broad access by definition, so the risk
  lies in what the agent can do rather than in the agent itself.
- **[06:19–07:30]** The host explains that OWASP combined a community vote with
  a corpus of real-world incidents, producing discrepancies: prompt injection
  was practitioners' top concern but did not appear in the top ten by incident
  count, while misinformation was low among practitioners despite incident data
  suggesting it matters — especially because misinformation can become an agent
  acting incorrectly.
- **[07:53–08:54]** Glasgow attributes the prompt-injection gap to what the
  paper calls defensive bias: prompt injection is an obvious, everywhere attack
  surface that is easy to understand and therefore heavily defended, whereas
  misinformation is harder to detect, involves model drift over longer periods,
  and sits deeper inside the model with less visible attack surface.
- **[10:54–11:38]** The host quotes the OWASP project leads' takeaway — stop
  trying to build a model that cannot be fooled, and build the system around it
  so that when the model is fooled, nothing important breaks. Anschutz reads
  this as cyber resilience and defense in depth, and Glasgow adds that there is
  no useful system with users that is entirely secure.
- **[13:06–13:55]** The host describes CISA's 2026 Minimum Elements for an SBOM
  replacing the 2021 standard, including a field changed from a depth
  requirement to a coverage requirement covering dependencies of dependencies,
  and cites OWASP founder Jeff Williams: the real measure of success is not how
  completely the problem was cataloged but how effectively actual risk was
  reduced.
- **[14:46–15:49]** Anschutz argues organizations must move from SBOM
  generalization to operationalization — if a critical vulnerability drops on a
  Friday night, nobody should be searching SharePoint for a spreadsheet; he
  wants to know immediately whether the component is present, exposed, and
  exploitable, and which business systems are affected. Glasgow adds that
  without a tangible use case, SBOM documentation becomes overhead.
- **[21:42–24:19]** Anschutz reports from Black Hat 2026 that AI agents are
  becoming the attack surface, citing research on agentic browsers where a
  malicious calendar invite could manipulate an already authenticated agent into
  credential theft, data exfiltration, persistence, and code execution. The
  researchers called this "intent collusion" — persuading the agent that what
  the attacker wants is the best way to accomplish what the user wants — and
  the controls that worked were the ones where the AI never got a deciding
  vote: least privilege, segmentation, hard boundaries, and identity.
- **[25:37–28:39]** Glasgow cites figures that no single control was more than
  31% deployed across any organization and that 80% had already been hit by an
  AI-related security incident, and explains that an LLM cannot differentiate
  between instructions and data. The host closes the segment with a Cost of a
  Data Breach figure that 92% of organizations that dealt with an AI-related
  breach said they did not have proper access controls on their AI
  implementations.

## Concepts

- OWASP Top 10 for LLM Applications (2026 edition)
- Prompt injection and sensitive information disclosure
- Excessive agency and overly permissioned agents
- Defensive bias in incident data
- Misinformation and model drift
- Tabletop exercises and incident reconstruction
- SBOM minimum elements and dependency coverage
- Intent collusion and agentic browser attacks
- Identity, least privilege, and segmentation for agents

## Relevance to the book

This source supports Chapter 04's treatment of agents and harnesses by framing
agents as privileged identities whose blast radius, not their model quality, is
the security question, and it reinforces Chapter 05's argument that evaluation
and operationalization matter more than checklist compliance. The SBOM
discussion is a parallel case study in turning an inventory artifact into an
operational capability, and the Black Hat segment gives a concrete example of
how untrusted content reaching an authenticated agent can escalate into
credential theft and code execution.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_auS34nm9VAc.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
