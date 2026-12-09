---
video_id: "W3yHP9_jYNk"
title: "China Just Open-Sourced Humanlike Memory for AI Agents (Tencent DB)"
channel: "Kai"
speaker: null
published: 2026-08-05
url: "https://www.youtube.com/watch?v=W3yHP9_jYNk"
duration: "PT11M27S"
topics:
  - agent memory
  - context management
  - open source
  - prompt caching
  - security
---

# China Just Open-Sourced Humanlike Memory for AI Agents (Tencent DB)

## One-sentence summary

Kai examines Tencent Cloud's MIT-licensed agent-memory plugin, which cuts tokens by folding session logs into a retrievable diagram and consolidating long-term memory into four human-like layers, but stresses that every published number is the vendor's, one SWE-bench row doesn't divide cleanly, and prompt-cache breakage (issue 120) may decide the real bill.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:13]** The motivating failure is compaction: agents are a memoryless model plus a loop replaying the transcript, so when the window fills, hours of context collapse into a paragraph and quality drops; Tencent's April GitHub release (10,000 stars in 4 months) claims pass rate 33%→50% with token use down 61% on the same benchmark.
- **[01:13–02:33]** Bigger windows don't fix this: Chroma's cited context-rot study across 18 frontier models found accuracy falling as input grew — some models 30–50% worse, with a 200K window degrading from around 50K — because attention is a fixed budget every token competes for.
- **[02:33–04:23]** The session-side idea writes full tool output to markdown files on disk and keeps only a Mermaid diagram with node IDs in context (capped at 20% of budget, compressing mildly at 50% full and aggressively at 85%), preserving a path back to raw evidence; on ByteDance's WideSearch (200 questions) tokens fell from 221M to about 86M.
- **[04:23–05:06]** Checking the arithmetic, the speaker finds the SWE-bench token columns divide to a 31.6% cut while the row prints 33.1% (the long-context row divides exactly), and notes harder benchmarks moved less: SWE-bench 58.4→64.2 on a third fewer tokens, long-document 44→47.
- **[05:06–06:28]** The long-term side mirrors Tulving's episodic/semantic split in four layers — L0 raw conversation, L1 atoms every five turns, L2 scenes, L3 persona rebuilt every 50 memories — read top-down; on PersonaMem it claims 48%→76%, stored locally in SQLite with no API key, installable into OpenClaw in one command.
- **[06:28–08:20]** Risks: a generated persona can silently go stale (worse than forgetting, since nothing visibly fails), retrieval misses are invisible, and no one outside Tencent has reproduced the results — the speaker notes rival vendors (Mem0, Zep) benchmark on different datasets with competing claims.
- **[08:20–09:58]** Issue 120 is unresolved: injecting changing memory at the prompt's front breaks provider prefix caching, potentially returning the savings; the repo is also open-core with a Tencent Cloud vector-database/managed-memory upsell, and v2's shared team memory creates a persistent prompt-injection surface across colleagues' agents.
- **[09:58–11:27]** Verdict: install it for an evening if you run long sessions, wait for independent reproduction for the proven version, and judge team use by the caching issue; the durable pattern is consolidation — keep a sketch in context, evidence on disk, and the road between them intact.

## Concepts

- Context rot and attention as a fixed budget
- Compaction vs consolidation
- Folded session diagrams with retrievable evidence nodes
- Episodic/semantic memory layers (L0–L3) and persona files
- Vendor-only benchmarks and checking the arithmetic
- Prompt-prefix caching vs injected memory
- Persistent/shared memory as a prompt-injection surface

## Relevance to the book

Directly supports the agent memory, context management, and prompt-injection/security discussion in Chapter 04, and practical stack evaluation in Chapter 05. All benchmark figures are Tencent's as reported by the speaker, with one arithmetic discrepancy he flags, and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_W3yHP9_jYNk.md`](transcripts/transcript_W3yHP9_jYNk.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
