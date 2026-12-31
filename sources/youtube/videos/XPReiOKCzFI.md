---
video_id: "XPReiOKCzFI"
title: "OpenAI talks GPT-6 Astra and Millenium Prize, researchers create WeWorm exploit & IBM’s US Open app"
channel: "IBM Technology"
speaker: "Tim Hwang, David Zax, Olivia Buzek, Aaron Baughman, Bri Kopecki"
published: 2026-09-11
url: "https://www.youtube.com/watch?v=XPReiOKCzFI"
duration: "PT33M7S"
topics:
  - frontier models
  - agent swarms
  - AI for mathematics
  - sports analytics
  - AI security
  - token economics
---

# OpenAI talks GPT-6 Astra and Millenium Prize, researchers create WeWorm exploit & IBM’s US Open app

## One-sentence summary

On episode 124 of Mixture of Experts, Tim Hwang, David Zax, and panelists
Olivia Buzek, Aaron Baughman, and Bri Kopecki weigh OpenAI's GPT-6 Astra and
its reported Navier-Stokes proof against questions of token cost and human
direction, walk through IBM's AI features for the 2026 US Open, and discuss
the AI-assisted WeWorm zero-click WeChat exploit as a sign that AI makes
offensive security more accessible rather than fundamentally new.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:54–02:49]** Olivia Buzek argues that the interesting question about a
  model like Astra is how many tokens it consumes to do things like control a
  computer, and suggests a harness could convince a lower-tier model to order
  DoorDash — so she wonders whether bigger models are being thrown at problems
  without thinking through the implications.
- **[03:43–05:43]** Aaron Baughman notes there is no converged community
  definition of AGI, and says that if the reported figure is right, training
  the model took 100,000 Blackwell NVLink 72 systems. He cites a CAD benchmark
  where Astra reached 95.9% accuracy against a next-best GPT-5.6 SOTA in the
  low 80s, and highlights generating executable CAD code from multiple 2D views
  as a shift from asking AI for answers to asking AI to do work.
- **[05:43–06:43]** Bri Kopecki offers a customer-centric view: she has not yet
  seen an enterprise use case that required a model of this magnitude, and
  argues teams must ask what problem they are solving and how many tokens they
  are burning rather than assuming the largest model is the efficient choice.
- **[07:07–07:57]** Baughman describes the Navier-Stokes effort as roughly
  10,000 AI agents exploring the problem together with a coordinator, working
  like sub-agents that can take an MCP server, get a tool, and run
  chain-of-thought explorations — a swarm of agents unleashed on a problem.
- **[13:18–14:01]** Kopecki says the initial solution reportedly took 88 hours,
  and that the proof was translated into Lean, which she describes as a
  mathematical tool, taking 17 hours to verify the results of the 10,000
  agents — while noting additional verification is likely.
- **[15:43–17:27]** Baughman demos IBM's US Open work: pre-match win
  likelihood built from two classical machine learning models (boosted trees
  and logistic regression) plus player rankings, media volume, sentiment,
  head-to-head stats, and surface-specific ratios — with the demo showing
  Badosa at 77% and winning. He also describes first-of-a-kind limb tracking
  for serve biomechanics, and later in the segment reports tracking 21 body
  points at 50 frames per second, processing 1.2 billion data points across
  all 254 singles matches.
- **[23:48–24:43]** David Zax describes WeWorm: a US-based security startup,
  Calypso, used AI to find a bug in WeChat (used by over a billion people in
  China) and built a self-spreading, zero-click worm that can call a victim's
  contacts and infect them without any action from the recipient. The exploit
  was found in July, reported to Tencent, and patched before the story broke.
- **[26:07–27:09]** Kopecki argues the key takeaway is that AI did not make
  hacking more powerful but made it more accessible, and expects such stories
  to keep appearing. Zax adds that Calypso described the bug as a memory
  corruption issue in WeChat's VoIP stack and an instance of the many
  unconventional attack surfaces present across messaging apps.

## Concepts

- Agent harnesses and token economics
- Competing definitions of AGI and benchmark performance
- Multi-agent swarms, sub-agents, and MCP tool access
- Formal verification with Lean and community scrutiny of proofs
- Biomechanical pose tracking and serve-quality metrics
- Real-time streaming prediction and key-moment detection
- Zero-click worms and unconventional attack surfaces
- Compute cost as a constraint on offensive and defensive security

## Relevance to the book

This episode is a useful case study set for Chapter 04 and Chapter 05: the
Navier-Stokes effort is framed as a human-directed harness around thousands of
sub-agents with tool access, and the panel repeatedly returns to token cost,
efficiency, and whether a larger model is the right answer to a given problem.
The US Open segment shows a production stack that mixes classical models,
streaming pipelines, retrieval-backed chat, and computer-vision tracking rather
than a single frontier model. The WeWorm discussion supports the security and
evaluation themes: models act in response to prompts, and the practical impact
of AI-assisted discovery is bounded by real-world compute budgets.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_XPReiOKCzFI.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
