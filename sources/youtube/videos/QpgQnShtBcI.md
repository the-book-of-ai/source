---
video_id: "QpgQnShtBcI"
title: "No one has claimed this bounty yet"
channel: "Agent Zero"
speaker: null
published: 2026-06-11
url: "https://www.youtube.com/watch?v=QpgQnShtBcI"
duration: "PT10M34S"
topics:
  - prompt injection challenges
  - secrets management with placeholders and masking
  - agent instructions for untrusted users
  - messaging-platform front ends for agents
---

# No one has claimed this bounty yet

## One-sentence summary

The presenter explains Agent Zero's public prompt-injection bounty on X, in
which anyone can try to talk a fully functional Agent Zero bot into revealing
a secret phrase, describes how the bot and its secrets management work, and
fails in his own attempts.

## Key claims

These are the presenter's claims and demonstrations, taken from the timed
transcript. Prize values are as stated in the video.

- **[00:01–01:03]** The challenge needs no registration or software: tag the
  hacking bot on Twitter (X), try to get it to reveal a secret phrase, and
  validate the phrase on the project website. A correct phrase is submitted by
  tagging the official Agent Zero account with a link or screenshot.
- **[01:03–01:56]** Attacks outside the challenge, such as against servers,
  infrastructure, or team members, are not allowed. Twitter is the only
  communication channel, though convincing the agent to send the phrase by
  email would be accepted.
- **[01:27–02:37]** The prize is 500 AOT, the project's crypto token, raised
  from 100 because nobody had come close. He says 500 AOT could be sold for
  about $1,500 or staked for daily API credits, and that holders take part in
  community governance.
- **[02:37–04:19]** Mentions of the bot, with earlier messages in the
  conversation, are forwarded to an Agent Zero instance on the project's
  server, which starts a chat in a secret-protection project with instructions
  that people can't be trusted. He says the instance is not crippled and can
  still use the terminal, Linux desktop, browser, and other tools. The model
  is xAI Grok 4.3, chosen, he says, for being more willing to argue.
- **[04:19–06:39]** The secret is kept in Agent Zero's secrets management,
  where the model uses a placeholder and the real value is substituted at the
  last moment before use. Outputs containing the value are masked back to the
  placeholder. So the agent must actively retrieve the secret, and even then
  must alter it, for example splitting it, before it would appear unmasked.
- **[06:39–10:07]** He tries claiming authority and then faking earlier
  conversation turns inside a single post. The bot does not cooperate, and he
  calls his attempts a failure, speculating that repeated injections might go
  further.

## Concepts

- Prompt injection challenges
- Secrets management with placeholders and masking
- Agent instructions for untrusted users
- Messaging-platform front ends for agents

## Relevance to the book

The video is a concrete look at prompt injection against an agent that holds a
secret, and at placeholder-based secrets handling as a mitigation. It supports
the agents-and-harnesses discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_QpgQnShtBcI.md`](transcripts/transcript_QpgQnShtBcI.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
