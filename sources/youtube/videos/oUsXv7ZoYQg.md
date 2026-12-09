---
video_id: "oUsXv7ZoYQg"
title: "54GB VRAM For $35 The Cheapest Local AI Hack?"
channel: "Kai"
speaker: null
published: 2026-11-14
url: "https://www.youtube.com/watch?v=oUsXv7ZoYQg"
duration: "PT29M6S"
topics:
  - local inference
  - vram
  - mixture of experts
  - used hardware
  - llama.cpp
---

# 54GB VRAM For $35 The Cheapest Local AI Hack?

## One-sentence summary

Kai argues that the headline rig, nine used P106 mining cards with 54 GB of VRAM bought for about $35, runs Qwen 3.6 35B at over 30 tokens per second mainly because the model is a mixture of experts that reads only about 3B parameters per token, not because of its memory size. He shows that an 8 GB GPU with 32 GB of system RAM can match or beat the rig on the same model using llama.cpp's `n-cpu-moe` flag, so the rig's real advantages are narrow (8-bit precision, long context, parallel jobs), and most people should test what they already own first.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–02:35]** A Russian buyer paid 3,000 rubles (about $35) for a nine-card P106 rig with 54 GB of total VRAM and reports it running Qwen 3.6 35B at over 30 tokens per second. Kai notes the model uses only 23 GB of that and that a used GTX 1080 in a 2015 desktop runs the same model at about 25 tokens per second.
- **[02:35–06:36]** The P106 is a 2017 Pascal-era mining card with no display outputs and no tensor cores, 6 GB of GDDR5 per card, about 192 GB/s of bandwidth and up to 120 W. Cards flooded the secondhand market after Ethereum moved to proof of stake on September 15, 2022.
- **[06:36–08:22]** The nine cards run as a layer pipeline over single-lane PCIe 2.0 links, so one card works while the others wait. Kai uses model size divided by bandwidth as a dense-model speed ceiling: a 4-bit Llama 3.3 70B (about 42.5 GB) gives roughly 4.5 tokens per second on paper and under 3 in practice.
- **[08:48–10:54]** Qwen 3.6 35B stores 35B parameters but routes each token to 8 of 256 experts per layer plus one shared expert, so about 3B parameters (about 2 GB at 4-bit) are read per token. Kai's arithmetic gives a ceiling near 96 tokens per second against the 30 measured, and he guesses the nine handoffs explain much of the gap without having tested it.
- **[11:26–13:53]** The `n-cpu-moe` flag keeps expert weights in system RAM while attention and shared weights stay on the GPU. Reported results for the same model: 24.94 tokens per second on an 8 GB GTX 1080 with 32 GB RAM; a laptop RTX 3070 (8 GB) rising from 4 to 32.82 tokens per second with the flag; and a single used RTX 3090 at 101.7 tokens per second.
- **[14:19–16:24]** Kai lists three real uses for the 54 GB: 8-bit precision (about 38 GB for the same model), long context (one developer estimated 10–15 GB of KV cache for 65,000 tokens), and running many small jobs across nine cards.
- **[17:00–19:30]** Kai disputes two widely repeated figures: about 400 tokens per second of prefill, which nobody has measured on this rig, and 150 W idle, where one reported measurement of 7 W per card gives about 63 W for nine. On his arithmetic at 18 cents per kWh, idle costs about $8.35 a month and output about 30 cents per million tokens, versus about 90 cents on OpenRouter for the same model.
- **[20:06–22:04]** Alternatives are rising in price: the cheapest 16 GB Tesla P100 went from $79.97 to $219.99 between August 28 and November 13 on one tracker, and the P40 from $239 to $383.90. Single P106 cards still list for about $20–60 in the US, but a complete build needs a board, frame, risers, and a PSU rated near 1,080 W, which the $35 price does not include.
- **[22:04–25:03]** Software support is limited: Nvidia's 580 driver branch is the last to support Pascal (security updates through October 2028, per Tom's Hardware), and CUDA 13 dropped offline compilation below compute capability 7.5, which the P106 (6.1) does not meet. Kai's verdict is that the rig suits someone with near-free power who needs 8-bit, very long context, or parallel jobs.
- **[25:03–28:46]** Kai's test plan: use llama.cpp directly (not Ollama) with `n-cpu-moe` around 30 on a 4-bit Qwen 3.6 35B build, benchmark with `llama-bench` three times with and without the flag, check `ollama ps` for CPU-resident layers, and check RAM channel configuration, since dual-channel can roughly double bandwidth on an older Intel platform.

## Concepts

- Mixture of experts: stored parameters vs. active parameters per token
- Memory-bound decoding and bandwidth-based speed ceilings
- Layer-split pipelining across multiple GPUs
- Expert offloading to system RAM (`n-cpu-moe`)
- KV cache and long-context memory
- Idle power vs. per-token electricity cost
- GPU driver and CUDA support lifetime for older architectures

## Relevance to the book

This source supports Chapter 03 (running a model: llama.cpp, VRAM sizing, expert offloading, benchmarking with `llama-bench`) and Chapter 02 (MoE architecture and 4-bit vs. 8-bit quantization). It also informs the cost-per-token framing in Chapter 05. Most figures are the speaker's arithmetic or single-user reports from different hardware, and the 30 and 25 tokens per second results come from different setups, so recheck before citing.

## Transcript

The full transcript is
[`transcripts/transcript_oUsXv7ZoYQg.md`](transcripts/transcript_oUsXv7ZoYQg.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
