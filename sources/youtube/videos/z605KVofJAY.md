---
video_id: "z605KVofJAY"
title: "10 Best Local Coding Models Right Now 2026"
channel: "Kai"
speaker: null
published: 2026-08-15
url: "https://www.youtube.com/watch?v=z605KVofJAY"
duration: "PT13M11S"
topics:
  - coding models
  - local inference
  - open-weight models
  - hardware sizing
---

# 10 Best Local Coding Models Right Now 2026

## One-sentence summary

Kai argues that the best coding model is not the top of a benchmark leaderboard but the one matched to your hardware and job — autocomplete, agentic coding, or large-codebase refactoring — and walks through API-only frontier open models, locally runnable models, and a separate fill-in-the-middle model for tab completion.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:20]** The speaker's opening mistake was downloading a top-ranked 37 GB model onto a 24 GB GPU; he frames "best coding LLM" and "best coding LLM you can actually run" as different questions.
- **[01:20–03:19]** Hardware tiers set the model list: about 24 GB VRAM from a consumer RTX 4090/5090, 64–96 GB unified memory on current Mac Studios, or 128 GB on roughly $3,999 AMD Strix Halo Ryzen AI Max+ 395 machines. Task type also matters: autocomplete needs sub-second latency, agentic work needs reasoning and tool reliability, and large refactors need long context.
- **[03:19–04:39]** GLM 5.3 keeps GLM 5.2's 743B-parameter MoE (about 40B active) and a 1M-token context, changing only post-training; the speaker cites DeepSWE rising from 46.2 to 66.9 and SWE Marathon from 19.4 to 42.5. Kimi K2.7 Code, at 1 trillion total and 32B active parameters, is his agentic pick, trained on successful and failed compiler-output trajectories.
- **[04:39–06:19]** DeepSeek V4 Pro and Flash are presented as the price breakers, at $0.435 per million input tokens for Pro and $0.14 in / $0.28 out for Flash, both with 1M context under MIT. Qwen 3 Code, at 180B parameters, is cited at 69.6% on SWE-Bench Verified under Apache 2.0.
- **[06:19–07:30]** Kimi K3, released July 26, 2026, at 2.8 trillion parameters with a 1M-token context, is described as the open ecosystem's capability ceiling but effectively API-only for almost everyone.
- **[07:30–09:10]** For local use, Qwen 3 Code Next needs roughly 46 GB at 4-bit on a 64/96 GB Mac Studio or 128 GB Strix Halo machine, activating 3B parameters per token. Qwen 3.6 27B, Apache 2.0 and dense, needs about 17 GB at Q4 and fits a single RTX 3090/4090/5090; its vision file needs llama.cpp or LM Studio rather than Ollama.
- **[09:10–10:56]** Devstral Small 2 (24B dense, 256K context, fits 24 GB at Q4) is preferred where structured JSON and function calling matter most, while GPT-OSS 20B (21B total, 3.6B active, about 14 GB) fits a 16 GB card and is praised for chain-of-thought reasoning at small size.
- **[10:56–12:16]** None of the chat/agent models suits tab completion, which needs fill-in-the-middle training; the speaker recommends Mistral's Codestral 2 under Apache 2.0 via Continue.dev, with Qwen 2.5 Coder 14B (about 9.5 GB at Q4) for smaller hardware.

## Concepts

- Hardware-first model selection
- Autocomplete vs agentic coding vs refactoring workloads
- Fill-in-the-middle (FIM) training
- Mixture of experts: total vs active parameters
- Quantization and unified memory sizing
- Open licenses: Apache 2.0 and MIT
- Tool reliability and structured JSON output

## Relevance to the book

Directly supports Chapter 02's model-family comparison, Chapter 03's hardware sizing for running coding models locally, and Chapter 05's practical stack choices for editor completion and agent tooling. Prices and benchmark scores are the speaker's as of August 2026 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_z605KVofJAY.md`](transcripts/transcript_z605KVofJAY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
