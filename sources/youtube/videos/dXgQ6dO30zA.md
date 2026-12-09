---
video_id: "dXgQ6dO30zA"
title: "I ran Qwen3.8 27B on $78 Card! (Better than expected)"
channel: "Kai"
speaker: null
published: 2026-11-17
url: "https://www.youtube.com/watch?v=dXgQ6dO30zA"
duration: "PT33M52S"
topics:
  - local inference
  - tesla p100
  - hardware cost
  - speculative decoding
---

# I ran Qwen3.8 27B on $78 Card! (Better than expected)

## One-sentence summary

Kai argues that the viral claim of 67 tokens per second for Qwen 3.8 27B on two used 2016 Tesla P100s holds only for one configuration (a community llama.cpp fork, tensor split, multi-token prediction, and a predictable logic-puzzle prompt), while owners report 11.7 to 74 tokens per second on comparable setups. The speaker's conclusion is that the software, not the silicon, changed the card's value, and that at the price it reached after the fork went viral, the build makes sense mainly for people who already own the cards.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:26–03:21]** The viral video reports 67 tokens per second for Qwen 3.8 27B on two used Nvidia Tesla P100 16 GB cards bought at about $78 each. Each card has 732 GB/s of HBM2 bandwidth (about 1,464 GB/s for two) and the pair gives 32 GB of VRAM, enough for a 6-bit build of about 22 GB.
- **[04:12–05:44]** ChatGPT and Claude predicted 17 to 19 tokens per second before the build. The speaker says the fork's developer measured 17.5 on stock llama.cpp, so the predictions matched the software that existed at the time.
- **[05:44–09:40]** Two changes explain the jump. Tensor split has both cards work on every layer instead of one card at a time. A fork tuned for Pascal keeps a frequently re-read vector in on-chip shared memory, which the speaker says lifts 17.5 to 32.6 tokens per second. The fork's author, "Kmic," is described as a 17-year-old who used AI tools; the transcript gives both Sept 18 and Sept 27 as release dates.
- **[09:40–12:11]** Multi-token prediction (MTP) drafts four tokens that the full model verifies in one pass. Per the speaker, MTP off gives 29.7 tokens per second, on gives 49.2 on a 4,000-token document and 66.7 on a logic puzzle, because guesses are accepted about 70% of the time on the puzzle versus about 50% on documents.
- **[12:11–13:34]** The speaker reads the fork's rule as lossless speculative sampling, but flags two untested quality changes: a 4-bit KV cache for the 128K context, and a community "uncensored" fine-tune in the recipe rather than the official Qwen model.
- **[14:03–16:10]** Owner-reported results on similar setups range from 11.7 to 74 tokens per second, about a sixfold spread. The fork's docs show thermal throttling (30.8 falling to 24.9) and a measurement tool that misread one long-context run (12.2 reported vs 21.5 actual).
- **[16:33–18:34]** Per the GPU Dojo tracker the speaker cites, the cheapest P100 on eBay was $77 to $80 in August and September, then reached $274 by the video date, up 3.4x in about nine weeks. Over the same period the cheapest used RTX 3090 rose 6% and a 32 GB V100 rose 54%.
- **[19:00–21:11]** The speaker's arithmetic: two cards at the current floor cost $548 against $156 in September. The same model hosted at 8-bit costs $0.414 per million output tokens, so the $392 markup buys about 947 million tokens. Electricity alone is about 31 cents per million written tokens at the cited US average rate of 18.16 cents per kWh.
- **[22:30–24:11]** Prefill (reading the prompt) runs about 400 to 493 tokens per second at short context because the P100 lacks tensor cores. A 30,000-token agent prompt waits about 75 seconds, and speed drops to about 153 tokens per second at a 260,000-token context.
- **[24:37–28:20]** Three risks the speaker names: the fork is tuned to one attention shape and has one maintainer, last updated November 7 while llama.cpp shipped version 1.00 on November 13; NVIDIA's driver branch 580, the last to support Pascal, lists end of life in June 2028; and Qwen 4 27B's open weights are not yet out.
- **[27:51–30:17]** Build requirements: the 16 GB PCIe card (not the 12 GB or SXM2 versions), above-4G decoding, a 150 W cap (under 1% speed loss, per the builder), ducting or a roughly $40 shroud (79°C vs 61°C in testing), Ubuntu 24.04 with driver 580 and CUDA 12.9.
- **[30:17–32:45]** Recommendation: if you already own P100s, use the free fork. If you don't, rent the same model hosted and skip the BIOS work. Local is justified only for models no host serves, for data that cannot leave the building, or for the build itself.

## Concepts

- Memory bandwidth as the generation-speed ceiling
- Layer split vs tensor split across GPUs
- Speculative decoding and multi-token prediction (MTP)
- Prefill vs generation speed
- Prompt-dependent benchmark numbers
- Price discovery driven by software releases
- Driver and CUDA lifecycle for older GPUs

## Relevance to the book

Supports Chapter 03 (Running a Model) with the bandwidth-ceiling formula, VRAM sizing, tensor split, and the warning that a headline tokens-per-second figure depends on quantization, context length, and prompt type. It also informs Chapter 02 (quantization, MTP, community fine-tunes versus official benchmarks) and Chapter 05 (maintenance and driver-lifecycle risk for older hardware). All figures are the speaker's measurements and arithmetic as of late 2026; recheck prices and version numbers before citing.

## Transcript

The full transcript is
[`transcripts/transcript_dXgQ6dO30zA.md`](transcripts/transcript_dXgQ6dO30zA.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
