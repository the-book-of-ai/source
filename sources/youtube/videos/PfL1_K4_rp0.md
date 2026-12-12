---
video_id: "PfL1_K4_rp0"
title: "Qwen 4 + Hermes Agent 1.0 is INSANE (Why I Dropped Claude Code)"
channel: "Kai"
speaker: null
published: 2026-12-10
url: "https://www.youtube.com/watch?v=PfL1_K4_rp0"
duration: "PT28M27S"
topics:
  - agents
  - local-models
  - prefill
  - tool-use
  - unattended-runs
---

# Qwen 4 + Hermes Agent 1.0 is INSANE (Why I Dropped Claude Code)

## One-sentence summary

Kai argues that Qwen 4 can be a strong local model for Hermes Agent, but unattended success depends less on advertised decode speed than on prefill throughput, a real 64K context window, disabling a tool implicated in silent failures, and restoring an explicit step limit for delegated helpers.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:45]** Kai opens with an eight-hour local agent run that produced tokens but changed no files, then connects it to a report in which disabling one default tool moved the same task from 2/15 to 15/15. He uses that contrast to argue that completed work, not hardware activity or token volume, is the right measure for an unattended agent.
- **[01:45–03:24]** He describes Qwen4-35B-A3B as a 35B-total, roughly 3B-active mixture-of-experts model with a 20B n-gram table, a 2B draft head, Apache 2 licensing, and a 1,048,576-token context. Third-party results cited in the video put it well ahead of Qwen 3.8 27B on Terminal Bench but still behind Claude Opus 5 Max.
- **[03:24–04:56]** Hermes 1's unattended-operation changes include login startup, restart-free channel connections, updates that wait for active jobs, helper recovery, and removal of the old 250-step helper cap. Kai says prompt caching has no direct cash saving on local hardware, while trimming about 2,600 tokens per request can still save substantial local reading time.
- **[05:19–07:33]** Advertised speeds of 46–360 tokens/s all measure decode and vary with hardware, quantization, and engine. Kai contrasts them with cited Artificial Analysis agent tasks averaging 27 million input tokens against 205,000 output tokens—about 132 tokens read per token written—so prefill dominates the workload.
- **[08:20–10:29]** Hermes's local-model picker is said to estimate decode rather than prefill. For one 19,643-token turn, Kai calculates roughly 224.7 seconds of reading on a Radeon 780M laptop, 21.1 seconds on an RTX 5070 Ti, 15.9 seconds on a 16 GB AMD card, and about 7 seconds on an M5 Pro, using different owners' reported engine benchmarks rather than a controlled comparison.
- **[11:03–12:45]** Prompt caching can make follow-ups much faster, but an idle-model timeout and nonpersistent cache can leave scheduled jobs with a cold read. The 2,600-token prompt reduction is negligible on a hosted bill yet could save about 29.7 seconds per cold turn on the cited 780M laptop.
- **[12:45–13:53]** A pull-request experiment on a smaller local model reportedly regressed when tools were loaded on demand: the model did not discover a hidden connection tool, used the terminal instead, and more than doubled tokens per finished task. Kai's lesson is to test tool visibility against the actual model rather than assume a larger model's behavior transfers.
- **[13:53–15:46]** Hermes requires at least 64K context, while Ollama may default to 4,096 below 24 GB VRAM and llama.cpp divides its window across parallel slots. He recommends configuring at least 64K on the server, using one slot, and checking the server's reported window instead of bypassing the client-side check.
- **[16:09–18:40]** In the cited issue, Qwen 4 with `execute_code` available wrote a median 3,481 tokens per turn and edited zero files; denying it reduced output to 215 tokens, edited 37 files, and passed 14/15 then 15/15 checks. The disable setting is global rather than per-model. A separate delegated-helper test still made 250 tool calls and edited zero files even after prompt changes.
- **[18:40–20:42]** The failed helper runs predated Hermes 1 and were stopped by its former 250-step cap. Kai explicitly says the exact setup was not retested under version 1, but warns that removing the cap and enabling auto-resume can leave the same failure running indefinitely unless `delegation.max_iterations` is set.
- **[19:53–22:49]** Other failure modes discussed include repetition and system-prompt leakage in one NVFP4 setup, widely discarded output in an eight-hour community run, and quantization trade-offs. He credits Hermes 1 with fences around unattended merges, releases, GitHub writes, and pushes to main, while noting that those guardrails do not detect an agent doing no useful work.
- **[23:14–27:47]** His cost example puts an overnight RTX 5070 Ti run at about $0.47 of electricity against a deliberately conservative hosted ceiling of $6.74. He recommends local execution when the machine reads a 20,000-token turn in under roughly 30 seconds and is already running, hosted Qwen 4 for slower machines, and no-cloud local operation when data control is the requirement.
- **[26:51–28:20]** The three proposed changes are to disable `execute_code` when Qwen 4 is the only model, set a finite helper-iteration cap and prefer Qwen 4 in the main-agent role, and configure and verify a real 64K context with one serving slot. He also suggests staying at four-bit quantization or above and adding a presence penalty if repetition appears.

## Concepts

- Prefill versus decode in agent workloads
- Tool visibility and model-specific silent failure
- Main agents versus delegated helpers
- Explicit iteration budgets and unattended auto-resume
- Server-side context configuration and slot partitioning
- Prompt-cache persistence across scheduled jobs
- Completed work as an agent evaluation metric

## Relevance to the book

Chapter 04 (Agents and Harnesses) is the main home: the source links tool exposure, helper delegation, iteration limits, unattended permissions, and measurable task completion. Chapter 03 (Running a Model) gets the prefill, context-window, cache-persistence, quantization, and local-versus-hosted cost trade-offs. Chapter 05 can use the contrast between token activity and completed checks as an evaluation warning: instrument file changes and task outcomes, not just requests and generated tokens.

## Transcript

The full transcript is
[`transcripts/transcript_PfL1_K4_rp0.md`](transcripts/transcript_PfL1_K4_rp0.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
