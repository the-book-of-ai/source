---
video_id: "jtWjkdBNqlk"
title: "LangChain Open Sourced Claude Code (Works With ANY Model)"
channel: "Kai"
speaker: null
published: 2026-07-06
url: "https://www.youtube.com/watch?v=jtWjkdBNqlk"
duration: "PT9M32S"
topics:
  - agent harnesses
  - claude code
  - model lock-in
  - open source
---

# LangChain Open Sourced Claude Code (Works With ANY Model)

## One-sentence summary

Kai argues that what makes Claude Code valuable is its harness — planning, tools, context management, sub-agents and memory — not the model, and that LangChain's MIT-licensed Deep Agents replicates that harness in a model-agnostic way so users own their agent's memory, at the cost of raw terminal-coding performance and a paid managed runtime.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:04–00:52]** Claude Code reportedly contains 512,000 lines of harness code that users do not own: planning logic, memory and context management live behind Anthropic's API, so swapping models or moving elsewhere means starting over. LangChain shipped Deep Agents in March 2026 to fix that — reverse-engineering Claude Code's architecture, making it model-agnostic, MIT-licensing it and publishing it on PyPI.
- **[00:52–02:06]** A harness is everything around the model: the planning loop and to-do list, file-system tools to read code, write files and run commands, context management that compresses long conversations, sub-agents that handle narrow tasks and report back summaries, and human-in-the-loop interrupts before irreversible actions. LangChain's README states plainly that Claude Code was the direct inspiration.
- **[02:40–03:57]** He presents LangChain's "lock-in spectrum" from an April 2026 analysis: mild lock-in is stateful APIs where the provider stores the conversation, bad lock-in is a closed harness with an undocumented memory format, and worst is harness-as-a-service where learned behaviour sits behind someone else's API. Claude Code sits in the second tier and Anthropic's hosted managed agents in the worst.
- **[03:57–04:46]** Deep Agents mirrors the architecture conceptually: the agent writes a to-do list with a built-in planning tool, reads and writes files, runs code in a sandbox, and spawns sub-agents with isolated context windows that return a single clean summary, so the parent never sees the raw transcript.
- **[04:46–05:34]** The model swap is two lines of code: any tool-calling model works, from OpenAI, Anthropic and Google APIs to open-weight models hosted on Baseten or Ollama. Memory lives in the user's own PostgreSQL via LangSmith deployment, or in a plain agents.md file for light use — readable, portable and directly queryable.
- **[05:34–06:24]** Deep Agents does not win on raw terminal coding: Claude Code with Opus 4.8 sits at 78.9% on Terminal Bench 2.1 and 69.2% on SWE-bench Pro, reflecting Anthropic co-tuning model and harness. A harness is only as good as the model plugged in — GPT 5.5 is competitive, a 7B local model is a junior needing steering. His quoted split: Claude Code for your own terminal work, Deep Agents for agents you ship in a product.
- **[06:47–08:21]** The buried catch: Deep Agents runs on LangGraph, with roughly 8% framework-injected prompt scaffolding overhead per call (down from 14%), plus a complexity tax a May 2026 review flagged for simple bounded agents. The open harness is MIT-licensed, but the managed deployment handling multi-tenancy, sandboxing and sessions — LangSmith deployment — is a paid product; and a March 2026 launch has a shorter production track record than Claude Code's since 2024.
- **[08:21–09:10]** He closes that the harness, not the model, is becoming the moat: the model is the interchangeable part while planning, memory and context management hold the leverage, and the 2026 fight is whether an agent's memory belongs to its user or to whoever built the container it runs in.

## Concepts

- Agent harness vs model
- Harness lock-in and memory ownership
- Planning tools, sub-agents and context compression
- Human-in-the-loop interrupts
- Framework overhead and complexity tax
- Open harness, paid managed runtime

## Relevance to the book

Core material for Chapter 04 on agent loops, harness design, sub-agents and memory ownership, with a lock-in framing also useful to Chapter 05 on building a working stack. Line counts, benchmark scores and overhead figures are the speaker's as presented and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_jtWjkdBNqlk.md`](transcripts/transcript_jtWjkdBNqlk.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
