---
video_id: "ZvZM4qnUVGI"
title: "New Local AI Inference Engine You Should Be Using in 2027 ? (FreeToken)"
channel: "Kai"
speaker: null
published: 2026-08-26
url: "https://www.youtube.com/watch?v=ZvZM4qnUVGI"
duration: "PT16M16S"
topics:
  - local inference
  - mixture of experts
  - llama.cpp
  - expert offloading
  - system ram
---

# New Local AI Inference Engine You Should Be Using in 2027 ? (FreeToken)

## One-sentence summary

Kai argues that FreeToken's real contribution is not better expert prediction but treating a cache miss as work to split between PCIe transfer and CPU compute based on a one-time measurement of your own hardware — while warning that system RAM, not VRAM, decides who can use it, and that llama.cpp remains the practical default for most people.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–00:26]** A 753-billion-parameter model with 433 GB of weights reportedly runs at about 15 tokens/second on one desktop whose graphics card holds 96 GB, with output said to be bit-identical to a full-VRAM setup.
- **[01:38–02:19]** Mixture-of-experts models make this plausible: DeepSeek V4 Flash has 256 experts in each of 43 layers, a router picks six per token, and roughly 13 billion of 284 billion parameters — under 5% — are active at once.
- **[03:32–04:19]** llama.cpp's answer is a fixed split decided before any token is seen: keep the expert weights of the first *n* layers on the CPU. The speaker calls this fast and predictable but blind to runtime routing.
- **[04:49–05:37]** Prior systems (Mixtral Offloading, MoE Infinity, ProMoE, ExpertFlow, FineMoE) mostly improve prediction of the next expert, but every miss still ends as a PCIe transfer while the CPU idles, so decode stays capped by the link.
- **[05:37–06:26]** FreeToken instead keeps a global least-recently-used cache across all layers; replaying identical routing traces, its recency cache reportedly missed 16% and 39% of expert reads on two models, versus 41% and 59% for a policy updated during prefill.
- **[06:26–07:15]** Against llama.cpp's static split missing 62% and 89%, FreeToken's second idea is to split misses: fetch some weights over PCIe and compute others on the CPU where the weights already sit, overlapped, with the ratio set by timing the actual machine once.
- **[07:15–08:53]** The paper's figures include DeepSeek V4 Flash at 22–25 tokens/second on a single RTX 5090 (1.5–1.9x its strongest tested baseline), 39.3 tokens/second for a 35B model on an 8 GB RTX 4060 laptop, and — more important to the speaker — worst single-turn latency under 44 seconds in every tested configuration, versus peaks of 232 seconds for llama.cpp and 946 seconds for KTransformers, which crosses agent timeouts such as OpenClaw's 2-minute watchdog.
- **[08:53–09:42]** These are the engine authors' own numbers, not independent results; the launch post's 3–4x claim benchmarks against Ollama, described as the weakest baseline, while the paper's claim against its strongest baseline is 1.5–2.3x.
- **[09:42–11:44]** The gating requirement is system RAM: the paper's hardware table pairs 8 GB VRAM with 32 GB RAM, 32 GB with 192 GB, and 96 GB with 512 GB, and only the last fits the 433 GB weights; five independent benchmarks spread from about 7.5 to 100 tokens/second depending mainly on RAM capacity and memory-bus speed.
- **[11:44–13:08]** The five-week-old repository has one release and 137 open issues, no macOS build, open Apple Silicon and AMD support requests, a reported prefill crash past 48,000 tokens, and Linux/x86/Nvidia (driver R580+, CUDA 13) requirements — against llama.cpp's 3.5 years, 17 backends including Metal and Vulkan, and first-class Apple Silicon support.
- **[13:08–16:11]** The practical advice is to stay on llama.cpp, Ollama, or LM Studio unless you have a recent Nvidia card plus abundant system RAM, and to buy memory before a next GPU; the likely long-term outcome is FreeToken's ideas being absorbed into existing engines rather than everyone running FreeToken itself in 2027.

## Concepts

- MoE expert offloading and routing locality
- LRU expert caching across layers
- Miss-as-work: CPU compute versus PCIe weight transfer
- Hardware self-measurement versus expert prediction
- Tail latency as an agent availability boundary
- System RAM as the binding constraint, VRAM as cache

## Relevance to the book

Directly supports Chapter 03's treatment of llama.cpp, Ollama, LM Studio, hardware sizing, and local inference for MoE models, and Chapter 04's point that worst-case turn latency determines whether coding agents finish before watchdogs kill them. Performance figures mix the FreeToken authors' paper with early independent tests as of 2026-08-26 and conflict with each other; recheck before citing.

## Transcript

The full transcript is
[`transcripts/transcript_ZvZM4qnUVGI.md`](transcripts/transcript_ZvZM4qnUVGI.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
