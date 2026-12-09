---
video_id: "ozyazf9xKP4"
title: "Best Local Coding Model Right Now in 2026 (My Top 3 Picks)"
channel: "Kai"
speaker: null
published: 2026-07-17
url: "https://www.youtube.com/watch?v=ozyazf9xKP4"
duration: "PT8M16S"
topics:
  - local coding models
  - quantization
  - vram
  - model routing
  - open-weight models
---

# Best Local Coding Model Right Now in 2026 (My Top 3 Picks)

## One-sentence summary

Kai argues that local coding leaderboards measure the wrong thing — the top open-weight model needs about 304 GB even at a one-bit quant and cannot run at home — so the best local model is the one that fits your VRAM, which for most people is Qwen 3 Coder Next, ideally in a routed setup where a small local model does private bulk work and a cloud model handles the hard 10%.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–00:58]** Kimi K2.7 sits near the top of open-weight coding charts, yet the smallest working version the speaker cites still needs about 304 GB of memory against a typical 24 GB graphics card, so the chart-topping model cannot run in a home setup at all.
- **[00:58–02:13]** VRAM is the deciding constraint: at full quality a model needs roughly 2 GB per billion parameters (GLM-5.2 at about 753B would want around 1.5 TB), and good 4-bit quantization drops that to about 0.5 GB per billion, putting a 30B model on one good card with room for the code.
- **[02:13–03:57]** Pick one is Qwen 3 Coder Next: an 80B mixture-of-experts model with about 3B active parameters, landing at 35–40 GB at 4-bit (a 24 GB card plus offload, or a 64 GB Mac), scoring about 58.7% on SWE-Bench Verified with a 256K context window and Apache 2.0 licensing; the tighter-budget sleeper is a 27B dense Qwen at about 22 GB whose vendor claims the speaker says to treat as marketing until run locally.
- **[03:57–04:47]** Pick two is DeepSeek V3.2, the reasoning specialist: around 70% on SWE-Bench Verified and strong on LiveCodeBench, which the speaker prefers because its contest problems postdate training cutoffs, but with 37B active parameters it needs layer offload to system RAM on a single 24 GB card and slows on long runs.
- **[04:47–05:35]** Pick three, Zhipu's GLM line (GLM-5 at about 72.8% on SWE-Bench Verified, GLM-5.2 topping SWE-Bench Pro), proves the opening point: the ranked model is a roughly 750B monster, and smaller distilled versions that fit at home are no longer the model that earned the ranking; the speaker also argues tokens per second, which leaderboards often omit, decides daily usability more than a couple of benchmark points.
- **[05:35–06:24]** The durable case for local is privacy and control — code never leaves the desk, no per-token bill or rate limit, no terms clause about training on your repo — which for private, air-gapped, or legally restricted codebases makes local the only option rather than the cheap one; the speaker notes cloud labs, hardware sellers, and benchmark posters all have something to sell.
- **[06:24–07:47]** The working pattern is routing, not picking one model: a small fast local model (a quantized Qwen, or Mistral's Devstral Small 24B for tool calling on one 24 GB card) grinds boilerplate and bulk edits privately, and a frontier cloud model is paid only for the hard judgment calls; by VRAM tier the speaker recommends the quantized Qwen models at 24 GB, a 20B-class model at 12–16 GB, 7–8B coders at 8 GB, and a large-unified-memory Mac with no discrete card.
- **[07:47–08:16]** The conclusion restates the split — small local model for private grunt work, one cloud key for the hard 10% — and the claim that the best local coding model is the one already running in your garage, not the one at the top of the chart.

## Concepts

- VRAM sizing: parameters to memory at full precision vs 4-bit quantization
- Mixture of experts: total vs active parameters
- Benchmark validity (post-cutoff contest problems vs gameable suites)
- Tokens per second as a usability metric
- Open weight vs actually runnable
- Local/cloud model routing by task difficulty
- Privacy and air-gapping as the real local-inference driver

## Relevance to the book

Core material for Chapter 02's model selection (benchmark caveats, MoE sizing, licensing) and Chapter 03's VRAM and quantization sizing rules, plus the routing pattern fits Chapter 04's agent cost discussion. Scores and memory figures are the speaker's and vendors' numbers as of the recording and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_ozyazf9xKP4.md`](transcripts/transcript_ozyazf9xKP4.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
