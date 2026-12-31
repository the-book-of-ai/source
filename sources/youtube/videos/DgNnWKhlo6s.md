---
video_id: "DgNnWKhlo6s"
title: "Is Qwen4 35B Still The Best Local AI?"
channel: "Kai"
speaker: null
published: 2026-12-24
url: "https://www.youtube.com/watch?v=DgNnWKhlo6s"
duration: "PT28M46S"
topics:
  - local inference
  - benchmarks
  - coding models
  - hardware sizing

# Is Qwen4 35B Still The Best Local AI?

## One-sentence summary

Comparing Qwen 4 35B with Meta's Muse Glimmer 1.5 across 23 head-to-head tests, Kai finds Glimmer usually wins on automatically checked coding work while Qwen is faster per token, so which finishes first depends on job length, and the better choice depends mainly on available VRAM.

## Key claims

These are the creator's claims, summarized from the transcript; they have not been
independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript. Auto-captions garble several names ("Quinn"/"Cuen"/"Quen", "Stricks Halo"); the summary uses the names as they appear in
context.

- **[00:01–01:46]** Different comparisons crowned different winners. Of 23 head-to-heads Kai collected, Glimmer had the better result in 10 and Qwen in six, with the rest level, split or speed-only.
- **[01:46–02:59]** The home model is Qwen 4 35B A3B; Muse Glimmer 1.5 came out December 18th, and the older August Glimmer scores 6 where 1.5 scores 31. Qwen is MoE with about 3B active weights, Glimmer is dense with 30B; Unsloth 4-bit files are about 36 GB for Qwen (including a lookup table that can stay on SSD) and 15.7 GB for Glimmer. Both take text, images and video, handle around a million tokens, and are Apache 2.0.
- **[02:59–05:09]** Artificial Analysis gives Glimmer 31 and Qwen 24. Hugging Face's board with Unsloth 4-bit files: Glimmer fixed 75 of 113 coding tasks, Qwen 62, with overlapping error bars. Of eight coding tests with automatic checks, Qwen won none, Glimmer five, three near ties; Qwen's wins were mostly visual or small-gap scored sets.
- **[05:09–09:53]** On Artificial Analysis agent tasks Glimmer takes about 17 minutes and Qwen 47, but on single requests Glimmer takes about five minutes and Qwen a bit over two. Home tests show the same split: long agent jobs favor Glimmer (34 vs 106 minutes on two RTX 5060 Ti cards), short builds favor Qwen (five builds in 5:41 vs 33 minutes on two Tesla P100s). Kai attributes this to each model not knowing when to stop in opposite places, and notes Qwen logged 102 early stops across 125 tickets in one software-factory setup.
- **[09:53–14:08]** Kai proposes dividing Qwen's tok/s by Glimmer's: around two or lower favors Glimmer on long jobs, four or higher favors Qwen. Drafters matter: on an RTX 4090 Glimmer went from 50 to about 112 tok/s with its drafter while Qwen went from 135 to 186. Qwen reads prompts faster almost everywhere.
- **[14:08–18:04]** Defaults differ: Glimmer starts at x-high effort, Qwen at high; Qwen at x-high passes just under 22% of a terminal test versus about 11% at high. Lowering Glimmer from high to low nearly closed a time gap on French prompts. When spilling to RAM, dense Glimmer loses speed faster; Magnitude's 3-bit Glimmer held up on 16 GB, but one uncensored 2-bit file fixed zero tasks. On 8 GB, Qwen ran about 31 tok/s and 2-bit Glimmer seven.
- **[18:04–20:49]** Visual comparisons disagree, so Kai leans Qwen for visual iteration because it is fast enough to retry. One channel found four of five Glimmer apps failing in real use despite passing the model's own 130 tests.
- **[20:16–24:25]** Without search, Glimmer fabricates more (about a third vs a fifth when wrong); Glimmer does better in non-English languages (Meta: about 75% vs 46%). A viewer's accounting-error test: Glimmer missed none of 400 errors, Qwen 21. Glimmer returned clean JSON five of five times, Qwen once. Switching Hugging Face's agent from Terminus 2 to Pi cut Qwen's tokens per task by 78% (about 522,000 to 114,000) with the score going from 60 to 62 fixed.
- **[24:25–28:19]** Hosted, Qwen costs about 69 cents per agent task versus $2.77 for Glimmer. By VRAM: 8 and 12 GB keep Qwen; 16 GB keep Qwen plus 3-bit Glimmer for hard coding; 24 GB coding agents switch to Glimmer; 32 GB keep both. If Qwen loops, change the agent first.

## Concepts

- Dense versus mixture-of-experts models
- Automatically checked versus judged evaluations
- Tokens written versus tokens per second
- Speculative decoding drafters
- Reasoning effort defaults
- Agent harness choice and token usage
- VRAM fit and spilling to system RAM

## Relevance to the book

This supports model selection in Chapter 02 and runtime configuration in Chapter 03 and Chapter 04: benchmark winners depend on job length, effort defaults and the agent harness, and VRAM determines whether a dense model is practical.

## Transcript

The full transcript is
[`transcripts/transcript_DgNnWKhlo6s.md`](transcripts/transcript_DgNnWKhlo6s.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
