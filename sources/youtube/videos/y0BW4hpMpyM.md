---
video_id: "y0BW4hpMpyM"
title: "DeepSeek Harness: Not What You Think"
channel: "Kai"
speaker: null
published: 2026-08-21
url: "https://www.youtube.com/watch?v=y0BW4hpMpyM"
duration: "PT14M42S"
topics:
  - agent harnesses
  - benchmarks
  - prefix caching
  - coding agents
---

# DeepSeek Harness: Not What You Think

## One-sentence summary

Kai argues that DeepSeek's 87.9 Terminal Bench score is a claim about a model-plus-harness pair, not a verified model measurement, and that while the shipped harness contains genuinely transferable engineering for prefix caching, its licensing, plugin security, and lack of an issues tab make it unsuitable for production yet.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:46–01:36]** Every benchmark score is a pair — a model and the harness ("room") it was tested in — but labs almost always publish only the model's half.
- **[01:36–02:26]** DeepSeek's 87.9 on Terminal Bench, produced in "minimal mode" of DeepSeek Harness, was disclosed only in a footnote; the harness shipped 90 minutes later and reached 170,000 GitHub stars in a week.
- **[02:26–03:27]** On the public Terminal Bench leaderboard the same Gemini 3 Pro weights score 73.9 in Terminus 2 but 65.8 in Gemini CLI — an 8.1-point harness gap — while a model generation change inside the same harness moved the score not at all.
- **[04:08–04:39]** There is no independently submitted DeepSeek row on the public board, so 87.9 is a self-run compared against audited submissions; DeepSeek's own table also shows Kimi K3 ahead at 88.3 and marks 2 of 10 rows as internal test sets.
- **[04:39–06:40]** The harness's core rule is append-only history: events are never mutated, the message history is rebuilt fresh each turn, and derived history is frozen so plugins cannot edit it.
- **[05:51–07:27]** That discipline protects prefix caching, which the speaker says was worth a 120x price gap between cache hit and miss; one tester reportedly got a 100% cache hit rate over 20 million tokens, and the summarizer was redesigned to append instructions at the end rather than disturb cached bytes.
- **[07:27–07:54]** In one side-by-side test DeepSeek Harness finished in 11 minutes using 483,000 tokens for 5 cents, while Claude Code with Opus 5 was still running at 30 minutes on 48,000 tokens — but a human judge rated Claude's output more professional.
- **[07:54–09:30]** The harness bundles subagent backends wrapping Anthropic's official Claude Agent SDK (including a bypass-permissions option) and OpenAI's Codex app server, and its repo is itself configured for Claude Code.
- **[09:55–11:39]** The speaker flags a third-party-notices statement redistributing Claude Code while calling Anthropic's terms non-permissive, plus a documented lack of plugin isolation: plugins get full shell and filesystem access, and the repo's issues tab is switched off at version 0.1.
- **[11:39–14:04]** DeepSeek earns credit for shipping the harness and 728 public design notes, but the speaker notes a roughly 12-fold cache-hit price rise on V4 Pro shipped the same afternoon, shrinking the cache discount from 120x to 30x; the practical advice is to test minimal mode, not wire it into production.

## Concepts

- Harness as the "room": scaffolding, tools, and context handling around fixed weights
- Self-run vs independently submitted benchmark results
- Append-only event log and immutable derived history
- Prefix caching and byte-identical prefixes
- Plugin isolation and prompt-injection surface
- Per-token cost vs output quality trade-offs

## Relevance to the book

Directly supports Chapter 04's treatment of agent harnesses, benchmark interpretation, and tool/plugin security, and Chapter 05's guidance on evaluating vendor claims before building on them. The append-only, cache-preserving history design is a concrete, model-independent pattern worth citing.

## Transcript

The full transcript is
[`transcripts/transcript_y0BW4hpMpyM.md`](transcripts/transcript_y0BW4hpMpyM.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
