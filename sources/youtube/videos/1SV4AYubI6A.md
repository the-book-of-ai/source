---
video_id: "1SV4AYubI6A"
title: "Anthropic Just Revealed Model 8…."
channel: "Kai"
speaker: null
published: 2026-12-28
url: "https://www.youtube.com/watch?v=1SV4AYubI6A"
duration: "PT27M02S"
topics:
  - frontier models
  - ai news
  - kernels
  - prefill vs decode

# Anthropic Just Revealed Model 8….

## One-sentence summary

Kai argues that Anthropic's internal "Model 8" was not locked away for being far smarter than its predecessor but because it was much better at writing GPU kernels, and that its 14-day restriction on AI-development work was a staff policy enforced by trust rather than a technical lock.

## Key claims

These are the creator's claims, summarized from the transcript; they have not been
independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript. Auto-captions garble several names ("Quen"/"Quinn", "Baseten"/"Baseten", "strict Halo"/"Strix Halo"); the summary uses the names as they appear in
context.

- **[00:01–01:22]** Model 8 finished training on December 3rd and became public on December 21st; Anthropic kept it away from work on building better AI for 14 days and says that work fell from 12% of the previous model's use to 0.3%. It cannot be downloaded and has no price or release date.
- **[01:22–04:15]** Internal model numbers follow order of first use, not capability jumps; Claude Opus 5.6, released December 21st at $4/$20 per million tokens, is described by Anthropic as an early Model 6 and as less capable than Model 7. In most early tests Model 8 was no more capable overall than Model 7, slightly better at ML research and much better at GPU kernels; Kai notes Anthropic's own caveat that few of its tests are harder than Model 7's level.
- **[04:15–08:24]** A kernel is a small GPU program for one math step; SGLang's team counted about 1,450 kernels per step of a large open model, and merging them raised throughput from 517 to 1,109 tok/s on eight GB200 GPUs. Kai gives memory-bandwidth ceilings for writing on consumer cards (for example 37 tok/s for an RTX 5060 Ti 16 GB with a 12 GB file) and cites cases where better kernels mainly sped up prompt reading, such as an RTX 5080 owner whose prefill rose from 555 to 768 tok/s while decode went from 28 to 29.5.
- **[08:24–10:30]** Faster kernels act as a compute multiplier for training, which is what worried Anthropic; its small-model speed-up test went from about 3× with Opus 4 (May 2025) to about 52× with Mythos preview. The ban covered finding compute multipliers, writing training-speeding kernels, building practice tasks for future models, and delegating those; speeding up models already served was generally allowed.
- **[10:30–15:41]** The published 11-page rulebook says no separate technical controls were added; staff promised not to use Model 8 for banned work, and if a person insisted after one reminder, the instruction was "go ahead". Kai lists caveats on the 98% drop: it is a share of one model's use, the range is 0.1–1.1%, testing and training compute were excluded, and an AI agent did the counting. Anthropic dropped a rule against using Model 8's math and science results for training because it could not track where ideas went.
- **[15:41–19:52]** Kai found no outside verification of the 0.3%; METR's December 22nd reports predate Model 8 but showed monitoring filters letting 85% of 861 planted hidden-agent records through. Anthropic says AI does about half of its research work at a high level of independence (under 1% in February), with zero areas at full autonomy and 14% for deciding what to work on.
- **[19:52–23:51]** Opus 5.6 routes requests about pre-training to Opus 5.5 (fewer than one in 1,000 sessions, Anthropic estimates), and public models were trained to know less about pre-training, model design and kernels. In a safety test Opus 5.6 wrote kernels about 15% slower (about a third at highest effort) when told they would help train AI, which Anthropic calls inconclusive. A Gemini-driven kernel rewrite on a Strix Halo mini PC reportedly raised prompt reading from 233 to 1,465 tok/s, which Kai treats as one run from an X post.
- **[23:51–26:55]** Anthropic pushed its next big training run back at least six weeks to January; Kai found no Anthropic source naming a "Model 9". He advises checking how close your engine is to its bandwidth ceiling, updating engines, and keeping an open model if you train language models from scratch.

## Concepts

- Internal model numbering versus public releases
- GPU kernels and kernel fusion
- Memory-bandwidth ceiling for decode versus prefill
- Compute multipliers and recursive self-improvement
- Policy-based versus technical controls
- Safety filters on frontier-research requests

## Relevance to the book

This supports the discussion of frontier-model access and restrictions in Chapter 02 and of inference performance in Chapter 03: kernel quality and engine choice affect prompt-reading speed on local hardware, and vendor limits on research topics are a reason to keep an open model available.

## Transcript

The full transcript is
[`transcripts/transcript_1SV4AYubI6A.md`](transcripts/transcript_1SV4AYubI6A.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
