---
video_id: "0p96nZsRxlY"
title: "OpenCode Got Hacked Badly (My API Keys Got Drained)"
channel: "Kai"
speaker: null
published: 2026-10-20
url: "https://www.youtube.com/watch?v=0p96nZsRxlY"
duration: "PT19M6S"
topics:
  - api keys
  - security
  - billing limits
  - key rotation
---

# OpenCode Got Hacked Badly (My API Keys Got Drained)

## One-sentence summary

Kai walks through the October 2026 OpenCode incident, in which users' bring-your-own provider API keys were stolen and used within hours, and argues the dollar losses (from $16 to $3,000) depended mainly on spend limits each developer had or had not set. He lists provider-side limits, key rotation, and one-key-per-service practices as the controls individuals can change.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–00:41]** Losses from the same attacker on the same night ranged from $16 to $3,000. Kai's view is that the gap came down to a spend ceiling on each key, not to the attacker's sophistication.
- **[01:03–01:51]** OpenCode has a local terminal app and a web console where users paste their own provider keys to use through OpenCode's servers. The console's bring-your-own-key feature is where the breach occurred.
- **[01:51–03:06]** The exposure window opened at 0:30 UTC on October 17. A developer reported about $281 in OpenAI calls and $168 in Anthropic calls within hours. Both keys had only ever been entered into OpenCode.
- **[03:06–04:14]** OpenCode's first public statement came at 17:56 UTC, about 17.5 hours after the window opened. One user said OpenAI warned him 9 hours before OpenCode did, and Anthropic reported revoking the keys it believed were affected.
- **[04:14–05:40]** Kai's reading of the root cause: a commit from October 12 ("remove legacy database from console") removed the code pointing at an old database, but the deploy did not own the database itself, so it survived with live keys. Deletion attempts in dev failed three times because the database was protected.
- **[06:10–07:31]** Per the speaker, keys sat in a plaintext credentials column. The settings page shows the first and last eight characters, which is only possible if the real key is stored. Disk encryption at rest does not protect against anything that can run queries against the table.
- **[07:31–09:16]** OpenCode's first statement called it a "distillation attack." Kai argues the first request on a stolen key was a $0.001 test ping (a Chinese "please reply okay"), so the pattern looks like key validation followed by burning the balance. OpenCode has not yet explained the full attack path.
- **[09:56–11:35]** Aged developer accounts with payment history are worth more to an attacker than new accounts, which face Anthropic's newer restrictions (the speaker cites rules applying to accounts created on or after August 31, 2026). That is why a console full of real keys was valuable.
- **[12:01–13:58]** Provider limits differ: OpenAI's spend alert only notifies (a separate hard-limit toggle is needed, and enforcement is not instant); Anthropic prepaid balances can auto-reload; Gemini tier one caps at $250/month with about a 10-minute billing lag.
- **[13:58–16:04]** Action list: revoke keys at the provider itself, rotate every key ever pasted into a third-party tool, enable an OpenAI hard limit, turn off auto-reload, keep balances small, delete forgotten keys, and use one key per tool or service.
- **[16:04–17:39]** Still unknown per Kai: how the attacker got in, whether keys were copied directly or used through a gateway, and whether the distillation framing holds.

## Concepts

- API key scoping and spend limits
- Spend alert vs hard limit
- Plaintext secrets at rest vs masked display
- Legacy data surviving code migrations
- Credential theft vs distillation
- One key per service (blast-radius control)

## Relevance to the book

This source supports Chapter 04 (Agents and Harnesses) on security, since agent and coding tools hold provider credentials and can spend them without anyone noticing. It also fits Chapter 05 (Building a Working Stack) for practical setup: scoped keys, budgets, and rotation. Most incident details are from the creator's reading of OpenCode's and providers' public statements and should be rechecked against those sources before citing.

## Transcript

The full transcript is
[`transcripts/transcript_0p96nZsRxlY.md`](transcripts/transcript_0p96nZsRxlY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
