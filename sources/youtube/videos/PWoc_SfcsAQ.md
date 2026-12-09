---
video_id: "PWoc_SfcsAQ"
title: "Is This the End of NVIDIA's Memory Chip (NCM)"
channel: "Kai"
speaker: null
published: 2026-11-09
url: "https://www.youtube.com/watch?v=PWoc_SfcsAQ"
duration: "PT24M31S"
topics:
  - inference memory
  - kv cache
  - hbm
  - parallel decoding
  - agents
---

# Is This the End of NVIDIA's Memory Chip (NCM)

## One-sentence summary

Kai argues that the Stanford and Together AI "Next Concept Modeling" (NCM) paper, which writes 1,024 tokens in 32 passes, speeds up the writing step but leaves untouched the memory that AI servers mostly use to hold conversations (the KV cache). He concludes that NCM is real and interesting research for narrow tasks and single-user local use, but that the "end of Nvidia memory" headlines miss that agent workloads are dominated by cached context, which is a capacity problem.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–02:03]** Headlines say NCM can make Nvidia chips or HBM unnecessary because it writes 1,024 tokens in 32 passes instead of 1,024. Kai argues the paper supports a much narrower claim.
- **[02:03–03:51]** Token-by-token decoding is memory-bound: an H100 has about 989 TFLOPS at 16-bit but 3.35 TB/s of memory, so at about one operation per byte a single-user chat uses roughly a third of a percent of its compute. Kai cites SK Hynix saying its HBM is effectively sold out through 2029.
- **[03:51–06:14]** NCM generates coarse-to-fine, diffusion-like levels of learned "concept" codes, filling a whole level per pass. On hard Sudoku it solved 86.1% of puzzles versus 1% for a word-by-word model of the same size.
- **[06:14–09:04]** Memory does two jobs: feeding (bandwidth, which NCM reduces by cutting weight reads) and holding (capacity, which it does not touch). For a 27.8B-parameter Qwen model, Kai estimates about 28 GB of 8-bit weights and about 64 KB of KV cache per token, or 8.6 GB for one 128K-token conversation, so roughly 260 GB of a 288 GB Rubin's HBM is conversation state.
- **[09:04–12:16]** Batching shares weight reads across users but not each user's KV cache. Kai cites OpenRouter's October data: cached prompt tokens were just under 90% of agent token use in September (about 60% in January), while model output was about 1%.
- **[12:16–13:04]** NCM's fast numbers rely on a KV cache: its prefix pattern computes prompt keys and values once. A GitHub user measured 44.7 seconds without caching and 10 seconds with it, against the paper's roughly 3.4 seconds, and a co-lead author replied "We already use KV caching."
- **[13:04–15:28]** The headline 31x speedup compares against a diffusion model (Aurora LM), not a standard model. Against standard models NCM loses on German-to-English translation (25.2 vs. 22.6) and web-text perplexity (35.5 vs. 83.1, lower is better), and the largest tested model is 725M parameters.
- **[15:28–17:56]** A GitHub test found 99.9% of normal prose survived NCM's compression but only 8% of JSON and structured text, which Kai says would break tool calls. As of about 26 days after release the repository had no training code, so frontier-scale results are far off.
- **[17:56–20:17]** Locally at batch size one, bandwidth is the bottleneck: Kai estimates 9.1 seconds of memory reads for 1,024 tokens on a 16 GB model on an RTX 5090, versus 0.29 seconds at 32 passes. Capacity still limits context, and frontier-size weights exceed consumer VRAM.
- **[20:17–23:18]** Kai argues the supply side moves on year-long cycles: TrendForce forecasts sharp DRAM price rises through 2026, SK Hynix has long-term agreements covering over half of 2027–2028 capacity, and reports say Nvidia kept HBM on its roadmap while the GDDR7-based Rubin CPX lost its orders.

## Concepts

- Memory-bound decoding and HBM bandwidth vs. capacity
- KV cache and prefix caching in agent workloads
- Diffusion-style parallel generation (coarse-to-fine levels)
- Batching across users vs. per-user cache reads
- Lossy learned compression of structured text
- Local batch-size-one inference economics

## Relevance to the book

This source supports Chapter 02 (model architectures, benchmark caveats such as diffusion baselines) and Chapter 03 (why local inference depends on VRAM capacity as well as bandwidth, and the KV cache). It also supports Chapter 04 on agent token economics, cached input dominance, and why structured tool output is fragile under compression. Figures come from the speaker's reading of the paper and third-party reports, so check the paper directly before citing.

## Transcript

The full transcript is
[`transcripts/transcript_PWoc_SfcsAQ.md`](transcripts/transcript_PWoc_SfcsAQ.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
