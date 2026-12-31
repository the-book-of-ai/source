---
video_id: "GvPJY72WhoY"
title: "Are AI labs ignoring cybersecurity experts?"
channel: "IBM Technology"
speaker: "Matt Kosinski, Patrick Austin, Jeff Crume, Nikki Robinson, Omari Jones"
published: 2026-09-23
url: "https://www.youtube.com/watch?v=GvPJY72WhoY"
duration: "PT37M20S"
topics:
  - AI safety and alignment
  - cybersecurity controls
  - open-weight models
  - vulnerability research
  - responsible disclosure
  - AI regulation
---

# Are AI labs ignoring cybersecurity experts?

## One-sentence summary

A Security Intelligence podcast panel argues that frontier labs frame AI
risk mainly as an alignment problem while sidelining decades-old security
practice, that open-weight models are democratizing vulnerability research
whether or not labs lock theirs down, and that CISA's new breach-disclosure
advisory is welcome but likely toothless without enforcement.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:22–02:43]** The hosts frame the episode around reporting that
  OpenAI, Anthropic, and other leading labs are calling for rigorous safety
  measures while cybersecurity experts feel excluded. They cite SANS
  Institute CEO James Lyne and former UK NCSC head Ciaran Martin, who
  reportedly found AI doomsday scenarios outlandish and argued the labs
  focus on alignment at the expense of genuine cybersecurity solutions.
  Martin's quote, as read on air, says the labs' warnings assume no
  monitoring, no antivirus, no DDoS protection, no network segmentation,
  and no incident management.
- **[03:17–04:42]** Jeff Crume says he is still waiting for a plausible
  doomsday scenario and argues such scenarios assume no guardrails and no
  security mechanisms, plus an unevidenced assumption that AI systems are
  coordinated under common command and control. He allows it is not
  impossible — "simple matter of programming" — but says people jump from
  point A to point Z without showing the path.
- **[05:06–06:22]** Nikki Robinson describes a recurring pattern of
  technology first, security second, and argues AI carries more risk than
  earlier shifts such as data centers to cloud. She contends AI is
  fundamentally data, so improper permissions and data disclosure are the
  same problems under new names; changing the language makes it sound
  brand new when much of it is the same cybersecurity work.
- **[07:46–10:26]** Omari Jones calls third-party review of agent
  capabilities positive but says it should not replace bringing security
  experts in pre-deployment, since audits typically happen post-deployment.
  Crume adds that containment is often misunderstood: a sandbox is not
  enough, and a real air gap means removing Wi-Fi radios, Bluetooth, and
  other networking — "a vault within a vault within a vault."
- **[11:24–13:36]** Robinson argues alignment and security controls are two
  different things and it must be "both and not either or," comparing
  alignment to telling human users what not to do while controls catch the
  rest; she stresses defining terms so the two camps stop talking past each
  other. Jones adds that "alignment by whose definition" may mean aligning
  models to generate revenue efficiently without contemplating downstream
  impact — alignment in the wrong direction.
- **[14:06–17:32]** The panel discusses reporting that cybersecurity startup
  Depth First used a modified version of the Z.ai GLM model to find TikTok
  flaws that let attackers take over users' cameras. Crume argues you cannot
  control access to capable models — secrets shared with 50 companies are
  not secrets — that barriers to entry keep falling and models will keep
  coming from China and elsewhere, and cites WormGPT as an early example of
  an unguarded model available for roughly twenty dollars a month. Locking
  models down mainly makes it harder for the good guys.
- **[18:21–20:47]** Jones calls AI vulnerability discovery a double-edged
  sword: findings sometimes lack proof of concept, and the volume of
  AI-generated findings can saturate defenders into a patching backlog and
  sleepless nights. He argues restricting access mostly affects defenders,
  while attackers face no such restriction — as with the Z.ai research team
  that was not heavily restricted. Crume adds that the sooner a
  vulnerability is found, the sooner it is fixed, and not finding it does
  not mean nobody else has.
- **[25:52–30:46]** The hosts describe a CISA, FBI, and international
  partner advisory titled "Communicating Under Pressure," which urges
  organizations to prioritize useful information for partners and the
  public over reputation management. Robinson defends responsible
  disclosure, citing a NetScaler exploit where roughly 80,000 internet-facing
  systems were reportedly compromised within about two days, and notes
  threat-intel channels that never reach the media. Crume calls the idea
  high-minded but expects companies to do what serves their interests,
  noting OpenAI's own recent disclosure framework, and says the call for
  transparency is naive without teeth.

## Concepts

- Alignment versus security controls as distinct problems
- Pre-deployment security review versus post-deployment audit
- Air gapping and containment for frontier model development
- Open-weight models and unrestricted vulnerability research
- Responsible disclosure and coordinated vulnerability disclosure
- Crisis communications and breach transparency advisories
- Regulation, jurisdiction, and the pace of AI change
- Threat intelligence sharing channels

## Relevance to the book

This episode is a useful counterweight to alignment-centric safety framing
for Chapter 04 and Chapter 05: it insists that agentic systems inherit
ordinary security requirements — least privilege, segmentation, monitoring,
incident management — and that evaluation and audit should happen before
deployment, not only after. The discussion of open-weight models and
Depth First's use of a modified GLM model connects to Chapter 02 and
Chapter 03 on model access and local execution, and the panel's closing
exchange on regulation — jurisdictional law versus global technology, and
how fast AI changes relative to legal process **[33:56–35:11]** — is
relevant to governance material in Chapter 05 and the resources in
Chapter 06.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_GvPJY72WhoY.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
