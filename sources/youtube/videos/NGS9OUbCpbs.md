---
video_id: "NGS9OUbCpbs"
title: "PolyStrata Runs Qwen at 67 Tokens/s With 1M Context"
channel: "Kai"
speaker: null
published: 2026-11-27
url: "https://www.youtube.com/watch?v=NGS9OUbCpbs"
duration: "PT31M39S"
topics:
  - long-context
  - prompt-caching
  - local-inference
  - hardware-cost
  - sparse-attention
---

# PolyStrata Runs Qwen at 67 Tokens/s With 1M Context

## One-sentence summary

Kai argues that the headline 67 tokens/s is real but describes only the writing phase: reading a million-token prompt took about four minutes in every run he compares, and the headline result is a single run on an engine the fork did not write. He concludes the setup pays off only when one large document that cannot leave the machine is read once and queried many times on hardware the user already owns, and that cache handling decides whether that payoff happens.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:56–02:16]** The headline run: one RTX 5090 writing at 66.8 tokens/s after a prompt just over one million tokens (a Nov 3 pull request). Speed was 77.8 tokens/s at 250,000 tokens and 66.8 at one million, which Kai calls a 14% slowdown for four times the context (his arithmetic).
- **[03:16–06:47]** Setup and provenance: the card was capped at 450 W (default 575 W) for cabling reasons; the machine had a Ryzen 7 9800X3D and 192 GB of DDR5 (183 GB usable); the model was a five-bit file of about 158 GB, and the run was a single data point. The Polystrata fork's README says this model runs on the original Strata engine. Per the speaker, that engine's commit history is over 7,000 commits from its original author and just over 1,000 from the fork's developer, and it had already run a million-token test in early October.
- **[07:16–09:16]** Why generation is fast: 36 of 48 layers keep a compact running summary (about 118 MB in total); the other 12 use sparse attention, scoring chunks and reading about 2,000 tokens per word. That scoring pass still touches the whole context, which Kai ties to the 14% slowdown.
- **[09:16–11:54]** Reading is the cost. Prefill runs every layer over every token, and four runs measured 344 s, 310 s, 244 s and 243.5 s to the first word. The 256-token answer took under four seconds to write, so Kai says over 98% of the wait was reading.
- **[11:54–13:16]** Conflicting numbers: the report's stated reading speed (about 3,000 tok/s) implies about 329 s, not the 243.5 s it logs. A second tester's run (about 4,100 tok/s, 244 s) matches the logged figure, which Kai takes as the reliable one. Back-to-back runs on the same machine differed by 4.4% (70.9 vs 74.0 tok/s), so he doubts a 6.7% speedup claim based on one run each.
- **[13:40–15:38]** The model's native trained context is 262,144 tokens; reaching one million uses YaRN with a stretch factor of four. Qwen's own docs warn that stretching can hurt shorter text, and the report's command shows no stretch setting, so Kai cannot tell whether one was applied.
- **[16:28–18:24]** Memory: at 12 to 13.7 KB per token, a million-token conversation costs about 13.4 GB live (14.4 GB saved to disk, per another tester). Peak memory was 121.5 GB, mostly the model file. Other testers ran the same test with 92 GB and 64 GB by using smaller files or shrinking a cache setting.
- **[18:24–19:40]** A smaller three-bit file reached 94 tok/s at half a million tokens on one tester's card, which Kai attributes to a higher expert-cache hit rate (96–98% against about 82% for the five-bit file). The only quality check on this machine was a 25-question quiz; the model got seven of ten law questions wrong, and Kai does not treat that as a real evaluation.
- **[20:21–21:59]** Caching is the payoff: a repeated half-million-token prompt answered in 36 ms with the first new word at about 1.2 s. A 132,000-token agent turn took 134.85 s cold and 2.18 s on the next turn. Saving a 14.4 GB session to SSD and reloading it took about 6 s, against about 4 minutes to re-read.
- **[21:59–24:06]** Three ways caches are lost by default: an 8 GB parking space against about 13.4 GB needed; a standard chat path that re-read up to 16,384 tokens per question (55 s extra on one slower card); and parallel sessions that each keep their own copy and can force full re-reads.
- **[24:06–27:50]** Cost (speaker's estimates): 20 questions a day on one document is about 81 minutes of reading without a pinned cache versus about 4 minutes with one. A hosted API is around $0.15 per million input tokens and $0.47 per million output, under $0.02 per million for cached input. A local cold read costs about half a cent of electricity but the hardware (about $4,800 for the card and $3,231 for the RAM at listed prices) would take about 55,000 cold reads to pay back.

## Concepts

- Prefill versus decode (reading the prompt versus writing the answer)
- Sparse attention and compressed running state in hybrid layers
- Context extension via YaRN and the stretch-factor trade-off
- KV cache memory versus model-file memory
- Prompt caching, cache eviction and pinned prefixes
- Expert caching and bit-width (five-bit versus three-bit files)
- Single-run benchmarks and measurement noise

## Relevance to the book

Chapter 03 (Running a Model) is the main home: hardware sizing shows that the model file, not the context, dominates RAM, and the caching settings decide real latency. Chapter 02 (Models) covers native versus extended context and the quantization trade-off. Chapter 04 (Agents and Harnesses) gets the point that agent turns and parallel sessions each pay their own prefill cost. Chapter 05 can use the single-run and quiz caveats as an evaluation lesson.

## Transcript

The full transcript is
[`transcripts/transcript_NGS9OUbCpbs.md`](transcripts/transcript_NGS9OUbCpbs.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
