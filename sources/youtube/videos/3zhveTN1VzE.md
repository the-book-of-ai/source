---
video_id: "3zhveTN1VzE"
title: "What should security leaders do with AI? They don’t know."
channel: "IBM Technology"
speaker: "Matt Kosinski, Claire Nuñez, Curtis Pitts, Dave Bales"
published: 2026-08-19
url: "https://www.youtube.com/watch?v=3zhveTN1VzE"
duration: "PT29M15S"
topics:
  - AI security
  - agent security
  - prompt injection
  - zero trust
  - vulnerability patching
  - security leadership
---

# What should security leaders do with AI? They don’t know.

## One-sentence summary

A Security Intelligence panel hosted by Matt Kosinski argues that security
leaders are paralyzed less by a lack of AI budget than by unclear goals and
inflated expectations, and recommends starting with well-understood repetitive
work and red-team use cases, treating agent prompt injection as an identity and
permissions problem, and keeping humans in the loop while AI matures.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:53–01:44]** Kosinski cites an Axios report that security leaders have
  the budget and buy-in for AI but feel overwhelmed by the options and the pace
  of change. He adds that the most recent Cost of a Data Breach report found
  64% of organizations report limited or no use of AI in security functions,
  while AI-generated attacks jumped 56% year over year.
- **[06:42–07:30]** Dave Bales argues teams should start by putting AI in the
  hands of the red team, so defenders can learn what threat actors are doing
  and build defenses against it, rather than trying to "bite off more than they
  can chew" at the outset.
- **[07:55–08:51]** Claire Nuñez says AI is most useful for repetitive,
  well-understood work such as triaging incoming alerts, which reduces analyst
  fatigue and provides a baseline entry point into an AI security journey.
  Curtis Pitts describes automating vendor risk assessments and contract
  analysis where the parameters and values are already known.
- **[10:56–11:44]** Kosinski describes "ghostjacking," presented by Tenet
  Security at DEFCON, as a sophisticated form of prompt injection that hides
  malicious commands in highly trusted systems such as alerts, logs, and error
  reports. In one example, a Cloudflare firewall correctly blocked a malicious
  connection request, but the agent reading the log of that block consumed the
  embedded prompt and was taken over. He says Tenet reported Claude Code fell
  for the trick nine out of ten times.
- **[14:16–15:14]** Pitts and Nuñez connect the attack to zero trust: teams
  assume systems that have always been secure remain secure, and LLMs by nature
  do not separate the code running them from untrusted user input. Kosinski
  notes Tenet's argument that this is fundamentally an identity and access
  management problem, addressed by giving agents proper permissions and
  harnesses.
- **[18:31–19:49]** Pitts recommends limiting what agents can do and defining
  clear "no-go land," arguing that teams often grant more permissions and
  capabilities than they have thought through. He suggests requiring human
  validation for high-risk actions and warns against removing people from the
  loop entirely.
- **[21:01–21:52]** Kosinski cites 1Password research in which researchers
  generated 540 patches for six vulnerabilities using GPT 5.5 with trusted
  cyber access and Opus 4.8 with cyber verification; only 46% solved the
  underlying vulnerability, and successful patches often created new problems.
- **[26:29–27:26]** Pitts argues expectations of AI are too high this early,
  and that AI cannot necessarily solve the problem it created — teams must use
  it to help solve the problem rather than treat it as the solution to its own
  issue. Kosinski ties the panel's decision paralysis back to inflated media and
  marketing narratives about what AI can do.

## Concepts

- AI adoption decision paralysis in security organizations
- Red teaming with AI to learn attacker tradecraft
- Repetitive-task automation: alert triage, vendor risk assessment, contract analysis
- Ghostjacking: indirect prompt injection via logs, alerts, and error reports
- Zero trust applied to non-human identities and agents
- Agent permissions, least privilege, and human-in-the-loop validation
- AI-assisted vulnerability patching and patch quality
- Expectation management and "failing fast" in AI procurement

## Relevance to the book

This episode supports Chapter 04's treatment of agents and harnesses: the
ghostjacking discussion shows that an agent reading trusted telemetry can be
compromised by content it did not author, which is why permissions, harness
boundaries, and human checkpoints matter more than model choice. The panel's
advice to start from the outcome rather than the tool — echoed in the
discussion of Dimple Ahluwalia's guidance — and the 1Password patching results
are useful evidence for Chapter 05's emphasis on evaluating AI against a
defined task rather than against vendor narratives. It is also a practical
caution for the ai-tools appendix: procurement terms and scope should be sized
so that a failed pilot is cheap.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_3zhveTN1VzE.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
