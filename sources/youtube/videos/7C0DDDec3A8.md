---
video_id: "7C0DDDec3A8"
title: "DeepSeek Did What Other Labs Won’t Even Try"
channel: "Kai"
speaker: null
published: 2026-08-13
url: "https://www.youtube.com/watch?v=7C0DDDec3A8"
duration: "PT14M4S"
topics:
  - deepseek
  - long context
  - attention
  - inference cost
  - open weights
---

# DeepSeek Did What Other Labs Won’t Even Try

## One-sentence summary

Kai argues that DeepSeek V4's very low price for a 1.6-trillion-parameter model with a native 1-million-token context is explained by architecture — two new compressed attention mechanisms, cheaper training choices, and FP4-aware expert weights — rather than by subsidised market-share buying, and that publishing the full 58-page technical report makes the release unusually consequential.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:37]** V4 Pro is priced at $0.435 per million input tokens, shipped in late April 2026 alongside a free 58-page technical report, has 1.6 trillion total parameters with 49 billion active, and was the largest open-source model at launch before Kimi K3 (2.8T, July 2026) passed it.
- **[01:37–02:26]** V4 Flash has 284 billion total and 13 billion active parameters; both models offer a native 1-million-token context, and the speaker says a budget that runs Claude Opus 5 for 4 months would run V4 Pro for roughly 5 to 7 years.
- **[03:15–04:26]** In standard attention memory grows linearly and compute quadratically with context length, so a 1-million-token KV cache is scanned for every generated token; V3.2's sparse attention read fewer entries but still stored everything, leaving the memory side unsolved.
- **[04:26–06:28]** Compressed sparse attention (CSA) learns to compress every four tokens into one entry and then selectively retrieves blocks, while heavily compressed attention (HCA) compresses every 128 tokens into one entry for a cheap dense read of the whole history; a sliding window keeps the last 128 tokens uncompressed, giving three time scales of memory.
- **[06:28–07:50]** At 1 million tokens V4 Pro uses about 10% of V3.2's KV cache (Flash about 7%), roughly 34x less than GQA for Pro and 49x for Flash, and Pro needs only 27% of V3.2's single-token inference FLOPs; training also moved most weights to the Muon optimizer and added manifold-constrained hyper-connections (MHC).
- **[07:50–09:22]** FP4 quantization-aware training on the MoE expert weights and running on Huawei Ascend 910C chips instead of Nvidia further cut serving cost, in the speaker's account.
- **[08:38–10:04]** Instead of applying reinforcement learning to the final model, DeepSeek trained separate math, coding, agent, and instruction-following specialists from the base checkpoint and distilled them into one model to avoid competing RL objectives.
- **[09:22–11:26]** The speaker says V4 Pro Max is the strongest open-weights model on most benchmarks, beat Gemini 3.1 Pro on long-context academic benchmarks per DeepSeek's paper, still trails GPT 5.4 and Gemini 3.1 Pro on reasoning by DeepSeek's own stated 3-to-6-month gap, and V4 Flash reportedly matches GPT 5.2 and Gemini 3.0 Pro on reasoning given a larger thinking budget.
- **[11:26–13:15]** With non-thinking, think-high, and think-max modes, cheap inference makes longer thinking a default strategy rather than a premium option, and the speaker argues the published report will let other labs adopt CSA/HCA variants within a year.

## Concepts

- Mixture of experts: total vs active parameters
- KV cache growth and long-context cost
- Compressed sparse attention (CSA) and heavily compressed attention (HCA)
- Sliding-window attention over recent tokens
- Muon optimizer and manifold-constrained hyper-connections
- FP4 quantization-aware training
- Specialist training plus distillation vs joint RL
- Reasoning effort modes (non-thinking, think high, think max)

## Relevance to the book

Supports Chapter 02's treatment of open-weight model families, mixture-of-experts sizing, and reasoning modes, and Chapter 03's explanation of why KV cache and attention design dominate long-context inference cost. The Huawei Ascend detail and the specialist-distillation approach are also useful context for how non-Nvidia stacks and post-training choices affect what can be run cheaply. Prices and benchmark positions are as stated by the speaker for 2026-08-13 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_7C0DDDec3A8.md`](transcripts/transcript_7C0DDDec3A8.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
