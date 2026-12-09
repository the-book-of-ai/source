---
video_id: "eCZwexfka6E"
title: "Alibaba Just Cut AI Agent Costs by 99% — Here's How"
channel: "Kai"
speaker: null
published: 2026-07-05
url: "https://www.youtube.com/watch?v=eCZwexfka6E"
duration: "PT10M29S"
topics:
  - agents
  - tool routing
  - mcp
  - token cost
---

# Alibaba Just Cut AI Agent Costs by 99% — Here's How

## One-sentence summary

Kai argues that Alibaba's Skill Weaver shows tool routing is an architecture problem, not a model-size problem: decomposing a task, retrieving only a few relevant tools per subtask, and composing them into a plan cut estimated prompt tokens from 884,000 to 1,160 per query on Alibaba's own benchmark. A small model with that structure reportedly beat a much larger model given every tool at once. The result is promising but not yet independently verified or production-hardened.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:19]** Loading all 2,209 available tools into an agent's context costs an estimated 884,000 tokens per query before any work is done, on Alibaba's CompSkillBench of 300 multi-step queries across 24 categories of real MCP tools.
- **[01:19–02:59]** The naive dump-everything baseline got the right tool category 21.1% of the time at that token cost, while Skill Weaver used 1,160 tokens per query — a claimed 99.9% reduction.
- **[02:59–04:53]** One-shot tool routing fails on compositional tasks; Skill Weaver instead decomposes a task into atomic subtasks, retrieves top tool candidates per subtask with an embedding model, then composes the chosen tools into a directed acyclic graph so independent steps can run in parallel.
- **[04:53–06:22]** Generic subtask wording often fails to match tool-library vocabulary, so skill-aware decomposition (SAD) revises the decomposition using retrieved tools as hints; the speaker says this lifted decomposition accuracy from 51% to 67.7%, and by 50% on hard four-to-five-tool tasks.
- **[06:22–07:59]** A Qwen 2.5-7B-Instruct model with Skill Weaver reportedly reached 67.7% where the larger Qwen Max baseline reached 21.1%, and the larger model without SAD did worse than the 7B model because it over-decomposed; the paper's conclusion, as quoted, is that decomposition granularity, not model size, is the primary bottleneck.
- **[07:59–09:38]** Skill Weaver has no error recovery, retry, or fallback if a step in a chain fails, its code was not released (only the paper and prompt templates), its benchmark is Alibaba's own, and its 76.7% chain-completion pilot used mock executors rather than live APIs.
- **[09:38–10:29]** The broader claim is that routing is an architecture problem: a 7B model with decompose-retrieve-compose structure can beat a frontier model guessing from an 884,000-token prompt.

## Concepts

- One-shot vs compositional tool routing
- Decompose, retrieve, compose
- Skill-aware decomposition (SAD)
- Tool retrieval with embeddings and a FAISS-style index
- Execution plans as directed acyclic graphs
- Decomposition granularity vs model size
- Benchmark self-evaluation risk

## Relevance to the book

Supports Chapter 04's treatment of agent loops, tool selection, and MCP tool overload, and Chapter 05's practical advice on cutting agent token cost through retrieval and planning rather than larger models. The headline figures are from Alibaba's own benchmark and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_eCZwexfka6E.md`](transcripts/transcript_eCZwexfka6E.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
