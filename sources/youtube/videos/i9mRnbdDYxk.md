---
video_id: "i9mRnbdDYxk"
title: "Is 16GB All You Need for Serious Local LLM?"
channel: "Kai"
speaker: null
published: 2026-10-07
url: "https://www.youtube.com/watch?v=i9mRnbdDYxk"
duration: "PT18M34S"
topics:
  - local inference
  - vram
  - kv cache
  - quantization
  - hardware
---

# Is 16GB All You Need for Serious Local LLM?

## One-sentence summary

Kai argues the viral "16 GB is all you need" claim is true for loading a 27B model but misleading for agent work: once weights are resident, the KV cache, memory bandwidth, spill-to-RAM, multi-token prediction, and prefill speed — not the gigabyte count on the box — decide whether a 16 GB card actually finishes the job.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:38]** The viral video (Manolo Remedi, 585,000 views) ran Qwen 3.8 27B at 45.6 tok/s on a $429 RTX 5060 Ti 16GB; in the speaker's own agent session the same class of setup slowed to ~15 tok/s after ~20 minutes as context looped and repeated.
- **[02:05–03:12]** The standard Q4 build is 17.44 GB and does not fit; a selectively compressed 11.8 GB build from Das Lab (IST Austria) is presented as "task lossless" — tying the full model at 30/30 on a math test and on coding, missing one extra question of 198 on science — and loads at 15.1 of 15.9 GB used.
- **[03:12–04:53]** The overlooked number is context: the same model file got a 64,000-token window on the 5060 Ti versus 262,000 on a 5090. Weights are fixed; the KV cache grows per token.
- **[04:53–06:27]** Qwen 3.8 27B's KV cache is 64 KB/token (32K tokens = 2 GB; 128K = 8 GB); Mistral's Devstral Small 2 uses 160 KB/token, leaving room for only ~11,000 tokens on 16 GB. With the 11.8 GB model plus a 0.35 GB multi-token-prediction head and 0.93 GB auto-loaded vision file, ~14 GB is gone before chatting, leaving ~47,000 tokens at full cache precision.
- **[06:27–07:40]** Dropping the vision file and using 8-bit KV cache raises that to ~110,000 tokens — but agent harnesses such as Claude Code load 30,000–32,000 tokens of system prompt before any user input, and tracked tasks consumed 87% (Kanban app) and 96% (Blender) of a 128,000-token window, mostly tool output.
- **[08:22–09:51]** Speed collapses when anything spills to system RAM (one owner: 6–7 tok/s with cache in RAM; a Microcenter test had a 5070 Ti under 9 tok/s, hitting its limit near 8,000 tokens and finishing 61% of the job while a 5090 wrote at 98 tok/s). Bandwidth caps decode: 448 GB/s ÷ a 10.93 GB file ≈ 41 tok/s ceiling on a 5060 Ti, with 35 tok/s measured.
- **[09:51–11:06]** Multi-token prediction lifted one 5060 Ti from 27.4 to 45.6 tok/s but consumes cache, so owners disable it as context grows — a direct context-vs-speed trade. Prefill is rarely quoted: ~738 tok/s on a 5060 Ti means ~41 s of silence for a 30,000-token agent prompt; an RX 9060 XT owner measured 149 tok/s at 32K context, over 3 minutes.
- **[11:32–13:15]** Not all "16 GB" is equal: RX 9060 XT 16GB at $470/320 GB/s, RX 9070 at $650/640 GB/s, RTX 5060 Ti 16GB now $789/448 GB/s (84% over its $429 launch price), RX 9070 XT at $790/640 GB/s — while Nvidia holds a >3x prefill advantage over AMD in llama.cpp in one comparison. A 16 GB Mac gives the GPU ~12.7 GB by default, and laptop GPUs reuse the same names for 8 GB and 12/16 GB variants.
- **[13:51–15:14]** Cost math: hosted Qwen 3.8 27B averages ~$2.95 per million output tokens on OpenRouter versus ~$0.26 in electricity locally (180 W), so a $789 card breaks even after ~294 million tokens (~97 days nonstop, ~10 months at 8 h/day); for a model hosting at $0.16 per million, break-even stretches to ~2.9 years nonstop.
- **[15:43–17:58]** For sustained >100K-token work, the speaker's practical answer is a second 16 GB card (two 5060 Tis ≈ $1,578): one owner went 27 → 46 tok/s switching layer split to tensor split, and shared presets go from a 3-bit model at 64K context on one card to a 6-bit model at 131K on two. His advice: buy bandwidth not fame, choose the smallest model that solves the problem, disable unused files, and give leftover memory to cache, not weights.

## Concepts

- Weights vs KV cache memory budgets
- Memory bandwidth as the decode-speed ceiling
- Prefill vs decode in agent workloads
- Spill to system RAM and its speed cliff
- Multi-token prediction trading cache for speed
- KV-cache quantization; model sizing for the conversation

## Relevance to the book

Core material for Chapter 03 (hardware sizing, VRAM, llama.cpp, local inference) and the quantization discussion in Chapter 02, with a usable hosted-vs-local break-even method for Chapter 05. Prices, street availability, and per-card figures are as of 2026-10-07 and will date quickly.

## Transcript

The full transcript is
[`transcripts/transcript_i9mRnbdDYxk.md`](transcripts/transcript_i9mRnbdDYxk.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
