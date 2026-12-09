---
video_id: "L7noXCBSObc"
title: "Qwen 3.8 27B Just Hit 200 Token/s on Mac M5 (Lithos Metal)"
channel: "Kai"
speaker: null
published: 2026-10-16
url: "https://www.youtube.com/watch?v=L7noXCBSObc"
duration: "PT19M46S"
topics:
  - speculative decoding
  - local inference
  - apple silicon
  - benchmark claims
  - prefill vs decode
---

# Qwen 3.8 27B Just Hit 200 Token/s on Mac M5 (Lithos Metal)

## One-sentence summary

Kai dissects Lithos Metal's 200 tok/s headline for Qwen 3.8 27B on an M5 Max and shows it is a projection assuming six accepted draft tokens, while an end-to-end study measured about 80 tok/s and real head-to-head tests give roughly 59 tok/s on code but only 34 tok/s on English. He recommends it mainly for single-request coding on the 40-core M5 Max, and advises judging any speed headline by what was counted, what text was written, and whole-task time including prefill.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:33–02:48]** The bandwidth ceiling is arithmetic: a 4-bit 27B model reads about 16 GB per token, so an M5 Max (40-core, 614 GB/s) tops out near 38 tok/s and a measured plain run hit 30.5 tok/s; the 32-core M5 Max (460 GB/s) and plain M5 (153 GB/s) have far lower ceilings.
- **[03:38–04:57]** Speculative decoding uses a 1.1 GB DSpark draft model to guess seven tokens that Qwen verifies in one weight read (eight rows per trip); wrong first guesses cost drafting time, and the speaker cites DeepSeek's own servers gaining 60–85% per user, while Lithos's mega kernels only approach the 38 tok/s ceiling and cannot break it alone.
- **[05:45–07:07]** Lithos's README discloses 168 tok/s at 128-token context and 127 at 32k as target compute projections assuming six accepted tokens per eight-token pass and excluding drafting, acceptance checking, and rewind — not measured end-to-end rates; the blog headline's 200 cites no context, prompt, or acceptance rate, and the 1.8–2x chart over MLX/Ollama mixes measurement scopes its own study says are not directly comparable.
- **[07:07–08:44]** In the repo's October 3 study (four prompts, about 150 draft-check rounds), the drafter averaged 2.5 accepted guesses per round, giving about 80 tok/s end-to-end — double the hardware ceiling, but the whole 80-to-200 gap is the acceptance rate.
- **[09:12–10:41]** Successive headlines measure different things: 30.5 tok/s plain decoding, DFlash at 70, Splash at 144 (one M5 Pro owner reported 50–60 on code), MLTF's 200+ as four concurrent requests summed (70 for one user), and 381 tok/s on an RTX 3090 when copying a 25,000-token document back (about 133 on ordinary chat).
- **[10:41–12:40]** Predictability splits results: on a 40-core M5 Max, Lithos beat OMLX on code (59 vs 55 tok/s; 49 vs 39 at 32k context) but lost on English (34 vs 38), and on an untuned M4 Pro fallback, drafting made English slower — 2 tok/s with drafting versus 7 without.
- **[12:40–14:52]** For agents, prefill dominates: one replayed session read about 196,000 tokens and wrote 31,000 (6:1), and Lithos's measured prefill of about 374 tok/s versus OMLX's 948 makes a full session roughly 18 minutes versus 13 despite faster writing; merged but unshipped fixes would bring reading roughly in line.
- **[14:52–17:30]** Support is narrow: fully tuned kernels exist only for the 40-core M5 Max, other chips get an unmeasured fallback (an M6 Mini's ceiling is roughly 10 tok/s before drafting), it serves one generation at a time (a second request gets a 429), a Qwen Code request-format bug caused 400 errors, drafted output reportedly drifted from plain output at temperature zero on an experimental backend, and the 11-day-old repo had 35 open issues/PRs.
- **[18:17–19:12]** The speaker's closing test for any headline is three questions — what was counted (peak, average, multi-user sum, or projection), what was written (code, English, math, or copied text), and whole-task minutes — plus turning Qwen's thinking effort down, since one owner measured extra-high effort at 5.5x the tokens of thinking off.

## Concepts

- Memory-bandwidth ceiling for decode
- Speculative decoding and acceptance rate
- Projection vs measured end-to-end throughput
- Peak, summed, and copy-task tokens-per-second
- Code vs prose predictability for draft models
- Prefill vs decode in agent sessions
- Per-chip kernel tuning and fallback backends

## Relevance to the book

Supports Chapter 03's local-inference guidance on Apple silicon: compute the bandwidth ceiling first, treat speculative-decoding headlines as acceptance-rate projections, and benchmark whole agent tasks including prefill. It also supports Chapter 02's model/engine evaluation advice and Chapter 04's point that agent sessions read far more tokens than they write, so decode speed alone misranks engines.

## Transcript

The full transcript is
[`transcripts/transcript_L7noXCBSObc.md`](transcripts/transcript_L7noXCBSObc.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
