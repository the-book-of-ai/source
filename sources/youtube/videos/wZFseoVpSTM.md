---
video_id: "wZFseoVpSTM"
title: "Hiding in plain sight: Fake GPTs, SMTP malware and NetScaler zero-days"
channel: "IBM Technology"
speaker: "Patrick Lucas Austin, Michelle Alvarez, Giacomo Casoni, Norman Dorsch"
published: 2026-10-08
url: "https://www.youtube.com/watch?v=wZFseoVpSTM"
duration: "PT20M42S"
topics:
  - social engineering
  - ClickFix
  - custom GPTs
  - email gateway malware
  - edge device vulnerabilities
  - incident response
---

# Hiding in plain sight: Fake GPTs, SMTP malware and NetScaler zero-days

## One-sentence summary

On episode 54 of IBM's Security Intelligence podcast, host Patrick Lucas Austin and
panelists Michelle Alvarez, Giacomo Casoni, and Norman Dorsch walk through three
"imposter" stories — fake Custom GPTs delivering ClickFix malware, Linux backdoors
disguised as anti-spam software on email gateways, and mass exploitation of Citrix
NetScaler flaws — arguing that in each case the attacker hides inside something the
victim already trusts, so detection, baselines, log retention, and tested playbooks
matter more than the patch alone.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:30–02:22]** The panel opens with Huntress research on attackers using custom
  ChatGPT instances to deliver suspicious links and malware via a ClickFix-style
  technique, leaning on the reputation of ChatGPT and the custom GPT URL bar; the
  episode description states the campaign steered at least 40 victims toward a
  ClickFix page and a remote access trojan. Alvarez notes ClickFix campaigns have
  been publicized for at least two years and argues that talk about AI and frontier
  models finding vulnerabilities is overshadowing this evolving threat.
- **[02:56–04:16]** Dorsch argues the general kill chain is unchanged but that
  ClickFix is more powerful than many other delivery mechanisms because the user
  installs the payload themselves, prompted to "prove you're human" by pasting a
  command into a terminal; he attributes its effectiveness to CAPTCHA fatigue and
  human psychology.
- **[04:42–05:52]** Casoni argues that companies running marketplaces — comparing to
  VS Code, the Google Play Store, and Apple's app ecosystem — should be expected to
  prune what is proven malicious, and expects OpenAI to be held accountable if the
  tactic becomes more popular; he adds that it is surprising organizations are still
  affected by ClickFix. Alvarez responds that user awareness and education lag behind
  these attacks and that the name "ClickFix" may itself do a disservice by framing
  expectations narrowly.
- **[07:31–08:57]** The second story covers Rapid7 Intelligence research on Linux
  backdoors, including a new BPFDoor variant and a RAT called AVERAT, that mimic the
  anti-spam software SpamSniper by copying process IDs, system services, and common
  Linux services. The panel quotes Christiaan Beek of Rapid7 saying these devices sit
  at the network edge between the internet and the core, are often trusted by
  surrounding firewall rules, and that a foothold there is well placed for long-term
  access, particularly in telco environments.
- **[10:01–11:38]** Dorsch says detection here depends on knowing what normal
  outbound mail traffic looks like — Beek notes many organizations lack that baseline
  — and suggests inspecting outgoing mail traffic on port 25 for anything that is not
  a mail server, followed by deep threat hunting for deleted executables and changes
  in log files. Alvarez emphasizes behavioral analysis, EDR, and limiting blast
  radius and lateral movement once compromise is underway.
- **[13:41–16:09]** The final story covers mass exploitation of Citrix NetScaler:
  eight NetScaler and NetScaler Gateway vulnerabilities disclosed, two confirmed
  under exploitation with a 9.5 out of 10 severity rating, with activity traced back
  to at least September and, per Palo Alto Networks reporting cited in the episode,
  as far back as August 21st. Casoni argues patching is not enough because attackers
  who are already in retain access; edge devices must be internet-facing, so zero-day
  exploitation cannot be detected directly, and defenders should instead hunt for
  persistence mechanisms such as web shells and suspicious NetScaler behavior, plus
  implement segregation and zero trust.
- **[16:09–17:37]** Alvarez argues organizations need tested playbooks and business
  continuity plans for taking an edge device offline, and stresses log retention:
  because exploitation dates back to August while disclosure came later, logging that
  only goes back a month or two will miss the beginning of the intrusion and lose
  forensic evidence.
- **[18:51–20:08]** Dorsch and Alvarez argue that patching closes the door but
  defenders must also "look in the house" to evict actors already present, and that
  remediation strategies, cyber range experience, and tabletop exercises are
  essential — including deciding in advance who has authority to take an appliance
  offline, as Dutch hospitals did when they took patient portals offline and accepted
  business disruption.

## Concepts

- ClickFix-style malware delivery and CAPTCHA-fatigue social engineering
- Custom GPT marketplaces as an impersonation and trust surface
- Marketplace moderation and platform accountability
- Living-off-the-land mimicry of legitimate anti-spam software
- Email gateway and SMTP (port 25) traffic baselining
- Edge device exposure, zero-days, and post-exploitation persistence (web shells)
- Log retention and forensic evidence windows
- Tested incident response playbooks, tabletop exercises, and authority to take systems offline

## Relevance to the book

This episode is a useful grounding source for Chapter 04 (Agents & Harnesses) and
Chapter 05 (Building a Stack / Context Engineering / Evaluation): a Custom GPT is a
hosted harness wrapped in a trusted brand, and the ClickFix story shows that the
weakest link in an agentic workflow can be the human-in-the-loop step rather than
the model. It also supports the book's treatment of trust boundaries and provenance
when third-party tools and marketplaces are pulled into a stack, and it belongs in
the ai-tools appendix as a caution about treating vendor-hosted AI surfaces as
trusted by default. The NetScaler segment reinforces the operational argument that
patching, logging, and rehearsed response plans are separate controls that must all
be in place.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_wZFseoVpSTM.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
