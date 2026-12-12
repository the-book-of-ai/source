---
video_id: "-W2aW2kKXEA"
title: "Best Ways to Get 32GB VRAM for Qwen4 35B A3B (Full Context)"
channel: "Kai"
speaker: null
published: 2026-12-09
url: "https://www.youtube.com/watch?v=-W2aW2kKXEA"
duration: "PT29M47S"
topics:
  - long-context
  - kv-cache
  - sparse-attention
  - local-inference
  - hardware
---

# Best Ways to Get 32GB VRAM for Qwen4 35B A3B (Full Context)

## One-sentence summary

Kai argues that Qwen 4's sparse attention and quantized KV cache make its million-token context fit on far less than 32 GB of VRAM, so buyers should select the serving engine and cache configuration by prefill time before paying for additional memory.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–02:26]** The motivating comparison is a 24 GB RTX 4090 reading one million tokens in 3.4 minutes while a 32 GB RTX PRO 4500 Blackwell took 13.2 minutes on llama.cpp. Kai uses self-reported runs to separate two questions: whether the context fits, and how long the first token takes.
- **[02:26–05:05]** The older 32 GB rule came from dense models whose every layer keeps a growing KV cache. Qwen 4 has only 10 cache-keeping layers among 40; the other 30 use fixed-size gated DeltaNet state. The model was also trained for four-bit NVFP4 caching, so applying dense-model, 16-bit arithmetic to every layer overstates memory needs.
- **[05:05–06:17]** Cited figures put one million tokens at 8 GB of NVFP4 cache in vLLM or roughly 5.6 GB with llama.cpp's Q4 cache, versus 80 GB for a hypothetical all-layer 16-bit cache. Kai combines a 23 GB model file with the 5.6 GB cache to explain why the full context fits within 32 GB, while noting that reported quality drift in one community measurement was small.
- **[06:17–08:23]** Qwen sparse attention selects roughly 2,048 relevant tokens per generated token instead of reading the whole million-token cache. One cited RTX 3090 run moved the cache into system RAM, reached the full context, and lost only 3–4% decode speed at 32K–64K, but reading a 983,000-token prompt still took 31.6 minutes. Sparse access can reduce memory pressure without eliminating prefill cost.
- **[08:23–10:17]** Community runs demonstrate million-token operation on 12 GB cards by combining aggressive quantization, expert offload, system RAM, and specialized engines. The same runs still required about 18–23 minutes to read the full context in some configurations, so Kai treats capacity and usability as different claims.
- **[10:17–12:36]** Across non-controlled owner reports, four RTX 5060 Ti cards on Strata read a million tokens in 2 minutes 47 seconds, a 4090 on NInfer took 3.4 minutes, the PRO 4500 took 13.2 minutes, and a 3090 on llama.cpp took 22. Sorting by VRAM does not explain the results; sorting by engine does. A separate 94-user collection reportedly showed a 4.5-fold engine-dependent spread on the same RTX 5090.
- **[12:36–15:26]** llama.cpp PR 33682 added a real sparse kernel for NVIDIA F16 and Q8 caches, while Q4 and non-CUDA backends retained the masked path at recording time. Its cited benchmark nearly doubled Q8 decode speed at 128K but left Q4 unchanged. Kai calculates that a 19.1 GB model plus a 10.6 GB Q8 cache fits in 32 GB but not 24 GB, while explicitly labeling that exact configuration as unbenchmarked arithmetic.
- **[15:26–18:32]** Mixed Q8-key/Q4-value caches can trigger a slow conversion path on a default CUDA build. Other configuration traps include Windows silently spilling CUDA allocations into system memory and speculative decoding improving deep-context decode while slowing prefill. The video recommends checking each setting against the actual workload rather than copying a benchmark command.
- **[17:17–20:33]** On the same RTX 5090, a Basalt run reportedly read cold prompts above 16,000 tokens/s and sustained 220–270 tokens/s at tested depths, contrasting sharply with stock llama.cpp. Kai cautions that extrapolating a one-minute million-token read is arithmetic, not a posted full run, and attributes the difference primarily to software.
- **[18:32–23:03]** Hardware alternatives have different software limits: the RTX PRO 4500 is cheaper and more power-efficient but lacks a posted fast-engine million-token run; two R9700s can cover the full context with a specialized engine; and one Arc Pro B70 has held the entire model and cache in VRAM. Saving a warmed process state to disk reduced one B70 user's reload from an 18-minute read to under two seconds.
- **[23:03–25:17]** Multi-GPU capacity is not enough by itself: a second RTX 5060 Ti on an x1 PCIe link nearly halved one cited run's speed, and no two-card million-token read had been posted. The used V100 is cheaper per GB but faces Volta support removal in CUDA 13, server-airflow requirements, and a lack of single-card evidence for this workload.
- **[25:17–26:53]** Kai estimates a fresh hosted million-token read at roughly $0.03–$0.06, cached input much lower, and local electricity at $0.023 on the cited 3090 run or under half a cent on the 4090. He concludes that local hardware buys lower waiting time and data control, not a large power-cost advantage per cold read.
- **[26:53–29:42]** Extra VRAM is still useful for Q8 cache on stock NVIDIA llama.cpp, parallel users or agents, and dense models without Qwen 4's architecture. His recommendations are to pick the engine first, consider the Arc Pro B70 for a low-cost single 32 GB card, persist repeated long-context reads, avoid the RTX 5090 and V100 at the cited prices, and use a hosted provider for occasional giant prompts.

## Concepts

- KV-cache capacity versus prefill latency
- Gated DeltaNet fixed-size state
- Sparse attention and cache offload
- F16, Q8, Q4, and NVFP4 cache formats
- Sparse kernels versus masked attention
- Model, cache, and system-memory placement
- Multi-GPU PCIe topology and engine support

## Relevance to the book

Chapter 03 (Running a Model) is the primary fit: it supplies concrete memory arithmetic and shows why engine, cache type, offload, and process persistence belong in a deployment decision alongside VRAM. Chapter 02 (Models) can use the architectural distinction between full attention, fixed-size recurrent state, and sparse attention. Chapter 04 (Agents and Harnesses) gets a warning that parallel agents consume memory independently and can repeatedly pay cold-prefill costs.

## Transcript

The full transcript is
[`transcripts/transcript_-W2aW2kKXEA.md`](transcripts/transcript_-W2aW2kKXEA.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
