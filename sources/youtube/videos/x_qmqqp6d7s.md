---
video_id: "x_qmqqp6d7s"
title: "Why Your Mac Is Slow at Local AI (And It's Not the Chip)"
channel: "Kai"
speaker: null
published: 2026-10-14
url: "https://www.youtube.com/watch?v=x_qmqqp6d7s"
duration: "PT15M5S"
topics:
  - local inference
  - mac hardware
  - prefix caching
  - coding agents
  - prefill vs decode
---

# Why Your Mac Is Slow at Local AI (And It's Not the Chip)

## One-sentence summary

Kai argues that slow local AI agents on fast Macs are usually a prefill and prefix-caching problem rather than a chip problem: tools and settings that silently break the prompt cache force full re-reads every turn, a penalty he puts at up to 44x that no Apple silicon upgrade can close.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–00:51]** The motivating case is a developer on an M5 Max MacBook Pro with 128 GB of memory who spent 8 hours running a coding agent for about 15 edits to one HTML file — roughly half an hour per edit — with logs repeating "forcing full prompt reprocessing due to lack of cached data," despite excellent answers, fine writing speed, and no memory pressure.
- **[01:39–02:28]** Memory bandwidth does govern writing speed — the speaker works through a roughly 17 GB 4-bit 27B model at 170 GB/s versus the M5 Max's 614 GB/s — and M5 matrix acceleration made prompt reading about 3.6x faster from M4 Max to M5 Max in llama.cpp's own benchmarks, yet the 8-hour session happened on exactly that hardware.
- **[04:03–05:15]** Models do two jobs, prefill (reading the prompt) and decode (writing), but the tokens-per-second counter only shows decode; in one M1 Max measurement the speaker cites, an interface showing 57 tokens per second delivered an effective 3 tokens per second with 8,500 tokens of context, with reading eating 94% of the wait — and agent workloads are dominated by prefill, unlike short chat prompts.
- **[05:46–06:34]** Prefix caching is the difference between usable and broken: in one M5 Pro session with a 158,000-token context of which 157,600 tokens were cached, the first word took 6.1 seconds; a few turns later, with the context at 188,000 tokens but only 147,000 matching the cache, re-reading about 41,000 tokens took 268 seconds.
- **[06:34–07:23]** That cache miss costs about 44x on the same machine and model, while moving from an M5 Pro to an M5 Max only a little more than doubles bandwidth — so no chip upgrade closes a broken-cache gap; the causes are mundane software decisions and settings.
- **[07:23–08:02]** For months, Claude Code placed a small block containing a per-request-changing token at the top of its system prompt, which Anthropic's servers stripped but local servers did not, invalidating the entire cache every turn; a one-environment-variable workaround spread widely, and the speaker says the fix shipped in Claude Code 2.1 in June, yet slow reports continued afterward.
- **[08:02–09:45]** Ollama sizes its context window from visible GPU memory, and because macOS exposes roughly three-quarters of memory to the GPU, a 48 GB Mac lands in the 32,000-token tier while Claude Code's first request is already about 33,000 tokens of mostly tool descriptions — so the window is full before work starts, triggering repeated compaction, and each compaction is a fresh cold read; Ollama's own Claude Code documentation recommends 64,000 or more.
- **[09:45–10:57]** Some long-context models such as the Qwen 27B the speaker names mix layer types whose running-summary state cannot rewind to arbitrary points, so servers keep checkpoints spaced thousands of tokens apart and restart from zero when a prompt diverges between checkpoints — visible only at a higher log level than the default; separately, a May test the speaker cites found one agent front end (OpenClaw) reporting zero cached tokens against the same server and model where another (Hermes) cached fine.
- **[10:57–11:44]** Tools that strip thinking tokens between turns also break the cache by changing the conversation history, while Qwen ships its 27B with thinking preserved by default partly because it helps caching.
- **[12:09–13:19]** The chip still decides what an unavoidable cold read costs: a 32,000-token cold read of a 27B model that took 5–11 minutes on an M1 Max takes about 40 seconds on an M5 Max — but the cache decides how many cold reads you pay for, so the speaker's order is to fix the reads first, then decide on hardware.
- **[13:19–14:32]** The free checklist: update Claude Code (or set the attribution-header environment variable to zero), check Ollama's reported context and raise it to at least 64,000, raise server log verbosity and search for "full prompt reprocessing," and verify a front end's cache-token counter mid-session rather than trusting its popularity.

## Concepts

- Prefill vs decode
- Prefix caching and cache invalidation
- Context-window defaults and compaction
- Hybrid attention layers and checkpoints
- Thinking-token handling across turns
- Cold-read cost vs cache hit rate

## Relevance to the book

Core material for Chapter 03 on running models locally — hardware sizing, llama.cpp/Ollama configuration, and why agent latency differs from chat latency — and for the agent-harness behavior in Chapter 04, where front-end request structure changes real performance. Anecdotes and figures come from forum posts and logs relayed by the speaker and should be verified before citing.

## Transcript

The full transcript is
[`transcripts/transcript_x_qmqqp6d7s.md`](transcripts/transcript_x_qmqqp6d7s.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
