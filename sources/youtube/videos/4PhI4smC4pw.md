---
video_id: "4PhI4smC4pw"
title: "Can AI fix the security problems it creates? IBM's Jeff Crume checks his crystal ball"
channel: "IBM Technology"
speaker: "Jeff Crume (host: Patrick Lucas Austin)"
published: 2026-12-30
url: "https://www.youtube.com/watch?v=4PhI4smC4pw"
duration: "PT32M58S"
topics:
  - AI security
  - rogue AI agents
  - non-human identities
  - vulnerability management
  - threat predictions
  - phishing and passkeys
---

# Can AI fix the security problems it creates? IBM's Jeff Crume checks his crystal ball

## One-sentence summary

In a year-end Security Intelligence episode, IBM Distinguished Engineer Jeff
Crume argues that defenders must adopt AI agents at machine speed, give each
agent its own scoped identity, and use independent AI to police other AI, while
predicting that the current "patch apocalypse" will eventually level off even as
breach costs keep climbing.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:28–02:25]** Crume says 2026 was the first year with empirical data
  showing AI's impact on cybersecurity, and that this was foreseeable. He also
  treats rising breach costs as unsurprising: as more valuable data moves
  online and becomes more vulnerable, the cost of a breach rises with it.
- **[02:25–03:53]** He highlights that mean time to identify a breach has
  stayed around 200 days and mean time to contain around 60 days for more than
  a decade, and argues that because these are averages, some organizations take
  far longer — meaning "we haven't been breached" is not a safe assumption.
- **[05:20–06:08]** Crume claims attackers using AI and agents can operate at
  volume and velocity not seen before, and predicts attacks will only get
  faster and potentially more damaging, forcing defenders to find and patch
  vulnerabilities earlier in the process.
- **[12:15–13:36]** He argues the industry spent 50-plus years making AI smart
  and comparatively almost no time making it good, producing a "biting class"
  of agents that were never taught how to behave. He says the fix is more
  training, guardrails, and alignment work, and that responsibility lies with
  the creators.
- **[17:57–19:19]** Crume recommends giving each agent its own non-human
  identity and scoping its capabilities rather than running agents under a
  user's own account, and cites frontier models finding vulnerabilities at a
  much greater rate — including a zero day in OpenBSD that he says had been
  present for 27 years.
- **[19:44–21:12]** He argues human-in-the-loop oversight does not scale
  against machine-speed agents, and proposes an independent AI trained on
  different models, with no communication with the agent it monitors, to detect
  when an agent escapes its sandbox and to escalate to humans.
- **[27:55–29:32]** Crume predicts the patch avalanche cannot continue forever
  because there are a finite number of bugs, framing current patching volume as
  paying down decades of technical debt. He hopes the curve turns from a hockey
  stick into an S curve and that exploited zero days decline as issues are found
  and patched earlier.
- **[30:02–31:13]** He projects that breach costs will keep climbing even as
  defenses improve, because attackers improve and data value rises. He also
  argues phishing remains a top breach factor and that passkeys are a proven,
  essentially phishing-proof technology, while warning that Q-Day will later
  break existing cryptography.

## Concepts

- Mean time to identify and mean time to contain (dwell time)
- Machine-speed attacks versus human-speed defense
- Hacking-as-a-service and ransomware-as-a-service business models
- Non-human identities and per-agent capability scoping
- Rogue agents, alignment, and governance
- AI monitoring AI via an independent overseer model
- Patch apocalypse, technical debt, and the S-curve prediction
- Passkeys as phishing resistance and Q-Day cryptography risk

## Relevance to the book

This source supports Chapter 04 and Chapter 05 by grounding agent design in
identity and oversight: Crume's argument for per-agent identities, scoped
capabilities, sandboxing, and an independent monitoring layer maps directly onto
harness design, guardrails, and evaluation of agent behavior. His framing of
"smart versus good" and the need for governance processes to detect and correct
misalignment is useful language for the book's treatment of agent reliability
and control.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_4PhI4smC4pw.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
