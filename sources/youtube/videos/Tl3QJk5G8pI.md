---
video_id: "Tl3QJk5G8pI"
title: "How China Is Running AI Coding Costs Into the Ground"
channel: "Kai"
speaker: null
published: 2026-08-05
url: "https://www.youtube.com/watch?v=Tl3QJk5G8pI"
duration: "PT7M35S"
topics:
  - deepseek
  - sparse attention
  - inference cost
  - long context
  - ai coding
---

# How China Is Running AI Coding Costs Into the Ground

## One-sentence summary

Kai explains how DeepSeek V4's natively trained sparse attention — plus MoE, 4-bit weights, and speculative decoding — collapses the cost of long-context inference to a fraction of US frontier prices, forcing rivals to reprice, while warning that silent retrieval misses and overhead at short contexts limit where the cheap model should be trusted.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–00:44]** One developer pushed 2.1 billion tokens through DeepSeek V4 Flash in 12 days for $19.27; the same week it shipped (July 31), OpenAI cut its own API prices by 80%.
- **[00:44–01:32]** Standard attention scales quadratically — a million-token prompt means roughly half a trillion word-pair comparisons — and the KV cache at that length outgrows a top-end server GPU; providers pass this on, e.g. Gemini 3.1 Pro doubling input price past 200K tokens ($2 to $4 per million, output $12 to $18).
- **[01:32–02:10]** Most attention weight lands on a handful of earlier tokens, so sparse attention bets on predicting which ones matter; costly predictors or wrong picks (a silently missed definition) kill the bet, and bolting pruning onto a finished model failed because models trained seeing everything collapse when most of it is removed.
- **[02:10–02:57]** DeepSeek V4 runs three views at once: 4-token summaries that a cheap "lightning indexer" ranks, giving the top 512 the full attention treatment (compressed sparse attention); a second lane of 128-token summaries read in full every time (heavily compressed attention); and the most recent 128 tokens uncompressed.
- **[02:57–03:37]** DeepSeek's paper claims about a tenth of the attention math and 7% of the attention memory of its previous generation at a million tokens; the underlying Native Sparse Attention paper (February 2025) won a best paper award, and outside teams have rebuilt the design in major open-source serving engines.
- **[03:37–04:26]** V4 Flash carries 284 billion parameters with about 13 billion active per token (MoE), much of it in 4-bit, plus a small draft model for speculative decoding; pricing is $0.14 per million input tokens and $0.28 output, with cached input at a fraction of a cent.
- **[04:26–05:15]** A full million-token request costs about $0.14 on V4 Flash versus roughly $0.40 on GPT-5, $2 on Claude, and over $4 on Gemini 3.1 Pro by the speaker's figures; OpenAI's 80% cut landed the day before release and DeepSeek had already cut its Pro model 75% in May — prices are falling faster than hardware costs, under competitive pressure.
- **[05:15–05:41]** When the indexer misses, nothing crashes: the model answers fluently from what it saw and rarely admits ignorance, so workloads where the answer is spread across everything (totalling a 500-page bundle, finding every conflicting clause) can return confident wrong sums; compression also blurs exact strings, code IDs, and legal text.
- **[05:41–06:29]** Below roughly 10–20K tokens the sparse machinery is pure overhead (independent profiling found the previous generation slower than plain attention there), and on DeepSeek's own million-token retrieval tests Claude Opus still wins, holding accuracy to about 128K tokens before degrading.
- **[06:29–07:17]** At these prices long context stops being a luxury: keeping a repo, docs, and a week of logs attached over 100 turns drops from about a $200 habit to roughly $0.40, retrieval pipelines become a speed/accuracy tool rather than a cost necessity, and users stop rationing tokens — the $19 developer left experimental loops running because waste costs nothing.

## Concepts

- Quadratic attention cost and the KV cache
- Sparse attention trained natively versus post-hoc pruning
- Compressed sparse attention and heavily compressed attention
- Lightning indexer / top-k summary selection
- Mixture of experts, 4-bit weights, speculative decoding
- Silent failure modes of retrieval-by-attention
- Per-token pricing pressure and cost floors

## Relevance to the book

Supports Chapter 02's explanation of attention, MoE, and quantization in modern model design, and Chapter 05's cost engineering for coding agents — when long-context cheap inference changes stack design and where its failure modes argue for retrieval or a frontier model instead. Prices are the speaker's as of 2026-08-05 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_Tl3QJk5G8pI.md`](transcripts/transcript_Tl3QJk5G8pI.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
