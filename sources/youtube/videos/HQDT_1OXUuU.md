---
video_id: "HQDT_1OXUuU"
title: "Fable 5, GPT-5.6 and the high stakes of AI safeguards. Agentic ransomware, ClickFix reigns supreme"
channel: "IBM Technology"
speaker: "Matt Kosinski, Sophie Cunningham, Diego Matos Martins, Jeff Crume, Itzhak Chimino"
published: 2026-07-08
url: "https://www.youtube.com/watch?v=HQDT_1OXUuU"
duration: "PT42M2S"
topics:
  - AI safeguards
  - frontier models
  - agentic ransomware
  - social engineering
  - threat intelligence
  - credential theft
---

# Fable 5, GPT-5.6 and the high stakes of AI safeguards. Agentic ransomware, ClickFix reigns supreme

## One-sentence summary

An IBM Security Intelligence panel debates whether the safeguards shipped
alongside new frontier models (Fable 5, Mythos 5, GPT-5.6 Sol) actually reduce
risk, questions whether Sysdig's JADEPUFFER is truly the first agentic
ransomware, and examines ClickFix and the UnregStealer campaign as evidence
that attackers are shifting toward guided, human-in-the-loop social engineering.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–02:13]** The host frames the episode around Anthropic's Fable 5
  (described as its most strongly guarded model, publicly available) and Mythos
  5 (less guarded, limited to Glasswing participants), followed the next day by
  OpenAI's GPT-5.6 Sol, which the host says OpenAI calls its most capable
  cyber-focused model and claims is comparable to Mythos Preview at one-third
  the token output. He argues that for the first time the safeguards — including
  classifiers that analyze user interactions in real time — received as much
  attention as the models themselves.
- **[02:42–04:29]** Jeff Crume argues that anything which helps identify
  vulnerabilities is ultimately good, citing a claim that Mythos found a
  vulnerability in OpenBSD that had sat in plain sight for 27 years. He cautions
  that guardrails are hard to enforce because model distillation and recreation
  are possible, and that competitors shipped their own answers almost
  immediately after each release.
- **[04:29–05:12]** Crume contends that guardrails only bind the responsible
  players, so the ecosystem is governed by a "lowest common denominator," noting
  that WormGPT has existed nearly as long as ChatGPT and will write malware
  without safeguards. He calls jailbreak mitigation still an unsolved problem.
- **[10:18–11:15]** Crume says AI companies now treat safeguards as necessary to
  avoid pushback, but warns of an unintended consequence: reports that some
  guardrails have slowed model performance and reduced usefulness, effectively
  tying defenders' hands while bad actors ignore the rules.
- **[13:04–14:44]** The host describes Sysdig's JADEPUFFER research — initial
  access via a missing authentication flaw in Langflow, pivoting to an
  internet-exposed production server, encrypting data, generating a ransom note,
  and destroying data without saving the encryption key — and notes that
  researcher Kevin Beaumont argues the activity was unsophisticated and
  resembled ordinary human ransomware. Diego Matos Martins says he is not
  convinced it qualifies as the first agentic ransomware, since a single server
  compromise is far short of a full ransomware operation.
- **[20:40–21:32]** Matos Martins says speed is a genuine concern for incident
  responders and vendors, referencing Sysdig's observation that a failed login
  attempt against a Nacos service progressed to successful access in about 31
  seconds, where such access previously took days.
- **[23:58–24:33]** The host reports that ClickFix — tricking users into copying
  and pasting harmful commands into their terminals — emerged around 2024 and
  that a ReliaQuest analysis of activity between March 1 and May 31 of this year
  found it dominated initial access vectors.
- **[35:29–36:12]** Itzhak Chimino explains that UnregStealer's live stealer
  payload is gated and served conditionally from the server side; when the
  sample was sandboxed, the PowerShell stager reached the attacker's command and
  control but the real stealer kit was never delivered, which he treats as
  evidence of a kill switch and a person in the loop.

## Concepts

- Frontier model safeguards and real-time classifiers
- Jailbreak mitigation and shared assessment frameworks
- Open-weight models lowering the barrier to entry
- Agentic ransomware and the "self-narrating code" debate
- ClickFix and copy-paste social engineering
- Browser extension abuse via enterprise policy
- Gated payload delivery and human-in-the-loop fraud
- Detection engineering, IoCs, and session remediation

## Relevance to the book

This source is useful for Chapter 04 and Chapter 05: it treats agents as
attack surface as well as tooling, and it illustrates why evaluation of a model
must include its safeguards and their side effects on capability. The
discussion of open-weight models (including the panel's reference to Zhipu
AI's GLM 5.2) connects to Chapter 02 and Chapter 03 on model choice and local
execution, while the ClickFix and UnregStealer segments supply concrete
examples of how human-facing interfaces, browser extensions, and enterprise
policy become the weakest link in an agentic stack.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_HQDT_1OXUuU.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
