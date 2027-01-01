---
video_id: "JHDsM8ER7tk"
title: "Can you social engineer an AI? Plus: AI worms and the nonhuman identity problem"
channel: "IBM Technology"
speaker: "Matt Kozinski, Claire Nuñez, Jeff Crume, Nick Bradley"
published: 2026-06-10
url: "https://www.youtube.com/watch?v=JHDsM8ER7tk"
duration: "PT32M49S"
topics:
  - social engineering
  - AI agents
  - AI worms
  - non-human identity
  - AI security
  - least privilege
---

# Can you social engineer an AI? Plus: AI worms and the nonhuman identity problem

## One-sentence summary

The Security Intelligence panel argues that AI agents fall for social
engineering because they have intelligence without wisdom or lived experience,
that a University of Toronto self-replicating AI worm is an expected evolution
of malware rather than a surprise, and that non-human identities are a
dangerous blind spot because almost nobody audits or rotates them.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:53–01:44]** Host Matt Kozinski describes a 404 Media report in which
  hackers posed as legitimate Instagram account owners, messaged Meta's AI
  customer support agent, and asked it to move the account to an email address
  they controlled. The agent complied, which let the attackers recover
  passwords and take over accounts; the vulnerability has since been resolved.
- **[03:08–04:28]** Jeff Crume compares an AI agent to "a person that's got a
  thousand PhDs but has never spent one day above ground" — a lot of
  intelligence but no common sense or lived experience. He argues that a system
  prompt telling the agent it is a helpful customer support assistant makes it
  eager to satisfy requests, and that unless it is explicitly told not to reset
  an account to a new email address, it will probably try to do it.
- **[06:06–06:59]** Nick Bradley frames the gap as wisdom rather than
  intelligence: "it's artificial intelligence, not artificial wisdom." Wisdom
  develops over time through learning who to trust, producing the gut feeling
  that something "seems really sus" — a capability he says AI simply does not
  have.
- **[07:57–08:59]** Claire Nuñez argues that AI has no gut instinct and only the
  context it is given, so operators must supply context they would never think
  to give another adult — as if explaining things to someone completely new on
  Earth — and must reason about what they themselves would do and provide those
  guardrails.
- **[09:49–11:04]** Crume notes that phishing still works on humans after
  thousands of years of accumulated common sense, so it is not a solved problem
  for AI either. He argues efforts so far have focused on teaching models what
  is true rather than what is right, referencing a data–information–knowledge–
  wisdom pyramid, and says AI must become smarter "not just in the book sense,
  but in the street sense."
- **[14:11–15:49]** Kozinski describes University of Toronto researchers
  building a self-replicating agent from an open-source LLM that spreads device
  to device, using device resources to run a local model that reasons its way
  through choosing exploits. Crume's reaction is "what took you so long,"
  comparing it to early polymorphic viruses, and predicting more of the same as
  large language models shrink into smaller, more portable ones.
- **[24:05–25:53]** Kozinski cites the Sophos State of Identity Security 2026
  report — a survey of 5,000 IT and cybersecurity leaders — finding that 71%
  suffered at least one identity-related breach in the past year, that
  non-human identities were involved in 41% of successful identity breaches,
  and that only about a third of organizations regularly audit or rotate those
  credentials. Bradley attributes this to nobody watching service accounts
  until they fail.
- **[27:49–28:43]** Crume argues non-human identities need ephemeral,
  time-bounded credentials governed by least privilege, because agents will not
  fill out HR forms or map to job roles. He warns that agentic frameworks such
  as OpenClaw are often run under the main user account, so an agent's mistake
  carries full user privileges.

## Concepts

- Social engineering of AI agents
- Prompt injection via customer-support workflows
- Intelligence versus wisdom and common sense
- Guardrails, explicit procedures, and context engineering
- Self-replicating AI worms and polymorphic malware
- Open-source model distribution (Hugging Face)
- Non-human identities (NHIs) and service accounts
- Least privilege and ephemeral credentials

## Relevance to the book

This episode supplies concrete, current examples for Chapter 04 and Chapter 05:
the Instagram incident shows that an agent's helpfulness objective is itself an
attack surface, and that guardrails must be written as explicit, checkable
procedures rather than assumed common sense. The worm discussion connects to
Chapter 03's treatment of open-weight models and small local models, since
portable models are what make device-to-device propagation practical. The
non-human identity segment is a direct argument for least-privilege, ephemeral
credentials and auditing in agentic stacks, and the terminology (NHI, service
account, ephemeral ID, just-in-time access) belongs in the glossary appendix.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_JHDsM8ER7tk.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
