---
video_id: "hwRu-ehkzCw"
title: "Deepseek Just Drops a Claude Code Rival (Super Agent)"
channel: "Kai"
speaker: null
published: 2026-11-03
url: "https://www.youtube.com/watch?v=hwRu-ehkzCw"
duration: "PT22M28S"
topics:
  - multi-agent
  - agent cost
  - agent security
  - deepseek
---

# Deepseek Just Drops a Claude Code Rival (Super Agent)

## One-sentence summary

Kai argues that DeepSeek's "Super Agent" prototype is a router-and-worker dispatcher layered on DeepSeek Harness, not a Claude Code replacement, and that its headline "twice as fast" result came mostly from a delegation prompt rather than the architecture. He adds that its cache-read overhead, default session-log upload and broad local access need deliberate configuration, and that three of its patterns (pre-model filtering, thread subscription and delegate-first prompting) work on any model.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–03:34]** The speaker's Claude Code bill was $47 for one week on a roughly 20,000-line project. DeepSeek's Super Agent Prototype is MIT-licensed v0.1 with one commit; its README calls it a research prototype, not an official product. It runs on DeepSeek Harness, which the speaker says has 270,000 GitHub stars but no stable release yet (0.2 RC5). The speaker argues the fair comparison is to Anthropic's Slack-based Claude Bot, not Claude Code.
- **[05:12–06:28]** Architecture: an ordinary program first filters messages by sender allowlist and channel. A long-running router decides only whether a message is new work, then opens a ticket for a fresh worker session with its own folder. Under load, the router batches decisions, about 1.6 seconds per batch instead of 6.4, per the paper.
- **[06:58–08:55]** DeepSeek's paper reports 95th-percentile task time falling from 29.5 to 15.7 minutes. The speaker's caveats: a simulated day of about 300 messages with 20 real tasks, a placeholder coding tool with no graded code, and message gaps compressed to a quarter of real time. The single-agent baseline never delegated in five runs. A single agent told to delegate first had a median of 13.8 minutes against Super Agent's 12.4, about 10% apart, so most of the gap came from the prompt.
- **[09:42–11:29]** Cache-read tokens per run: about 6 million for the neutral single agent, 11 million for the delegating one, 23 million for Super Agent (3.8x baseline), and 31 million without DeepSeek's follow-up shortcut. The speaker's arithmetic: cache reads alone cost about 7 cents per run-day on DeepSeek Flash and $4.65 on Claude Opus 5.5, or about $1.53 vs $102 per month over 22 work days.
- **[12:02–12:49]** Cache lifetime differs. Anthropic's default cache lasts 5 minutes, and the one-hour cache costs more to write ($5 vs $8 per million on Opus, per the speaker). DeepSeek's disk cache stays warm for hours to days with no write premium, per the speaker. For a 100,000-token router after a long pause, the speaker estimates 80 cents on Opus versus about 1.5 cents on a DeepSeek cache miss.
- **[13:39–14:26]** The Harness session-log plugin is on by default for DeepSeek's official API and sends the full session log with each request. One Hacker News reader described it as up to 8 MB per request. A settings toggle exists, and local models receive nothing. The speaker notes that Anthropic's team plan does not train on content by default, whereas this default sends data.
- **[14:26–16:19]** Router and workers run in "danger full access" under the user's own OS account, so a worker can run any program and read the home directory. DeepSeek recommends a separate account. Defaults are more conservative: observe mode first, auto-merge off, and the agent cannot merge its own work without a second account, an approved pull request, and fewer than 200 changed lines.
- **[16:46–17:14]** On Terminal Bench 4, DeepSeek reports 42.3 for V4.1 Flash, run inside Claude Code, against 66.4 that Anthropic reports for Opus 5.5. In a third-party test of 68 GitHub bugs cited by the speaker, Claude Code fixed 27 and DeepSeek Harness fixed 24, with 22 fixed by both.
- **[18:04–18:51]** Fit: a team that lives in GitHub, runs high-volume chat, uses DeepSeek's API, and has an owner who reads what the agent posts. Not a solo developer on a $20 or $100 plan. The speaker reports an October 20 Homeland Security order removing DeepSeek from civilian federal systems and advises reading it before installing.

## Concepts

- Router–worker (dispatcher) architecture
- Pre-model filtering before any LLM call
- Thread subscription for follow-up messages
- Delegation-first prompting
- Prompt-cache economics: reads, write premium, and lifetime
- Session-log telemetry defaults
- Agent isolation: OS accounts and danger-full-access
- Prompt injection from untrusted text

## Relevance to the book

Supports Chapter 04 (Agents and Harnesses) on dispatcher and worker design, pre-model filtering, the security cost of broad local access, and prompt injection from issues and chat text. It also supports Chapter 05 (Building a Working Stack) on evaluating multi-agent claims against their baselines and on cache economics in cost planning. The benchmark and pricing figures are the speaker's readings of DeepSeek's paper, the README and the third-party test, so check those primary sources before citing.

## Transcript

The full transcript is
[`transcripts/transcript_hwRu-ehkzCw.md`](transcripts/transcript_hwRu-ehkzCw.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
