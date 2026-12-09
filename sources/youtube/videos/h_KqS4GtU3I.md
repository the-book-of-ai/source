---
video_id: "h_KqS4GtU3I"
title: "How I Got Frontier Performance on 16GB VRAM (Qwen 3.8 27B)"
channel: "Kai"
speaker: null
published: 2026-10-18
url: "https://www.youtube.com/watch?v=h_KqS4GtU3I"
duration: "PT20M16S"
topics:
  - local inference
  - reasoning effort
  - quantization
  - context window
---

# How I Got Frontier Performance on 16GB VRAM (Qwen 3.8 27B)

## One-sentence summary

Kai argues that Qwen 3.8 27B's leaderboard results depend on running it at its highest reasoning-effort setting with a very large context, and that the popular 16 GB setups (medium effort, small context) give up much of that performance for speed. He recommends the Swift 1.5 retrained build, the default effort setting, and the largest context the card can hold, while treating effort as a dial for hard tasks. He also says the model still trails the current frontier by a wide margin.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–01:34]** On a 16 GB card the model runs at about 45 tokens/s but feels ordinary on real tasks. The speaker traces this to one configuration line that most guides change, which he says drops the model from frontier performance.
- **[01:34–03:54]** Qwen's model card puts the model against Claude Opus 4.6 Max: LiveCodeBench 90.3 vs 88.8, and SWE-Bench Pro 61.7 vs 53.4. Artificial Analysis gave Qwen 34 at its top setting vs about 32 for Opus 4.6 Max. The speaker says the quantized build is 11.77 GB, while the later Swift file is listed at 12.12 GB (not reconciled in the transcript).
- **[03:54–04:47]** Two circulating numbers are wrong per the speaker: an 86.6 Terminal Bench score (the model card shows 73.0; Opus 4.6 Max is 78.2) and a 52 on Artificial Analysis (from an older index version; the current score is 34). Current top model on the same index is Claude Opus 5.5 at 58.
- **[04:47–05:34]** Reasoning effort (low, medium, X high) is implemented as a line of text added to the prompt, not a token cap. X high adds validation instructions, low asks for brevity, and medium adds nothing. Omitting the setting defaults to X high.
- **[05:34–08:36]** Artificial Analysis ran four settings: X high 34 points (about 200M tokens across the suite), medium 28 (110M), low 26 (82M), thinking off 20. GPQA Diamond: X high 88.28%, medium 84.14%, low 84.04%. The speaker says the medium result has a six-point gap and is the setting most guides use.
- **[08:36–09:52]** The speaker's cost estimate: X high uses about 15,000 thinking tokens per GPQA question (roughly 5.5 minutes at 45.6 tokens/s) and about 52,000 tokens per Terminal Bench task (about 28 minutes at 31.3 tokens/s on one 5060 Ti).
- **[09:52–11:29]** Popular guides use medium, and one frontier video capped reasoning at 512 tokens, about 3% of the average need. On 16 GB the speaker estimates about 110K context at 8-bit KV cache and 128K at 4-bit, versus the 250K and 500K windows used in the benchmarks.
- **[12:33–14:10]** Swift 1.5 is Qwen 3.8 27B retrained to cut repetitive reasoning loops. On GPQA Diamond at X high, average thinking dropped from 15,014 to 8,717 tokens while the score rose from 88.28% to 88.59%. The model card's speed claims conflict (1.95× vs 9.18×, the latter from a single game demo). An independent coding test gave base Qwen 77.6% and Swift 75.7% at about half the time.
- **[14:42–15:22]** Counter-evidence: on about 5,000 tasks, low and X high tied at 89.3% while X high used about 7.5× the thinking tokens. Another benchmark found low and medium tied. A 23,000-prompt study found X high most accurate, mainly on harder tasks.
- **[16:13–17:31]** Recommended setup: Swift 1.5 IQ3 with multi-token prediction (UKSAI license, not Apache), default effort, iGPU for display, the largest context that fits, and MTP on. One RX 9070-class owner reported 43.7 tokens/s at 65K context and 37.4 at 131K.
- **[18:00–19:39]** The speaker says the model is about 24 points behind Claude Opus 5.5 on the same index and that long X high runs can burn 25 minutes before failing. Hosted Qwen 3.8 27B is listed at $2.20 per million output tokens, which he presents as the alternative for heavy agent work.

## Concepts

- Reasoning effort (test-time compute) as prompt text, not a token budget
- Artificial Analysis index and version drift
- KV cache and context size on 16 GB VRAM
- Multi-token prediction (MTP) for decode speed
- Efficient reasoning (Swift 1.5) vs accuracy trade-off
- Benchmark context length vs local context length

## Relevance to the book

This source supports Chapter 02 (Models) on reasoning models, benchmark scores, and how to read them. It also supports Chapter 03 (Running a Model) on VRAM limits, KV cache size, and speed settings for a 16 GB card. The speaker's point that the same weights can score very differently depending on configuration is a useful caution for the book's benchmark discussion.

## Transcript

The full transcript is
[`transcripts/transcript_h_KqS4GtU3I.md`](transcripts/transcript_h_KqS4GtU3I.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
