---
video_id: "TPo53fFYwYY"
title: "Qwen 4 27b: What to Expect from the next local LLM King?"
channel: "Kai"
speaker: null
published: 2026-11-11
url: "https://www.youtube.com/watch?v=TPo53fFYwYY"
duration: "PT24M26S"
topics:
  - model releases
  - hardware planning
  - reasoning effort
  - open-weight licensing
---

# Qwen 4 27b: What to Expect from the next local LLM King?

## One-sentence summary

Kai argues that Qwen 4 27B should not drive a GPU purchase yet: the viral early results came from an unattributed test endpoint that changed daily, and the official record consists of a conference slide, a priority claim, and kernel code that never ran end to end. Based on that code's dimensions, he expects a 4-bit file of about 16–17 GB that runs on existing 24 GB cards, with sparse attention helping long contexts; shorter thinking is the least certain expectation. He recommends setting reasoning effort and context length deliberately now and timing real tasks end to end.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:54–03:12]** A GameField benchmark creator reported Qwen 4 27B at 44.6 vs 47.2 for Claude Opus 5.5, about 2.6 points lower at roughly $0.16 per run vs $2.60. Other testers reported fewer tokens and faster builds.
- **[03:12–04:51]** The speaker says the tested endpoint was a Qwen test build updated daily, so the model tested on one day differed from the next, and its size was never stated. A later Qwen 4 Max preview scored lower. One reported file size (35 GB) was about 6 GB larger than an 8-bit 27B should be.
- **[04:51–06:59]** The official record: a September 22 Alibaba press release (in training, no sizes or timeline); a conference slide listing Max, Plus, Flash and 27B; a late-October Qwen Code commit assigning Qwen 4 IDs a 1M-token context but listing no 27B; and an October 23 Intel pull request naming "Qwen 4 27B dense," since archived, with one component never run end to end.
- **[07:39–08:45]** The speaker argues the right comparison is the 27B already in use, not Opus. Qwen 3.8 27B scores 20 on Artificial Analysis' index, but produced 128M output tokens (median for its size: 77.7M) and took 39.6 minutes per task vs 13.6 for comparable models.
- **[08:45–10:17]** Decoding reads every weight per token. A 16.46 GB file on an RTX 3090 (936 GB/s) gives a ceiling near 57 tokens/s. Reasoning adds up to 15,000 tokens per answer on a science benchmark, about 4.4 minutes at that ceiling, per a fine-tuning team's measurement.
- **[10:17–12:17]** The reasoning-level default is "X high." On Artificial Analysis, X high scored 20 at 39.6 minutes per task, and low scored 16 at 26.6 minutes: four points for about 49% more time. The same October commit gives Qwen 4 the same three levels with X high as default.
- **[12:17–13:48]** Highest-confidence expectation: the same hardware. Intel's code lists a 5,120 width (matching the current 27B) and the same attention layout (24 query heads, 4 KV heads), so the 4-bit file should be about 16–17 GB. The speaker advises against buying GPUs on this prediction, citing rising prices (Tesla P100 $80 to $180; RTX 5060 Ti 16 GB $569 to about $770).
- **[13:48–15:36]** Second expectation: sparse attention. At 128K tokens the KV cache is about 8 GB at full precision, and rereading it drops a 3090's ceiling from about 57 to 45 tokens/s with 8-bit cache. Qwen 4's sparse attention reads a 2,048-token budget per word, keeping speed near the ceiling, but the speaker stresses it saves reads, not memory.
- **[15:36–16:24]** Least certain expectation: shorter thinking. A fine-tune called "Swift 1.5" cut average science-benchmark answers from about 15,000 to 8,700 tokens (42%) with a slightly higher score. The speaker notes no one outside Alibaba has measured thinking length on a confirmed 27B.
- **[16:24–18:47]** Qwen 3.8 Flash Next (about 125B total, 6B active per token) runs 2-bit weights via Strata on a 12 GB GPU with 64 GB of RAM at 93 tok/s at short context and 73 tok/s at 128K, per the speaker. The quality trade-off is real; the 27B stays the choice for 24 GB cards.
- **[18:47–20:36]** Launch-day pitfalls: LM Studio and Ollama depend on llama.cpp for new features (sparse attention, residual lanes); Ollama defaults to a 4,000-token context under 24 GB while agents need about 64,000; and fake "Qwen 4 27B" repositories exist. Verify the official model card and a verified Qwen account post before trusting a download.
- **[20:36–21:24]** License: Qwen 3.8 27B is Apache 2.0; Flash Next uses a separate Qwen community license; the open Qwen 3.8 Max uses a third custom license. No license has been announced for the new 27B.
- **[21:24–24:04]** The speaker's plan: keep running Qwen 3.8 27B, since settings should carry over; set reasoning level on purpose (medium for exploration, low for utilities, X high for hard bugs); raise the context window to at least 32,000; and time one real task end to end.

## Concepts

- Attribution and reproducibility of benchmark endpoints
- Memory-bound decoding and the bandwidth ceiling
- KV cache and sparse attention (saves reads, not memory)
- Reasoning effort levels and default thinking length
- Mixture-of-experts variants (Flash Next)
- Open-weight licenses (Apache 2.0 vs custom terms)
- Ollama default context window

## Relevance to the book

This source supports Chapter 02 (Models) on model families, open-weight availability and licensing, and why benchmark attribution matters. It supports Chapter 03 (Running a Model) on hardware sizing, VRAM budgets, KV-cache behavior and Ollama's defaults. It also informs Chapter 04 (Agents and Harnesses) on context defaults and token-heavy reasoning, and Chapter 05 (Building a Working Stack) on end-to-end timing as the evaluation method. Figures are the speaker's, from November 2026 sources, and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_TPo53fFYwYY.md`](transcripts/transcript_TPo53fFYwYY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
