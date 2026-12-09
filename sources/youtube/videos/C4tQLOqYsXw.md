---
video_id: "C4tQLOqYsXw"
title: "How to Run Qwen's 36B Model Locally on Laptop"
channel: "Kai"
speaker: null
published: 2026-07-11
url: "https://www.youtube.com/watch?v=C4tQLOqYsXw"
duration: "PT7M12S"
topics:
  - open-weight models
  - local inference
  - coding agents
  - ollama
---

# How to Run Qwen's 36B Model Locally on Laptop

## One-sentence summary

Kai presents Qwen 3.6's 35B-A3B mixture-of-experts model as the strongest locally runnable coding model of its moment — fast and long-context on a 24 GB GPU or larger Mac — while cautioning that its 73.4% SWE-bench score comes from Alibaba's internal scaffold and does not cleanly beat Claude Sonnet 4.5 on a public harness.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:13]** The model activates only ~3B of its 35B parameters per token (mixture of experts), so total parameters set the VRAM requirement while active parameters set speed; the speaker contrasts its 73.4% SWE-bench score with a dense 31B Gemma 4 figure given as 17.4% in this segment.
- **[01:13–02:01]** Running it needs a hard 24 GB floor (RTX 4090 class): 16 GB cards offload to CPU and roughly halve speed; on 24 GB it runs ~120 tok/s at Q4_K_M, with Simon Willison reporting solid M5 MacBook performance via LM Studio and ~44 tok/s on an M4 Max via MLX.
- **[02:01–02:38]** The 73.4% SWE-bench Verified score is Alibaba's internal agent scaffold, with third-party public-harness reproductions typically 5–10 points lower; Claude Sonnet 4.5 sits at 77.2% publicly, while the proprietary cloud Qwen 3.6+ (78.8%) — not the local open-weight model — is the one that beats it.
- **[02:38–03:26]** The speaker elsewhere in the video gives Gemma 4's SWE-bench score as 52% — inconsistent with the 17.4% figure above, so both numbers should be treated cautiously. Context is 262K tokens natively, extendable to 1M via YaRN, enough for a mid-size codebase in one prompt.
- **[03:26–04:41]** At 262K context on a 24 GB card the KV cache leaves little headroom; offsetting that, the Apache 2.0 licence permits commercial use with no per-token billing, no data leaving the machine and no rate limits — which the speaker contrasts with Qwen's cloud free tier falling from 1,000 to 100 requests/day and then shutting down in April 2026.
- **[04:41–05:28]** Recommendations by hardware: 24 GB GPU or 32 GB+ Mac — run the 35B-A3B; a 24 GB Mac chasing raw score — the later dense 27B (fits in 22 GB, claimed 77.2% SWE-bench, faster single-turn); 16 GB VRAM — a quantized 27B or wait; some developers keep both models for long agent loops vs fast single turns.
- **[05:28–06:49]** Setup is installing Ollama and running the Qwen 3.6 35B-A3B model, which serves an OpenAI-compatible endpoint at localhost:11434; the speaker warns to raise Ollama's 2,048-token default context, and, with llama.cpp directly, to pass `--jinja` or tool calling silently fails, preferring Unsloth GGUF builds (or post-August 2025 builds) with template fixes baked in.
- **[06:49–07:11]** The local-to-frontier benchmark gap has narrowed from ~30 points 18 months ago to somewhere between 4 and 10 points now, depending on measurement, and is closing each quarter.

## Concepts

- Mixture of experts: active vs total parameters
- Benchmark scaffolds and public-harness reproduction gaps
- KV cache growth at long context
- Quantization (Q4_K_M, GGUF)
- Ollama context defaults and the llama.cpp `--jinja` flag
- Apache 2.0 open-weight licensing

## Relevance to the book

Supports Chapter 02's model-selection and benchmark-scepticism discussion and Chapter 03's practical local-inference setup (Ollama, VRAM sizing, context configuration) for coding agents. The conflicting Gemma 4 scores in the transcript (17.4% vs 52%) are a useful citation hazard to flag rather than resolve.

## Transcript

The full transcript is
[`transcripts/transcript_C4tQLOqYsXw.md`](transcripts/transcript_C4tQLOqYsXw.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
