---
video_id: "t9gb9KcSzQ8"
title: "Gmail, Whatsapp and Telegram on Agent Zero"
channel: "Agent Zero"
speaker: null
published: 2026-04-06
url: "https://www.youtube.com/watch?v=t9gb9KcSzQ8"
duration: "PT8M16S"
topics:
  - messaging and email channels for agents
  - sender allow lists
  - routing users to separate projects
  - dispatcher models for conversation threading
---

# Gmail, Whatsapp and Telegram on Agent Zero

## One-sentence summary

A setup guide for connecting Telegram, email (shown with Gmail), and WhatsApp
to Agent Zero through built-in integration plugins, including bot tokens,
sender allow lists, project routing, and agent instructions.

## Key claims

These are the presenter's demonstrations, taken from the timed transcript. The
captions render Agent Zero as "Agency Zero" or "Agency".

- **[00:02–00:50]** The latest version shows cards for connecting channels. He
  notes that self-update is simpler, with detailed options moved under
  advanced. The email, Telegram, and WhatsApp integrations are built-in
  plugins.
- **[00:50–02:51]** For Telegram, a bot is created with BotFather and its
  token added in Agent Zero. Allowed users are listed by username or Telegram
  ID, with group policies such as responding only on mention or reply. User
  IDs can be mapped to separate projects, for example so family members
  sharing one instance keep data apart. He adds an instruction to respond
  concisely for mobile and tests the bot.
- **[02:51–04:27]** Email supports multiple handlers. Polling is enabled, and
  IMAP and SMTP settings for Gmail are prefilled. The password may be the
  normal password or an app password, which he needed for an account with
  two-factor authentication. A sender allow list supports wildcards.
- **[04:27–05:40]** A dispatcher model decides whether an email continues a
  conversation and routes it to the right chat, and can use the utility or
  chat model. Agent instructions can set style, such as formal English and a
  signature. A test email gets a reply following those instructions.
- **[05:40–07:17]** WhatsApp offers personal-number self-chat or a separate
  dedicated number, both linked by scanning a QR code. He warns that WhatsApp
  is blocking some virtual numbers and recommends a real separate SIM for a
  dedicated number. Allowed senders are listed, and he uses self-chat mode.
- **[07:17–07:48]** He says the team will add more channels and that the
  plugin marketplace has community channels such as Discord and Signal, and
  encourages reviewing plugins with the plugin scanner and checking the code.

## Concepts

- Messaging and email channels for agents
- Sender allow lists
- Routing users to separate projects
- Dispatcher models for conversation threading
- Third-party plugin safety

## Relevance to the book

The video shows how an agent harness is reached through messaging and email
channels, with access control and per-user routing, relevant to the harness
discussion in Chapter 04 and supporting tools in Chapter 06.

## Transcript

The full transcript is
[`transcripts/transcript_t9gb9KcSzQ8.md`](transcripts/transcript_t9gb9KcSzQ8.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
