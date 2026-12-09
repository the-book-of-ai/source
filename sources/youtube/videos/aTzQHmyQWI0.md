---
video_id: "aTzQHmyQWI0"
title: "We Just Got Looped Qwen 3.8 Flash Next!"
channel: "Kai"
speaker: null
published: 2026-12-05
url: "https://www.youtube.com/watch?v=aTzQHmyQWI0"
duration: "PT28M38S"
topics:
  - reasoning models
  - recurrent depth
  - local inference
  - benchmarks
  - reasoning effort
---

# We Just Got Looped Qwen 3.8 Flash Next!

## One-sentence summary

Kai examines a 268 MB looped adapter for Qwen 3.8 Flash Next that cuts thinking tokens by about a third. He concludes that its gains come mainly from finishing within a token cap, that it slows every token, and that the free reasoning-effort setting or the retrained Swift 1.5 are often better first options.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:19–04:11]** The adapter's author reports LiveCodeBench v6 rising from 77.7% to 85.7%, GPQA Diamond unchanged at 37% fewer tokens, and total thinking tokens down 34% across 731 problems.
- **[04:11–06:09]** The adapter runs layers 16–31 a second time (64 layer visits instead of 48) with about 70M added parameters, trained by distillation and then RL that scored capped answers as zero; base weights are untouched.
- **[07:39–08:51]** In the raw results, 17 of the 18 coding gains were problems where the stock model hit the 64K cap. On problems both finished, accuracy is a tie, but looped answers are about 68% shorter.
- **[08:51–10:28]** The loop costs about 31% of decode speed (132.6 to ~91 tok/s on an RTX 3090), so a 34% token cut barely breaks even on wall-clock time; other cards show a similar ratio.
- **[11:14–15:13]** Every chart compares against the default xhigh effort. Setting reasoning effort to medium cut tokens by 47–76% at full speed for a 2-task or 3.4-point accuracy cost in community tests.
- **[15:13–18:14]** Swift 1.5, a retrained Flash Next, cuts tokens by 45–56% with almost no accuracy loss and no speed tax, but it is an ~84 GB download and cannot be combined with the loop.
- **[18:38–20:15]** The loop's real niche is tight token caps on hard problems: at a 32,768-token cap, coding solves rise from 61% to 73% in the author's data.
- **[20:15–22:23]** Costs: slower prefill, about a third more KV cache per token, worse results on short no-thinking tasks, and it currently runs only on an unmerged Strata fork with batching disabled.
- **[22:49–24:06]** Gaps in the data: no tests combining the loop with lower effort, no full accuracy runs on 16 GB cards, and inconsistent sampling settings between reports.
- **[24:06–25:27]** Qwen 4 35B ships with more concise thinking and a lower default effort, addressing the same problem at the source.
- **[26:47–28:23]** Before installing, count how many recent prompts ended with finish_reason length; if few did, try medium effort first.

## Concepts

- Recurrent depth / looped transformers
- Reasoning effort settings
- Token caps and finish_reason length
- Decode speed vs tokens written
- Adapters on frozen weights
- Distillation followed by RL with verifiable rewards

## Relevance to the book

Supports the reasoning-model and inference-tuning material in Chapter 02 and Chapter 03 (reasoning effort, token budgets, adapters), and the measurement habits in Chapter 05 (time end to end, check finish reasons). The benchmark figures are from the adapter author and community posts and use small samples, which the speaker stresses.

## Transcript

The full transcript is
[`transcripts/transcript_aTzQHmyQWI0.md`](transcripts/transcript_aTzQHmyQWI0.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
