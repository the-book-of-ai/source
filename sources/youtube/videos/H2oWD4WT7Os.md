---
video_id: "H2oWD4WT7Os"
title: "Qwen 3.8 27B + DFlash2: 140 Token/Sec?"
channel: "Kai"
speaker: null
published: 2026-08-22
url: "https://www.youtube.com/watch?v=H2oWD4WT7Os"
duration: "PT15M38S"
topics:
  - speculative decoding
  - local inference
  - llama.cpp
  - benchmarks
  - quantization
---

# Qwen 3.8 27B + DFlash2: 140 Token/Sec?

## One-sentence summary

Kai argues the viral "140 tok/s, 3x faster" claim for DFlash 2 on Qwen 3.8 27B compares against a no-speculation baseline nobody runs; against the model's built-in MTP drafter the real gain is about 23% (roughly 10% on 24 GB cards per owner reports), evaporating at high concurrency but becoming dramatic on retrieval and code-edit workloads where outputs mirror the context.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:03–01:31]** In the cited Reddit table, DFlash 2's 140.6 tok/s is measured against 47.4 tok/s with no speculation, while the same table shows 114.7 tok/s from MTP, the multi-token-prediction drafter already shipped inside Qwen 3.8 27B — so the honest upgrade is about 23%, not 3x.
- **[01:31–02:57]** Speculative decoding uses a small drafter to propose several tokens that the large model verifies in one pass; wrong guesses cost only time, never quality, because the large model checks everything.
- **[03:25–05:07]** The Reddit numbers are self-reported by one person on a rented RTX 6000 who discloses ties to a team selling local-model quants and an app; owner reports in the comments (RTX 5090, 3090, 7900 XTX, Apple Silicon) converge on roughly MTP parity — about 10% on a 24 GB card — paid for in VRAM and context window, including a 1.1 GB drafter download.
- **[05:07–05:40]** The vendor's own model card repeats the pattern on an H200: 68.9 tok/s autoregressive, 178.5 with MTP, 236.1 with DFlash 2 — advertised as 3.43x against the first number, but 1.32x against the MTP configuration people actually run.
- **[05:40–08:39]** DFlash 2 improves on DFlash 1's block-diffusion drafting (eight tokens filled in parallel, each chosen independently and often jointly incoherent) by keeping the top 16 candidates per position and choosing one coherent path through them with low-rank bilinear attention over adjacent pairs — 2M extra parameters and 0.6% latency for about a third of a token more accepted per pass, versus DSpark's correction module at roughly 40x the parameters and 16x the latency for less gain; added depthwise convolutions fix self-attention collapse in late drafter layers, letting a 5-layer drafter nearly match a 15-layer one.
- **[08:39–09:56]** At 32 concurrent users the advantage disappears: DFlash 2 reaches only 1.01x autoregressive throughput (1,525 vs 1,507 tok/s), while MTP and DSpark fall below it (0.77x, 0.74x), because speculative decoding spends spare compute that saturated servers do not have — making it a single-user, local-inference technique.
- **[09:56–11:12]** One RTX 3090 owner tuning for a week reached about 381 tok/s only when the model reproduces its own context (quoting documents, applying code edits; 15 of 16 draft tokens accepted, +53%), versus about 133 tok/s on ordinary chat and roughly half of MTP elsewhere with twice the time to first token; the vendor also discloses a perfect-selector ceiling of 6.79 accepted tokens per pass versus its 4.27.
- **[11:12–12:42]** Nothing running DFlash 2 is in a tagged release: vLLM and llama.cpp (PR 27342) need unmerged branches, Ollama is an open issue, and the Apple path uses a prebuilt fork capped at block size five instead of eight; one long-context benchmark table was publicly retracted after being measured in a batch mode that ran no speculative decoding at all.
- **[12:42–14:51]** The speaker, who discloses he has not run DFlash 2 himself, advises 24 GB card owners to wait for tagged releases, branch-builders with retrieval/RAG or code-edit workloads to try it now, and everyone to first check that MTP is enabled — the 114.7 vs 47.4 (or 178.5 vs 68.9) gap is the upgrade most people are actually missing.

## Concepts

- Speculative decoding and draft verification
- Multi-token prediction (MTP) as a built-in drafter
- Block-diffusion drafting and candidate selection ("choosing is cheaper than predicting")
- Acceptance length per verification pass
- Baseline selection in benchmark headlines
- Concurrency and spare-compute economics
- Context-reproduction workloads (RAG, code edits)

## Relevance to the book

Core material for Chapter 03's local-inference optimization (llama.cpp, MTP, speculative decoding, VRAM/context trade-offs) and Chapter 05's benchmark-reading discipline. Every figure is third-party and self-reported as of 2026-08-22, one table already retracted, so numbers must be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_H2oWD4WT7Os.md`](transcripts/transcript_H2oWD4WT7Os.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
