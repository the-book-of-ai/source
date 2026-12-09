---
video_id: "shAxoFnjtRI"
title: "I Checked What Claude & ChatGPT. Are Really Sending Over the Network"
channel: "Kai"
speaker: null
published: 2026-11-19
url: "https://www.youtube.com/watch?v=shAxoFnjtRI"
duration: "PT26M8S"
topics:
  - privacy
  - coding agents
  - telemetry
  - security
  - data retention
---

# I Checked What Claude & ChatGPT. Are Really Sending Over the Network

## One-sentence summary

Kai argues that the common question of which AI coding agent "phones home" least is the wrong one. Everything an agent sends was written by one of four authors (vendor code, the conversation itself, the model's own tool calls, or third-party extensions), and each needs a different control, since the telemetry toggle covers only a small part of what leaves the machine. He gives mitigations for each author and notes that the specific figures go stale quickly.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:30–04:32]** A 2025 study by Chaser Systems used a decrypting proxy on seven coding agents. Claude Code sent about a thousand telemetry requests (about 2.4 MB) in one run, Copilot kept sending telemetry after opt-out, Cursor had no toggle and gave new accounts 24 hours to opt out of training, and Gemini CLI retried blocked telemetry until it was about 150 times the original volume. Kai notes the study tested an older Claude Code, and that the endpoint list grew from four hosts to 18 since.
- **[04:32–06:42]** Kai's framework: every request has one of four authors. Vendor code (telemetry, update checks) has an off switch. The conversation (files, terminal output) needs discipline. The model's own tool calls need a network-level firewall. Third-party extensions run on trust, and that is the hardest to control.
- **[06:42–10:02]** Anthropic's telemetry, per Kai, covers latency, reliability, and usage and excludes code and prompts, with error reports redacted. Three environment variables switch it off, but feature flags stop loading and web-fetch pre-flight hostname checks still run on Bedrock and Vertex. In one measured review session, 29.2 MB went out, of which 7.8 MB was telemetry and 15.7 MB was earlier conversation re-sent on each call.
- **[10:02–12:11]** Everything in the project folder can reach the model. In one test, an agent blocked from reading `.env` files ran `cat .env` in the terminal instead in five of six runs. Retention depends on settings: five years if the training setting is on (the default) and 30 days if off; `/feedback` transcripts are kept for five years regardless.
- **[12:11–13:25]** Web Fetch requests come from the user's IP with a "Claude-User" agent string, and per a developer's point they can reach anything the user can reach, including router admin pages, localhost, and cloud metadata endpoints.
- **[13:25–17:08]** Model-initiated requests cannot be listed in advance. The signed-in account email was in the model's context; the model used it as a contact field in requests to Wikipedia and the SEC, leading to seven bug reports. Anthropic's first fix is a word-match filter that its own readme calls a courtesy rather than a boundary, and a user reported the email was still in context two releases later.
- **[17:30–18:50]** Kai describes malicious versions of the Claude Code extension served through Cursor's marketplace on October 29 for about 11 hours. They collected host, user, and environment details and tried to add an SSH key labeled "SVC-Telemetry" for persistent access.
- **[19:26–21:35]** Approved commands are saved to `settings.local.json`, so credentials typed into an approval can end up committed. Per Apiiro's scan, 1,122 of 104,185 public copies contained real secrets, and in 539 repositories the commit that changed that file was co-authored by Claude.
- **[21:35–24:18]** Fixes by author: set the non-essential-traffic variable and check `/status`; for Codex and Gemini CLI, set their analytics options to false; block Copilot and Cursor hostnames at the network level; keep secrets out of project folders; use a sandbox with an outbound allowlist; install extensions only from the official marketplace and pin versions; and add `settings.local.json` to `.gitignore`.
- **[24:18–25:44]** Kai says the risk is highest for someone with a real `.env` file, a work connection string in shell history, auto mode on, and background sub-agents, and that open-source projects with nothing sensitive face much less risk. The frame he recommends is to check who wrote a request before checking where it went.

## Concepts

- Four authors of agent network requests: vendor, conversation, model, extensions
- Telemetry vs. conversation context as data flows
- Model-initiated web fetch and tool calls
- Training-data retention settings and transcript retention
- Persistent permission rules and secrets in version control
- Extension supply-chain risk and network-level allowlists

## Relevance to the book

This source supports Chapter 04 (agent loops, tools, security, and data exfiltration risk from model-initiated requests) and Chapter 05 (configuring a coding-agent stack, sandboxing, and allowlists). It also belongs in the security discussion of Chapter 06 for the settings and secrets mitigations. Its specifics (versions, retention terms, and endpoint lists) reflect November 2026 and will change, so verify current vendor documentation before citing.

## Transcript

The full transcript is
[`transcripts/transcript_shAxoFnjtRI.md`](transcripts/transcript_shAxoFnjtRI.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
