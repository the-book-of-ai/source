---
video_id: "g4CNcUAqM4Q"
title: "GPT-Red: Can AI red teams stop prompt injections?"
channel: "IBM Technology"
speaker: "Matt Kosinski, Michelle Alvarez, Nick Bradley, Kimmie Farrington"
published: 2026-07-22
url: "https://www.youtube.com/watch?v=g4CNcUAqM4Q"
duration: "PT31M30S"
topics:
  - prompt injection
  - AI red teaming
  - cybersecurity
  - social engineering
  - deskilling
  - threat intelligence
---

# GPT-Red: Can AI red teams stop prompt injections?

## One-sentence summary

A Security Intelligence panel hosted by Matt Kosinski weighs OpenAI's internal
GPT-Red red-teaming model, the open-source ScamBuster tool for baiting email
scammers, and Bruce Schneier's argument that AI is widening the gap between
skill and ability in cybersecurity — concluding that the bots should not be
given free rein.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:09–01:36]** Kosinski describes GPT-Red as OpenAI's internal automated
  red-teaming model, trained to be a master prompt injector, and reports that
  in one competition it achieved an 84% success rate versus 13% for human red
  teamers. He adds that OpenAI credits GPT-Red with making GPT 5.6 more robust,
  citing fake chain-of-thought attacks that were 95% effective on GPT 5.1 but
  only 10% effective on GPT 5.6.
- **[04:03–04:55]** Nick Bradley argues GPT-Red is the natural evolution of
  frontier models — a specialist rather than a general practitioner — and asks
  whether a tool this powerful for defenders will immediately become a target
  for attackers. Kimmie Farrington agrees, comparing it to Cobalt Strike, and
  notes attackers have more time to focus on using such tools than defenders do.
- **[06:09–07:08]** Kosinski notes OpenAI contrasts GPT-Red with classifier-based
  safety, quoting the release: "A model that does less is naturally harder to
  attack, but that is not useful robustness. Robustness gains come from better
  resistance to malicious instructions rather than refusing legitimate requests
  by default." Michelle Alvarez responds that security, ethics, guardrails, and
  usability will always require a balance.
- **[08:30–09:16]** Farrington says all model owners should be testing, poking,
  and feeding results back into their models, and observes that prompt injection
  is wide open "because words are code and code is words now." Bradley frames
  the work as clearing the fog of war, and the panel stresses that GPT-Red is a
  specialized application, not "set it and forget it."
- **[11:00–11:35]** Kosinski introduces ScamBuster, an open-source tool from
  software engineer Laurent Giovanni slated for unveiling at Black Hat in
  August, which uses an AI model to reply to scam emails and subtly extract the
  scammer's tactics and infrastructure for security teams, threat intelligence
  feeds, and law enforcement.
- **[16:48–17:38]** Alvarez warns the tool is a double-edged sword: scammers
  could deploy their own AI agents to detect and filter out AI agents posing as
  victims, potentially producing endless AI-versus-AI conversations. Bradley
  adds that ScamBuster's approach resembles threat-intelligence work — building
  bad-actor profiles, tracking TTPs and IOCs, and correlating campaigns run by
  the same group.
- **[20:43–21:36]** Kosinski summarizes Bruce Schneier's Guardian essay on AI
  decoupling skills from abilities in cybersecurity, reading Schneier's point
  that people with ability but no skill are often outsiders "not bound by any
  rules or norms," and that the lengthy process of acquiring skills also
  instills a moral and ethical code.
- **[28:37–29:19]** Farrington's takeaway is that practitioners must keep up
  their personal skills, because if you don't know what the AI is doing for you,
  you become dangerous. Kosinski cites Ian Molloy's rule of thumb from a prior
  episode: you should still be able to do your job if the AI were suddenly
  taken away.

## Concepts

- Automated red teaming and prompt injection
- Specialized versus general-purpose frontier models
- Robustness versus refusal-based guardrails
- Scam baiting and social-engineering defense
- Threat intelligence: TTPs, IOCs, and campaign correlation
- Deskilling and the skill/ability gap
- AI as force multiplier versus replacement
- Human oversight of agentic tools

## Relevance to the book

This episode supports Chapter 04's treatment of agents and harnesses by
illustrating a specialized agent given a configured mission rather than free
rein, and Chapter 05's evaluation material by showing adversarial testing as a
feedback loop that improves model robustness. It also supplies concrete
examples of prompt injection as an attack class, of AI-versus-AI dynamics, and
of the deskilling risk that accompanies delegating work to agents — reinforcing
the book's argument that practitioners must retain the ability to verify and
correct what their tools produce.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_g4CNcUAqM4Q.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
