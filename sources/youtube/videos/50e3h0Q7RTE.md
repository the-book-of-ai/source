---
video_id: "50e3h0Q7RTE"
title: "A new take on bug bounties, AI red teams and our New Year’s resolutions"
channel: "IBM Technology"
speaker: "Matt Kosinski, Jeff Crume, Claire Nuñez, and Nick Bradley"
published: 2026-01-07
url: "https://www.youtube.com/watch?v=50e3h0Q7RTE"
duration: "PT40M36S"
topics:
  - AI red teaming
  - prompt injection
  - bug bounties
  - software supply chain security
  - password managers
  - ClickFix
---

# A new take on bug bounties, AI red teams and our New Year’s resolutions

## One-sentence summary

The Security Intelligence panel discusses Microsoft’s expanded bug bounty scope, the long tail of the LastPass breach, OpenAI’s automated red team for prompt injection, and ClickFix-as-a-service, while urging passkeys, operational resilience, and human oversight of AI.

## Key claims

These are the speakers’ claims, taken from the timed transcript.

- **[01:46–02:38]** Nick Bradley argues that cybersecurity should be treated as central to business survival and operational resilience rather than as a separate IT function, and that companies must weave it into decisions at every level.
- **[04:28–05:19]** Jeff Crume says passkeys are relatively phishing-resistant because there is no password to steal, urges organizations to get serious about securing AI using resources such as OWASP’s LLM Top 10, and argues AI should augment security staff rather than replace them.
- **[06:51–07:39]** The panel describes Microsoft’s “In Scope by Default” bug bounty change as making all online services in scope from launch and allowing vulnerabilities in third-party or open-source supply-chain components to qualify when they have a direct and demonstrable impact on Microsoft online services.
- **[14:01–15:46]** The panel discusses the 2022 LastPass breach, in which hackers stole roughly 30 million encrypted vault backups, and says researchers at TRM Labs found the data was still being decrypted and used to steal cryptocurrency years later.
- **[26:14–27:50]** The panel explains OpenAI’s automated red team for the Atlas browser as an adversarial model trained on prompt injection techniques that searches for new attacks and then trains agent models on successful methods; Crume calls this a move toward using AI to secure AI while noting that AI browsers remain vulnerable.
- **[29:13–30:21]** The panel stresses keeping a human in the loop and avoiding broad, open-ended agent permissions, and notes a prior Gartner advisory urging organizations not to adopt AI browsers yet because they are not secure enough.
- **[33:23–35:11]** The panel describes ErrTraffic as a ClickFix malware suite that looks like professional SaaS, lets users generate ClickFix lures to deliver arbitrary payloads, and uses fake glitches or broken text to make victims panic and click.
- **[35:11–36:40]** Crume says the article reports roughly 60% success rates and a price around $800, lowering the barrier to entry; he also warns that drive-by downloads may not be dead once AI agents interact with the web, because agents can be socially engineered.

## Concepts

- Automated AI red teaming
- Prompt injection
- Bug bounty scope and software supply chain
- “Harvest now, decrypt later”
- Passkeys and multi-factor authentication
- Password managers and credential hygiene
- ClickFix social engineering
- Human-in-the-loop and least-privilege agent permissions
- Operational resilience

## Relevance to the book

This source supports Chapters 04 and 06+ by connecting agent security to prompt injection, automated red teaming, human oversight, and permission scoping. It also supplies concrete examples of supply-chain risk, credential compromise, and social engineering that inform governance and production-security discussions.

## Transcript

The full transcript is
[`transcripts/transcript_50e3h0Q7RTE.md`](transcripts/transcript_50e3h0Q7RTE.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
