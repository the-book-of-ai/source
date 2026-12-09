---
video_id: "kg3MmLd0qEM"
title: "PrimeAgent + Opus 5 is INSANE (Why I Dropped Claude Code)"
channel: "Kai"
speaker: null
published: 2026-08-10
url: "https://www.youtube.com/watch?v=kg3MmLd0qEM"
duration: "PT8M16S"
topics:
  - coding agents
  - prime agent
  - opus 5
  - persistent memory
  - benchmarks
---

# PrimeAgent + Opus 5 is INSANE (Why I Dropped Claude Code)

## One-sentence summary

Kai explains why he moved his daily coding work from Claude Code to the open-source Prime Agent harness running Opus 5, emphasizing persistent sessions, reviewable self-improvement, and model choice. He presents large reported performance gains but qualifies them with missing independent replication, integration overhead, cost concerns, and the danger of arbitrary code execution.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–00:49]** Kai says he switched not because Claude Code deteriorated, but because Prime Agent paired with Opus 5 offers an open alternative. He dates Opus 5's release to July 24, 2026 and describes it as approaching Fable 5's frontier intelligence at half its price.
- **[00:49–02:02]** Claude Code is described as a sealed, proprietary model-and-harness package with a $20 Pro plan and $100–$200 Max plans. Kai says usage depends on prompt, file, tool, and reasoning consumption, resets on a rolling five-hour window, and can interrupt intensive sessions despite higher limits introduced in May.
- **[02:02–03:35]** Prime Intellect open-sourced Prime Agent under MIT on August 5, 2026. Its recursive language model treats context as a variable and delegation as function calls inside a persistent REPL, while its continual harness is intended to retain lessons that tools such as Claude Code and Cursor do not retain between sessions.
- **[03:35–04:25]** The `refine` command records reviewable, rollbackable updates as prompts, memories, skills, or sub-agent specifications without changing the immutable base system prompt. Sessions can survive terminal detachment, autonomous operation is bounded by turn, token, and time budgets, and the harness can use commercial APIs or local vLLM, Ollama, and LM Studio backends.
- **[04:25–05:38]** Kai cites Opus 5 at 43.3% on Frontier Bench v0.1, ahead of GPT-5.6 Saul at 34.4% and Claude Fable 5 at 33.7%. He also lists a one-million-token context window, default thinking, and low/medium/high effort controls before describing the Prime Agent edit-test-fix loop.
- **[05:38–06:51]** Prime Agent with Opus 5 reports 95.5% on ARC-AGI-3 against a 95.4% human-expert baseline, compared with 30.2% for Opus 5 alone. Kai also cites working Sega Genesis and Game Boy Color emulators built in Rust from specification, but acknowledges that the benchmark result is Prime Intellect's own and has no independent third-party reproduction.
- **[06:51–07:57]** He narrows the benchmark claim because ARC Prize excludes harness results from its official leaderboard and the community leaderboard shows Tyco at 100% and Retrodict at 99.9%. The trade-offs include manual configuration, reported generated-code bloat, potentially expensive refinement, and arbitrary Python and subprocess execution that Prime Intellect recommends isolating in a container for sensitive work.
- **[07:57–08:16]** Kai recommends keeping Claude Code when a polished, zero-setup product matters and using Opus 5 with Prime Agent for most of his own work. His deciding factors are the open scaffolding, persistent memory, improving harness, and model choice rather than a claim that Claude Code's basic agent loop is inferior.

## Concepts

- Open versus proprietary agent harnesses
- Recursive language models and persistent REPLs
- Continual learning through prompts, memories, and skills
- Bounded autonomous execution
- Model-agnostic local and hosted backends
- Harness uplift versus model capability
- Benchmark scope and independent replication
- Container isolation for agent-generated code

## Relevance to the book

The video supports Chapter 04's comparison of agent harnesses, persistent state, delegation, autonomy, and sandboxing, with a concrete example of harness effects being mistaken for model gains. Chapter 05 can use its setup and evaluation trade-offs, while Chapter 02 supplies context for the model benchmark and effort-control claims; the performance figures should remain explicitly attributed and dated.

## Transcript

The full transcript is
[`transcripts/transcript_kg3MmLd0qEM.md`](transcripts/transcript_kg3MmLd0qEM.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
