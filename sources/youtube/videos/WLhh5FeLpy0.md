---
video_id: "WLhh5FeLpy0"
title: "Self-replicating AI, your doctor’s chatbot & agents at dinner"
channel: "IBM Technology"
speaker: "David Zax, Aili McConnon, Sandhya Iyer, Jacob Repp"
published: 2026-10-23
url: "https://www.youtube.com/watch?v=WLhh5FeLpy0"
duration: "PT36M10S"
topics:
  - self-replicating models
  - IoT security
  - agent-to-agent communication
  - clinical AI adoption
  - local inference
  - human-in-the-loop
---

# Self-replicating AI, your doctor’s chatbot & agents at dinner

## One-sentence summary

A Mixture of Experts panel weighs Anthropic research on small models that can
nearly replicate themselves across cheap devices, a JAMA study showing half of
US doctors using the OpenEvidence clinical chatbot, and a Manhattan dinner
where 22 founders' AI agents networked with each other — arguing that the
nearer risks are unsecured devices, unvetted inputs, and unclear agent-to-agent
permissions rather than runaway replication.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:25–02:16]** Aili McConnon describes Anthropic research finding that
  small models — the kind that could run on IoT devices or smart ovens — are
  within months of being able to replicate themselves, and that the key point
  was doing so without a connection to a data center.
- **[02:39–03:40]** McConnon says the demonstration spread work across 15 cheap
  Android TV boxes, and that while computer worms are not new, what is new is
  models adapting to unfamiliar hardware on their own; she cites the
  researchers' description of a "slow distributed and adaptable digital slime
  mold."
- **[05:08–06:01]** Sandhya Iyer argues the priority is security and guardrails
  for these devices, suggesting user authentication and permissions as
  starting points, while Jacob Repp notes that mass-produced IoT devices are a
  notoriously unsecured industry compared with well-monitored data centers.
- **[08:48–09:46]** Iyer offers a positive framing: distributed inference
  across many home devices could be a more sovereign and more sustainable
  alternative to data centers, effectively giving a household its own compute
  pool.
- **[10:12–11:19]** Repp says he is excited to tap more compute at home but
  believes a serious threat is far off because of physics — power and
  bandwidth — and that the more immediate worry is privacy and maintaining
  control over what gets into local agents.
- **[11:54–12:20]** Repp's concrete example: a local agent reading your email
  receives an attacker's message, the attacker takes control of the agent, and
  the agent acts inside your home — a more immediate threat than replication.
- **[14:25–15:46]** David Zax introduces a JAMA study coauthored with employees
  of OpenEvidence, a chatbot free to verified clinicians and paid for by drug
  ads, reportedly valued at about $12 billion and used by roughly half of US
  doctors; McConnon reports 51.9% of queries concerned treatment decision
  making versus 13.9% on diagnosis.
- **[17:42–18:34]** Zax notes the specialty split: only about 35% of cancer
  doctors' queries fell outside their specialty, versus 88% for ER doctors,
  which the panel reads as generalists and triage roles adopting the tool most
  for routing questions.
- **[28:40–29:53]** Zax reports the dinner agents had tightly scoped
  permissions and no tool-calling capabilities, and describes his own
  imagined use case: letting agents handle the utilitarian CV-matching while
  humans handle the social vibe check.
- **[30:17–31:39]** McConnon says agent-to-agent interaction is a new
  rule-setting area, notes Anthropic's approach of giving agents principles
  rather than enumerating every rule, and frames the tension between keeping a
  human in the loop and preserving the speed that justifies the agent.
- **[33:44–34:37]** Repp says he has been doing agent coordination at IBM
  since February, that early agent-to-agent capability was lackluster, and
  that models now trained on sub-agent swarming coordinate well in his
  coordination layer, including performing leader election.

## Concepts

- Self-replicating small models and digital "slime mold" spread
- IoT and smart-device security posture
- Distributed / sovereign local inference
- Prompt injection via email into a local agent
- Clinical decision support and retrieval-augmented medical literature
- Generalist versus specialist AI adoption patterns
- Agent-to-agent communication and scoped permissions
- Human-in-the-loop versus agent autonomy trade-off
- Sub-agents, agent swarming, and leader election

## Relevance to the book

This episode supplies concrete, current examples for Chapter 04 (Agents &
Harnesses) and Chapter 05 (Building a Stack / Context Engineering /
Evaluation). Repp's account of sub-agent swarming and leader election is a
practical illustration of harness-level coordination, while his email-injection
scenario is a clean case study in controlling agent inputs. The OpenEvidence
discussion is a useful example of retrieval-grounded, citation-bearing
assistants and of the accuracy-versus-latency trade the panel explicitly
debates. The self-replication segment supports Chapter 03's local-first
argument: the panel treats cheap, distributed home compute as both an
opportunity for sovereign inference and a security liability.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_WLhh5FeLpy0.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
