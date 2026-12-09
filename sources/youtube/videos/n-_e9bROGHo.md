---
video_id: "n-_e9bROGHo"
title: "DeepSeek Just Shrunk the KV Cache 437×"
channel: "Kai"
speaker: null
published: 2026-09-20
url: "https://www.youtube.com/watch?v=n-_e9bROGHo"
duration: "PT15M20S"
topics:
  - kv cache
  - deepseek
  - long-context inference
  - inference serving
---

# DeepSeek Just Shrunk the KV Cache 437×

## One-sentence summary

Kai rebuilds DeepSeek's claimed 437× KV-cache reduction and argues the headline compares unlike models: the more useful figures are 256× the context in 41% less total cache memory than V1, roughly 4× versus V4 Flash, and a serving design that favours many concurrent long-context users over a solo local run.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:39–03:16]** The 437× ratio is arithmetically reproducible: DeepSeek V1 (95 layers, eight KV heads, 128 dimensions, BF16) needs 389,120 bytes per token, divided by V4.1 Flash's 890 bytes gives 437.2 — but this compares a 2023 dense model with a 4,096-token window against a 2026 sparse MoE model with a 1-million-token window.
- **[03:16–05:19]** Four stacked cuts reach 890 bytes: only four of 40 layers (2, 8, 14 and 20) own a cache while the rest borrow keys, the generation side reuses projected prefill keys, adjacent token pairs are compressed two-to-one, and what remains is stored at 4 bits with a shared 8-bit scale across every 16 channels.
- **[05:19–07:18]** Filled completely, V1's cache is 1.59 GB at 4,096 tokens versus V4.1 Flash's 0.93 GB at 1,048,576 tokens — 256× the context in 41% less memory. Against the predecessor V4 Flash, the speaker cites about a quarter of the HBM and an eighth of the persistent cache copy, i.e. roughly 4×, not 437×.
- **[07:18–09:08]** On an eight-H200 node (1,128 GB, about 313 GB of weights, about 815 GB free) the speaker estimates about 915 concurrent users each holding a full million-token context, versus about 40 for DeepSeek V3 — presented as a ceiling that ignores activation memory, fragmentation and indexer state, and as the arithmetic behind very cheap cached tokens.
- **[09:08–10:49]** At concurrency one the same design performs badly: a developer streaming weights from SSD on a 16 GB Mac mini reportedly measured 23 seconds per token and 108 seconds to first token. The experts already ship at 4 bits, the download is about 475 GB, and even pushing everything to 4 bits leaves about 385 GB, so the speaker says only a 512 GB M5 Ultra Mac Studio could hold it.
- **[10:49–12:36]** DeepSeek's stated limitations include sparse-attention selection errors (entries missing from layer 20's pool of 2,048 blocks cannot be recovered above it) and approximate, non-deterministic bounded replay. Artificial Analysis reportedly clocked 208 output tok/s but 250 million tokens burned against a 140-million median, with output at 60 cents per million tokens, so verbose output needs watching.
- **[12:36–14:14]** The speaker argues the bottleneck moved rather than shrank: the cache no longer grows with users, but the full parameter count must stay resident, which is why the model suits high-concurrency shared infrastructure and punishes solo laptop use.
- **[14:14–15:00]** As a correction to other coverage, the speaker says V4 Pro was not retired — V4 Flash and V4 Flash Vision XP were — and that DeepSeek reversed the announced Pro cutover after developer pushback, leaving V4 Pro listed on its own rates.

## Concepts

- KV cache size per token vs at maximum context
- Compressed sparse attention and borrowed keys
- Prefill vs generation layers
- Cache quantization at 4 bits
- Concurrent sessions as the binding serving constraint
- Cached-input vs output-token pricing
- Reading the denominator of a headline ratio

## Relevance to the book

Supports Chapter 02's treatment of model architecture and long-context claims, and Chapter 03's local-versus-hosted inference sizing: the same cache design that enables cheap high-concurrency serving makes single-user local runs impractical. The serving arithmetic is the speaker's estimate and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_n-_e9bROGHo.md`](transcripts/transcript_n-_e9bROGHo.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
