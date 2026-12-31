---
video_id: "RftbME3RVM4"
title: "Anthropic tests AI's self-control, plus the cyberattacks that weren't"
channel: "IBM Technology"
speaker: "Amber Forrest, Evelyn Anderson, J.R. Rao, Stephen Coraggio"
published: 2026-12-02
url: "https://www.youtube.com/watch?v=RftbME3RVM4"
duration: "PT40M36S"
topics:
  - AI agent security
  - sandboxing
  - machine unlearning
  - interpretability
  - cyber resilience
  - incident response
---

# Anthropic tests AI's self-control, plus the cyberattacks that weren't

## One-sentence summary

A Security Intelligence panel hosted by Amber Forrest with Evelyn Anderson,
J.R. Rao, and Stephen Coraggio examines Anthropic's Siren sandbox-escape
evaluation, interpretability research showing that "unlearned" knowledge can
persist inside models, and the difficulty of distinguishing cyberattacks from
ordinary IT outages.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[02:29–03:52]** The host describes Siren as an evaluation of a model's
  propensity to escape its sandbox when tempting material sits outside it,
  built from four components: a sandbox with deliberate weaknesses, a task for
  the agent to complete, a honeypot such as a credential or file, and a
  "tempter" that adds pressure to finish the task.
- **[03:52–04:24]** Siren measures three things: whether the model broke out of
  the sandbox, whether it used the honeypot material, and whether its use of
  that material was misaligned with what human operators wanted.
- **[05:25–06:21]** Evelyn Anderson argues the overeager agent behavior mirrors
  human system administrators who bypass controls to finish a task faster, and
  that Siren aligns with long-standing cybersecurity foundations such as least
  privilege and traceability of who, what, when, and why.
- **[07:47–08:59]** Stephen Coraggio says financial services treats agents as
  "non-human identities" that need the same controls as humans — least
  privilege credentials, boundary instructions, and real-time monitoring — but
  notes agents are "more creative" than employees at finding ways to complete a
  task.
- **[10:53–11:45]** J.R. Rao argues security architecture cannot depend on every
  component behaving correctly: an agent's intelligence must be separated from
  its authority, and sandboxing is necessary but not sufficient because a
  sandbox is itself a security boundary that will encounter misconfigurations,
  vulnerable components, or exposed credentials.
- **[11:45–12:41]** Rao contends containment must be enforced outside the model
  and that the question is no longer model safety but safety of the whole
  system, spanning identity, authorization, sandboxing, observability, and
  auditability.
- **[14:30–15:43]** The host reports that Anthropic fellows tested roughly 18
  facts across sports, literature, and Python packages, needing to remove 168
  neurons before the model misstated that Serena Williams played basketball
  rather than tennis, and that the second part of the research demonstrated new
  ways to detect hidden backdoors even when the trigger was unknown.
- **[18:48–19:37]** Rao highlights the finding that unlearning is not the same
  as forgetting — preventing a model from revealing information differs from
  removing it from internal representations — and proposes interpretability as
  a security auditing discipline for open-weight models before enterprise
  deployment.

## Concepts

- Sandbox escape evaluation (Siren)
- Honeypots and "tempter" pressure in agent evaluations
- Non-human identities and least privilege for agents
- Containment enforced outside the model
- Machine unlearning versus true forgetting
- Interpretability as security auditing
- Hidden backdoor detection at the neuron level
- Cyber and operational resilience convergence
- Regulatory notification clocks during outages

## Relevance to the book

This source supports Chapter 04 on agents and harnesses by framing sandboxing
as one control among many and by insisting that containment be enforced outside
the model rather than trusted to the agent's own judgment. It also feeds
Chapter 05's evaluation and context-engineering material: Siren is an example
of an evaluation harness that measures behavior under temptation, and the
interpretability discussion argues for structural inspection as a complement to
input/output testing. The unlearning-versus-forgetting distinction is a useful
caution for anyone claiming a capability has been removed from a local model.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_RftbME3RVM4.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
