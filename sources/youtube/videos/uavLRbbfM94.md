---
video_id: "uavLRbbfM94"
title: "Every Ways to Get 32GB VRAM for Local AI at Full Context"
channel: "Kai"
speaker: null
published: 2026-10-03
url: "https://www.youtube.com/watch?v=uavLRbbfM94"
duration: "PT18M54S"
topics:
  - local inference
  - vram
  - gpu buying guide
  - llama.cpp
  - hardware cost
---

# Every Ways to Get 32GB VRAM for Local AI at Full Context

## One-sentence summary

Kai argues 32 GB became the target because Qwen 3.8 27B at 6-bit with 128k context needs about 28.5 GB, but the gigabytes on the box mislead: usable memory, software engine, prefill speed, idle power, and full build cost matter more than price per gigabyte, and renting often beats buying.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:41–02:54]** Qwen 3.8 27B is dense, so all 27B parameters are read per token; at 6-bit the weights are about 20.47 GB plus roughly 8 GB for 128k context, totaling about 28.5 GB — 24 GB cards must drop to 4-bit or cut context.
- **[03:25–04:46]** Price-per-GB trackers rank a used AMD Instinct MI50 (~$600, ~$19/GB) and Tesla V100 32 GB (~$680) cheapest, but ROCm no longer supports the MI50 and CUDA has dropped the V100, leaving community-maintained forks.
- **[04:46–06:25]** Usable memory is less than nominal: macOS caps GPU memory at two-thirds on a 32 GB Mac mini (llama.cpp reports about 21.3 GB usable), dual 16 GB cards each carry runtime overhead, and naming traps include the 24 GB RTX 5090 laptop GPU versus the 32 GB desktop card.
- **[06:56–09:00]** Software dominates speed on identical hardware: the AMD R9700 goes from about 27 tok/s in stock llama.cpp to 46 with multi-token prediction and reportedly 120–153 on a community vLLM fork; an RTX 5090 ranges from about 15 tok/s in LM Studio to the 170s in a fork.
- **[09:00–11:13]** The V100 has risen from $400 to about $700 as videos popularized it, and a fanless datacenter card needs cooling and power extras bringing a full setup to roughly $1,000; the MI50's prefill is about 128 tok/s versus the R9700's 2,652, so a 50k-token prompt takes about 6.5 minutes versus 19 seconds.
- **[11:13–12:54]** Two RTX 5060 Ti 16 GB cards (~$1,560 new) run full CUDA; tensor split (both cards on every layer, via a flag) gave 45–48 tok/s versus about 27 for default layer split on a 6-bit model.
- **[13:14–15:07]** Intel's Arc Pro B70 ($949 launch, $1,299 at Newegg) and AMD's R9700 ($1,299 launch, $1,699) have similar bandwidth (608 vs 640 GB/s), but the B70 needs heavy patching (30 tok/s stock GGUF, 84 with a patched vLLM build) and idles at 55 W versus 17 W — about $57/year more, eroding its $400 price edge to roughly $230 over three years.
- **[15:07–16:36]** Renting an RTX 5090 on RunPod at $0.69/hour means a $4,400 card equals 6,377 rented hours; the $1,560 dual-card setup equals 2,261 hours, and at OpenRouter's roughly $2.88 per million output tokens it buys about 541M tokens — ownership only wins under near-constant use.
- **[16:36–18:51]** Buying guide: two 5060 Tis with tensor split for zero-friction CUDA, the R9700 for a single warranted card, the V100 for tinkerers on Linux, the B70 if its price falls back toward $949, a Mac mini for quiet low power, and otherwise rent the 5090.

## Concepts

- Weights plus KV cache: why VRAM need exceeds model size
- Quantization level vs context length trade-offs
- Price per GB vs tokens per second per dollar
- Prefill (prompt processing) vs decode speed
- Layer split vs tensor split in multi-GPU llama.cpp
- Engine/fork ecosystem as the real performance variable
- Idle power and total cost of ownership
- Rent-vs-buy break-even hours

## Relevance to the book

Directly supports Chapter 03's hardware sizing and VRAM budgeting for local inference, including multi-GPU split modes and the engine layer, and Chapter 05's build-vs-rent cost analysis. Card prices, rental rates, and tok/s figures are the speaker's as of 2026-10-03 and move quickly; recheck before citing.

## Transcript

The full transcript is
[`transcripts/transcript_uavLRbbfM94.md`](transcripts/transcript_uavLRbbfM94.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
