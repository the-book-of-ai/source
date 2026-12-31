---
video_id: "VoSQZBguB1A"
title: "The PHP bug threatening the web. Plus, who's auditing AI?"
channel: "IBM Technology"
speaker: "Patrick Austin, Nick Bradley, Don Cowan, Jim Guinn"
published: 2026-10-28
url: "https://www.youtube.com/watch?v=VoSQZBguB1A"
duration: "PT20M22S"
topics:
  - AI-assisted vulnerability discovery
  - PHP security
  - AI model evaluation
  - external audits
  - Tor
  - security hygiene
---

# The PHP bug threatening the web. Plus, who's auditing AI?

## One-sentence summary

An IBM Security Intelligence panel discusses AI-assisted discovery of two
PHP vulnerabilities whose exploit details leaked before patches landed, debates
whether Anthropic's employee-like access for outside model evaluators is real
assurance or a publicity stunt, and reviews how hijacked Tor exit relays
exposed credentials through a reused password.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:28–02:50]** The panel describes the "PHP2Shell" vulnerabilities, for
  which the PHP Foundation released patches and a statement on future security
  updates. Nick Bradley argues the severity came from timing: exploit
  information leaked before patches were available, and the bugs were
  discovered using AI. He notes the exploit chain is difficult to use but says
  the episode shows the risk of a single point of failure across 70% or more of
  the web.
- **[02:50–04:04]** Bradley argues the first problem is knowing where PHP is
  installed, since it is embedded in many systems where it is not obvious.
  Versions 8.1 and prior are vulnerable and will not be patched, and upgrading
  can break legacy systems running behind it. He says this requires a
  strategic approach, a seriously agile patch management program, and
  willingness to accept downtime.
- **[04:51–06:41]** Jim Guinn argues the bigger question is not how to mitigate
  one incident but how software and firmware producers adopt the same
  frontier-model tooling that researchers and attackers use, embedding
  secure-by-design practices into the software lifecycle. He says there will be
  another black swan, and predicts a bigger event within 18 to 24 months.
- **[09:03–10:58]** The panel describes Anthropic inviting outside evaluators
  onto its campus with office space, company hardware, and employee-like access
  to internal tools roughly on par with its own risk assessment teams. The
  arrangement is described as the highest of three access tiers, which includes
  publication rights; lower tiers involve narrow-scope investigations with
  approval, or publication without approval subject to Anthropic restricting
  content and evaluators writing rebuttals.
- **[11:25–13:27]** Guinn compares the arrangement to the Big Four accounting
  firms' peer review rotation, where firms audit each other's papers to test
  methodologies and find what the primary auditor missed. He argues frontier AI
  companies should adopt a similar rotation, with competitors inspecting each
  other's models and sharing results through responsible disclosure, which he
  says would make the public more comfortable than contracted third parties.
- **[13:57–15:56]** Nick Bradley calls the arrangement an overblown,
  complicated publicity stunt and a reinvention of an existing model, while
  Don Cowan agrees it is likely a publicity stunt but says it would be a good
  proof of concept if the evaluators deliver results — something he notes can
  also be accomplished by bringing in outside individuals.
- **[16:20–17:33]** The panel discusses 333 Tor exit nodes hijacked for a few
  days in October, with anonymous traffic and emails redirected and
  intercepted. According to Ars Technica and Tor volunteers, the attacker
  reused valid passwords to access a Tor management server and installed a
  Linux backdoor and credential stealer. Bradley says he assumes anything
  involving Tor is bad.
- **[18:10–19:29]** The panelists agree they assume Tor exit nodes are
  compromised, though Don Cowan notes benefits for people circumventing
  censorship. Asked whether the unverifiable RSA key and reused password are a
  hygiene flub or a larger anonymity issue, Bradley calls it just a flub,
  citing other threat-actor website compromises this year, and says being a
  threat actor does not make you immune to bad security practices.

## Concepts

- AI-assisted vulnerability discovery
- Patch management and legacy system risk
- Single points of failure in shared infrastructure
- Secure by design
- External security audits and assumption testing
- Tiered access and publication rights for model evaluators
- Peer review and audit rotation as an assurance model
- Tor exit relays and credential harvesting
- Security hygiene among attackers

## Relevance to the book

This episode supports Chapter 05's treatment of evaluation and assurance: the
panel's debate over Anthropic's evaluator access, tiered publication rights,
and the proposed peer-review rotation is a concrete case study in who gets to
audit a model and under what constraints. The PHP2Shell discussion also
illustrates Chapter 04's argument that agentic tooling changes the economics of
finding and exploiting vulnerabilities, and Guinn's call to embed the same
tools in the software lifecycle connects to the book's secure-by-design and
local-first testing themes.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_VoSQZBguB1A.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
