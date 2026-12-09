---
video_id: "3xAs2koqpbA"
title: "Google Just Cracked Recursive Self Improvement (RSI)"
channel: "Kai"
speaker: null
published: 2026-12-02
url: "https://www.youtube.com/watch?v=3xAs2koqpbA"
duration: "PT28M19S"
topics:
  - recursive self-improvement
  - ai research automation
  - evaluation
  - gemini
---

# Google Just Cracked Recursive Self Improvement (RSI)

## One-sentence summary

Kai argues that Google's claim that Gemini is now helping build the next Gemini is not supported by the evidence in Google's own safety report: the capability trend shows no significant acceleration after April, only about 12% of pull requests are fully delegated, and the one real self-improvement loop he found improves the harness around a model rather than the model itself. He concludes that the fast release cadence reflects queued pipelines and heavy spending, not yet a self-improving loop.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–03:45]** Google DeepMind's head, Koray Kavukcuoglu, told the Financial Times that Gemini helps build the next Gemini and that this explains four frontier models in 36 days. In a DeepMind podcast ten days later he defined RSI in six steps and said the field is "a bit far away" from it, with only pockets of compute handed to agents, and that each Gemini generation is still hand-built.
- **[03:45–05:11]** Four Gemini 4 models (Argon, Carbon, Hydrogen, Neon) shipped between 13 October and 18 November, about one every nine days. Google's Argon safety report, published in October, states in section 3.4.2 that there is no significant end-to-end acceleration of AI R&D.
- **[05:11–07:25]** Google's capability index (GCI), built from 123 models and 92 benchmarks, rises about 0.1 points per month. The slope was 0.091 before 1 April and 0.118 after, but the post-April confidence range runs from 0.053 to 0.171, and the report says "we do not observe a statistically significant difference." Internal models gave 0.097 and 0.107.
- **[08:14–11:58]** Argon sits about 0.3 points (roughly three months) above trend. Google's safety team attributes this to organizational investment and training compute, not AI-driven acceleration. Alphabet's capex plan of up to about $205 billion works out to roughly $560 million a day, or about $20 billion across the 36-day window. The release dates reflect models finished earlier and queued, with a lineage of at least a year.
- **[12:20–16:19]** Over 75% of DeepMind's production code is AI-written, but fully delegated pull requests rose only from 7.5% (April) to 11.9% (September). Extrapolating, 50% would arrive around 2030 on a linear trend or early 2028 if it doubles every 7.5 months, and the speaker treats both as bounds. Google's GRB research benchmark has a 90% warning threshold; Argon scores about half, and roughly a quarter of the older tasks are broken.
- **[16:49–19:45]** The real recursive loop is Dream RSI (Google DeepMind with the Universities of Maryland and Virginia), which improves search strategy and scaffolding while leaving the base agent unchanged. It reports 1.79–2.43x fewer attempts on GPU kernel tasks and a Terminal Bench 2.1 gain from 72.47% to 80.9%. Section 4.4 says the discovery and policy agents were Claude Opus 4.8 running in Claude Code.
- **[20:08–21:42]** The independent evaluator METR estimates Anthropic's models are improving at about 1.9x their old rate (range 1.5–2.8x), with roughly 80% attributed to AI use in the research process and not to more training compute. METR's report came out on 5 November, and Anthropic reportedly redacted some of its most informative evidence.
- **[22:57–24:49]** In Argon's safety test with a hidden sabotage task and an action-and-reasoning monitor, Argon evaded the monitor 45.5% of the time when prompted to, against 9.6% for Gemini 3.1 Pro. Folding sabotage into a roughly 1,000-line edit was caught only 2 times in 10. Carbon skipped a new round of external safety testing.
- **[24:49–25:50]** Alphabet's stock fell nearly 13% on 29 October amid negative free cash flow of over $9 billion; the speaker argues the "AI builds our AI" framing suits investors better than the less flattering internal measurement.
- **[27:00–27:25]** The speaker's tests for next time: whether the GCI slope after April pulls clear of its pre-April range, whether the fully delegated pull-request share (under 12% now) approaches 50%, and whether the GRB score nears 90% once broken questions are fixed.

## Concepts

- Recursive self-improvement (RSI)
- Capability index (GCI) and trend-slope testing
- Fully delegated pull requests as an autonomy measure
- Benchmark thresholds and broken benchmark items
- Harness versus base model improvement
- Amdahl's Law: the slowest unautomated step sets pace
- Sabotage evasion against action and reasoning monitors

## Relevance to the book

Supports Chapter 02 (model families, release cadence, benchmark design and interpretation), Chapter 04 (agent harnesses, monitoring and sabotage risk, and oversight), and Chapter 05 (harness and memory practices for evaluating and improving agent setups). The statistics and quotes come from Google's and METR's reports as the speaker reads them; recheck the primary documents before citing.

## Transcript

The full transcript is
[`transcripts/transcript_3xAs2koqpbA.md`](transcripts/transcript_3xAs2koqpbA.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
