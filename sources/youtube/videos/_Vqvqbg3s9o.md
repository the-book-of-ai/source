---
video_id: "_Vqvqbg3s9o"
title: "The problem with pausing AI development. Plus, who owns your AI's memory?"
channel: "IBM Technology"
speaker: "David Zax, Derek Robertson, Gabe Goodhart, Kaoutar El Maghraoui"
published: 2026-12-11
url: "https://www.youtube.com/watch?v=_Vqvqbg3s9o"
duration: "PT36M47S"
topics:
  - AI slowdown
  - AI governance
  - agent interoperability
  - portable AI memory
  - Model Context Protocol
  - hardware-software co-design
---

# The problem with pausing AI development. Plus, who owns your AI's memory?

## One-sentence summary

A Mixture of Experts panel hosted by David Zax weighs calls to slow AI
development against hardware timelines and societal readiness, then examines
the push for portable, user-owned AI memory and the standards work around it,
and closes with a debate about AI-made video games.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:26–03:06]** Derek Robertson reports that DeepMind announced AI-discovered
  potential vulnerabilities in cryptographic methods protecting secrets across
  the web, and that MIT Technology Review spoke with OpenAI's chief scientist
  about advances in mathematical problem solving. He frames this as a climate of
  caution among leading labs, while noting there is no imminent threat to
  current cryptographic standards with today's hardware.
- **[04:31–07:18]** Kaoutar El Maghraoui argues that hardware and AI models move
  at very different speeds: a lab can delay a training run tomorrow, but chips
  and data centers are planned years ahead. She says the biggest loss from a
  pause is experience at very large scale, where chip failures and network
  bottlenecks teach lessons unavailable on small systems, and that the gains
  would be time to test and to bridge the gap between fast-moving models and
  slow chip design — including AI-for-chip-design work at IBM Research. She
  cautions that because the field keeps making AI more efficient, limiting only
  big training runs would push progress into reinforcement learning and
  inference-time compute.
- **[08:34–11:22]** Robertson separates the technical question of when we are
  comfortable with system capabilities from the social, infrastructural, and
  regulatory question of when society is ready to integrate them. He is
  skeptical of emphatic, apocalyptic warnings from AI developers, suggesting
  they sound like they come from people whose entire world is encapsulated in
  software. His proposed bellwether is definitively understanding where complex
  AI systems can break containment and act in the real world without our
  control, analogous to building a cryptographic inventory of vulnerabilities.
- **[11:22–15:01]** Gabe Goodhart says societal diffusion is what needs to catch
  up, and distinguishes slowing the creation of bigger models from slowing the
  patterns those models are used for; he uses the analogy of a chef's knife,
  which is theoretically dangerous but governed by ordinary laws. El Maghraoui
  adds that people use a whole system, not a model in isolation, and that the
  same model can solve a harder problem when given more tools, power, and
  attempts. She wants labs to disclose what their systems can do, with which
  tools and how much computing power, independently checked, and safety limits
  built outside the model into software and hardware.
- **[15:26–21:56]** Goodhart describes an agent as a design pattern — a loop
  with tools exposed to a model, collecting text in turns — and credits MCP
  with creating a centralized plug point that separated tool creators from tool
  users. He notes MCP already enables shared context through tool calls, but
  argues the consortium letter calls for norms about specific types of data and
  the rights around them, and that it excludes "memories" from the
  interoperability contract. He says he leads an industry group called the Open
  Memory Protocol, still pre-launch, defining how memories are read, created,
  permissioned, and made portable across systems, agents, projects, and teams.
- **[23:47–25:32]** El Maghraoui frames deciding what to keep as a memory
  management problem at two levels, text and hardware. She explains that a
  model builds a working copy of what it reads in the key-value cache, which
  for a large model can be around 40 gigabytes even though a few hundred pages
  of text is about half a megabyte, and that this cache usually does not travel
  when you switch models, so the new agent starts cold. She cites IBM's Laszlo
  Bélády, who in 1966 found the ideal rule is to remove what you will not need
  for the longest time, and suggests an agent can approximate this using your
  calendar and goals.
- **[30:52–31:45]** El Maghraoui argues standards should separate mechanism from
  policy: the standard provides how to save, move, or delete a memory, while
  each person sets the policy for what to keep and forget. She warns that most
  people never change default settings, so defaults matter, and suggests a
  standard that starts simple — remember what I told you, show me what you
  guess, and let me delete it.
- **[35:23–35:48]** El Maghraoui recalls writing Pac-Man in assembly language
  and says making the game mattered more than the game itself. Her hot take is
  that AI gives you the game and skips the part that changes you, and she
  predicts that if a million people type one sentence, the AI makes most of the
  decisions for all of them, producing a million games that feel the same. Her
  advice is to let the AI make the first version, then break it, change the
  rules, and open the code.

## Concepts

- Agent as a loop of turns and tool invocations
- Model Context Protocol (MCP) as an interoperability plug point
- Portable, user-owned AI memory and the Open Memory Protocol
- Key-value cache, cold starts, and memory hierarchy
- Hardware–software co-design and AI for chip design
- Pacing the frontier and AI slowdown proposals
- Mechanism versus policy in technical standards
- AI-assisted game creation

## Relevance to the book

This episode supports Chapter 04's treatment of agents as harnesses and loops
around a model rather than the model itself, and Chapter 05's discussion of
context engineering: the panel's debate over what an agent should remember,
what it should discard, and who owns that context maps directly onto context
management and evaluation concerns. El Maghraoui's explanation of the key-value
cache and cold starts connects to Chapter 03's material on running models and
the hardware constraints that shape inference. The mechanism-versus-policy
framing is a useful design principle for anyone specifying memory or context
interfaces in a local-first stack.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript__Vqvqbg3s9o.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
