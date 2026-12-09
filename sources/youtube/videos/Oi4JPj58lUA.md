---
video_id: "Oi4JPj58lUA"
title: "Is it Possible to Run Any LLM in Jev Mode Using llama.cpp?"
channel: "Kai"
speaker: null
published: 2026-09-24
url: "https://www.youtube.com/watch?v=Oi4JPj58lUA"
duration: "PT14M19S"
topics:
  - llama.cpp
  - structured outputs
  - classification
  - calibration
  - local inference
---

# Is it Possible to Run Any LLM in Jev Mode Using llama.cpp?

## One-sentence summary

Kai shows that a two-commit llama.cpp fork genuinely replicates Jev's parallel constrained decoding speed at home, but argues the confidence score it returns is manufactured by masking and renormalization rather than calibrated, so the fork is only production-useful after measuring its confidence against your own labelled data — ideally as an escalation filter to a larger model.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:47]** Jev, from TypeSafe ($40M funding), returns structured labels with a confidence score in 70–500 ms; within hours of launch a Reddit post, a 306 ms home-GPU demo, and a two-hour rebuild each drew large attention, raising the question of whether the speed or the confidence score is the hard part to replicate.
- **[01:47–03:04]** Jev mode replaces token-by-token JSON generation with parallel constrained decoding: cache the prompt once, branch each candidate answer off that cache, evaluate all branches in one batched GPU decode, and return the highest-scoring path; the fork uses a llama.cpp memory-copy function and stores options sharing a first token as a tree that splits where they diverge.
- **[03:04–04:41]** On Mark Bartlett's 47-item regression, picking has a 298 ms base cost vs writing at 275 ms plus 26 ms per token, making picking 2.6x faster than compact JSON and 5.5x faster than JSON with a reasoning field — so the speed and structure are replicable tonight with llama.cpp.
- **[04:41–06:39]** The scores are not calibrated: forcing a choice discards probability mass on invalid tokens and renormalizes the rest, turning an internal 30% billing / 10% technical / 60% confused split into a reported 75% confidence; TypeSafe claims reinforcement learning for calibrated decisions makes its 0.9 mean correct nine times in ten, while one fork test item had all three fields wrong at 98% confidence or higher.
- **[06:39–08:56]** The score still carries signal — on the same 47 items, picking got 21 right vs 23 for writing, but wrong answers' lowest field probability averaged about 0.62 vs 0.8 for right ones — yet gating at 0.8 would escalate 29 of 47 items (62%) to the expensive model, keeping only 18 at 72% accuracy, and a 1.5B Qwen on an 8 GB M1 reportedly scored around 0.8 for everything, making it useless as a filter.
- **[08:56–09:43]** Even the paid product needs tuning: on Banking77, Jev scored 80% accuracy at 88% average confidence (eight points overconfident), and temperature scaling cut that error by about two-thirds.
- **[09:43–11:43]** "Any LLM" is misleading because architecture decides the speed: plain-attention models share the cache across 128 parallel sequences almost free, sliding-window models (Gemma 4 12B) need per-sequence window allocation (the fork's README suggests 12 branches on a 12 GB card), hybrid recurrent models lose the single batched decode, and MoE models copying expert weights over PCIe never got under a second; the benchmarked 27B model turned out to be a hybrid (48 linear-attention and 16 full layers) despite being described as dense.
- **[11:43–13:45]** Five practical traps: alternating schemas invalidates the single-prompt cache (4.5x slower in one test, so group requests by schema); branches cost memory (16 branches failed on a 24 GB card with 22 GB committed, falling back to three); fields cannot see each other's answers, so dependent fields lost to plain JSON generation on a 30-field schema; cold picking took about 2 seconds vs 1.25 for writing, so benchmarks need a warm cache; and confidence near 0.5 flipped between server sessions, so thresholds must be calibrated on a few hundred labelled examples of your own.
- **[13:45–14:19]** The fork may not even be needed: stock llama-server already returns token probabilities via `n_probs`/`logprobs`, and a packaged "not Jev" project reports a 23 ms median on a single yes/no field, while the fork's added value is batch decoding, multi-token labels, and probabilities normalized across the candidate set. The available transcript ends mid-discussion at this point.

## Concepts

- Parallel constrained decoding vs autoregressive generation
- Masked logits and renormalization
- Confidence calibration and temperature scaling
- Escalation pipelines gated on confidence
- KV-cache sharing across candidate branches
- How attention architecture (dense, sliding-window, hybrid, MoE) changes batching
- Schema-grouped request batching to preserve cache

## Relevance to the book

Strong support for Chapter 03's llama.cpp coverage and Chapter 05's evaluation practice: it is a worked example of measuring a confidence signal instead of trusting it, with concrete failure modes by model architecture. The headline speed and accuracy figures come from one 47-item third-party benchmark the speaker himself calls humbling, so treat them as illustrative rather than settled.

## Transcript

The full transcript is
[`transcripts/transcript_Oi4JPj58lUA.md`](transcripts/transcript_Oi4JPj58lUA.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
