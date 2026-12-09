---
video_id: "zIWxzkO1nak"
title: "DeepSeek Is Free Now but What’s the Catch?"
channel: "Kai"
speaker: null
published: 2026-10-24
url: "https://www.youtube.com/watch?v=zIWxzkO1nak"
duration: "PT20M0S"
topics:
  - inference economics
  - kv cache
  - open-weight models
  - api pricing
---

# DeepSeek Is Free Now but What’s the Catch?

## One-sentence summary

Kai argues that the viral claim that DeepSeek earns about $38 per GPU-hour, with very high margins, misreads the economics: the speaker's own arithmetic shows the revenue only reconciles if most input tokens are served from a KV cache rather than computed. He concludes that what DeepSeek kept private is the distributed cache system that makes that possible, and that a provider's cache hit rate and retention policy, rather than its list price, determine what an agent workload actually costs.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:51–01:39]** DeepSeek released V4.1 flash 1017 on October 17: a mixture-of-experts model with 552 billion total parameters, about 16 billion active per output token and about 8 billion per input token, a context of up to one million tokens, MIT-licensed weights, and unchanged pricing. Its search API launched at $0.75 per thousand requests, and the free built-in search ends November 1.
- **[01:39–03:42]** On October 20 DeepSeek open-sourced its production inference engine under Apache 2.0. A figure of $38 per GPU-hour in its documentation went viral. Renting a B300 costs about $3 to $18 an hour, SemiAnalysis's model put a GB300 at about $50 an hour in profit at 60% utilization, and The Information reported roughly $1 billion a year in revenue.
- **[03:42–04:31]** Checking the viral math: DeepSeek's own benchmark gives about 26,300 tokens per second per GPU, and 155 trillion tokens a day is about 1.8 billion per second, which would need about 68,000 GPUs running flat out. At $38 per GPU-hour that implies about $22.7 billion a year, roughly 23 times the $1 billion run rate.
- **[04:31–05:20]** Working backwards, $1 billion a year at $38 an hour corresponds to about 3,000 GPUs. The speaker concludes that most of the served tokens are not computed from scratch, which points to the KV cache.
- **[05:20–07:36]** Agent sessions resend the whole conversation each turn, so a cache hit lets the GPU reuse stored keys and values. DeepSeek's off-peak prices are 0.3 cents per million tokens for a cache hit and 15 cents for a miss, and output costs about 200 times a hit. The cache hit rate rose from 56.3% in DeepSeek's February 2025 paper to 96% now, which means computing about 4 input tokens per 100 instead of 44.
- **[07:36–10:28]** The model's cache footprint is 890 bytes per token, about a quarter of the previous flash model's, and the cache sits on roughly 100 pebibytes of SSD. Agent conversations are kept for 3 days and chat for 7. The speaker's check: about one output token per 100 served, 95 cache reads and four computed inputs, which gives roughly 2,500 GPUs and fits the billion-dollar figure. On revenue, cache reads bring in about 19%, computed input 40%, and output 41%.
- **[10:28–12:52]** DeepSeek released the model weights under MIT, the inference engine under Apache 2.0, GPU kernels, a Rust request library, and the 3FS file system. The README lists a KV cache system, prefill/decode splitting, and load balancing as "not included in this release." A 2025 post had cited the engine as tightly coupled to internal infrastructure, and the speaker notes the same wording now covers the cache. SemiAnalysis found the release supports only offline, single-turn inference, and vLLM matches its published benchmark numbers.
- **[12:52–15:33]** The speaker reads the release as a distribution strategy, since third-party hosts serve the same weights. About 40 OpenRouter providers list identical prices, yet they differ in cache retention: Fireworks caches per replica, DeepInfra offers guaranteed retention at extra cost, and DeepSeek shares storage across machines. Holding list prices fixed, a 96% hit rate costs about 1.8 cents per million input tokens, 80% about 6.5 cents, and 56.3% about 13.5 cents. One user's bill was $0.54 for 89.5 million tokens, against $13.42 if every token had missed.
- **[15:33–16:46]** Self-hosting the stack needs Blackwell or Ascend 950 hardware, with a minimum of 128 GPUs (64 for prefill and 64 for decode). Full weights are 510 GB, and the 4-bit community build is 501 GB. The cache budget is about 14.4 TB of SSD per GPU, and the software that routes requests to cached context across machines is not in the repository.
- **[17:26–18:14]** Caveats: the US Department of Homeland Security order covers DeepSeek products and third-party products built on them, which matters for federal work. Teams that cannot send data to a Chinese-operated API still have US-hosted options, and DeepInfra cut its price 51% on October 17. For long agentic coding, the speaker cites Claude Opus 5 ahead on ProgramBench (37.0 vs 29.1) and Terminal Bench 4.0 (51.8 vs 42.3), and warns that retries erase cheap tokens.

## Concepts

- Mixture of experts: total vs. active parameters per token
- KV cache: stored keys and values reused across turns
- Cache hit vs. cache miss pricing and effective cost per token
- Prefill vs. decode work in serving
- Cache retention and whether a hit survives landing on another machine
- Open weights vs. open inference stack
- Effective price per task vs. list price per million tokens

## Relevance to the book

Supports Chapter 02 on open-weight models, the MIT licensing, and the caution about benchmark claims in the speaker's coding comparison. The self-hosting requirements (GPU count, SSD budget, model file sizes) feed Chapter 03 on running a model and hardware sizing. The KV cache and per-turn context resending explain the cost of agent loops in Chapter 04, and the hit-rate analysis is a practical evaluation method for Chapter 05. Figures are the speaker's arithmetic on DeepSeek's and SemiAnalysis's published numbers and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_zIWxzkO1nak.md`](transcripts/transcript_zIWxzkO1nak.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
