---
video_id: "gQ7iJuciMg0"
title: "Best Hardware for Running Local LLMs in 2026: Mac vs NVIDIA vs Cloud"
channel: "Kai"
speaker: null
published: 2026-08-29
url: "https://www.youtube.com/watch?v=gQ7iJuciMg0"
duration: "PT15M29S"
topics:
  - local inference hardware
  - memory bandwidth
  - mac vs nvidia
  - cloud rental
---

# Best Hardware for Running Local LLMs in 2026: Mac vs NVIDIA vs Cloud

## One-sentence summary

Kai argues that Apple's "four times faster at AI" Mac mini claim is a prefill (time-to-first-token) improvement while decode, which is governed by memory bandwidth, rose only about 12.5%, and that in a memory-shortage market the right choice among a Mac mini M5 Pro, a DGX Spark, an RTX 5090, and renting is determined by model size and duty cycle rather than launch prices.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:23]** Apple's four-times figure is time to first token on an 8,000-token prompt with a 14B model at 4-bit; memory bandwidth moved from 273 GB/s to 307 GB/s, about 12.5%, so one half of local inference got four times better and the other half about 12%.
- **[01:23–02:48]** Prefill reads the whole prompt in parallel and is compute-bound, setting time to first token; decode writes one token at a time, dragging the weights from memory for each token, and is bandwidth-bound, setting tokens per second.
- **[02:48–04:36]** The base Mac mini is $899 with 16 GB (up to 32), the M5 Pro starts at $1,699 with 24 GB (up to 64) and 307 GB/s, but configurations buyers actually order run $2,799 (48 GB, 1 TB) to $4,100 (64 GB, 2 TB); last year's M4 Pro at 273 GB/s already tied the DGX Spark on decode bandwidth.
- **[05:01–06:38]** The Spark's selling point is capacity: 128 GB of unified memory in a 1.2 kg box; one owner runs two Sparks serving the 304B DeepSeek V4 Flash (167 GB of weights) at 103 tok/s across four sessions, measured real bandwidth around 240 GB/s against a 273 spec, and is left with only 5 to 7 GB of headroom.
- **[06:38–08:40]** The speaker could not verify a Spark price (the only figure found was an unconfirmed $4,699); the RTX 5090 has 32 GB at roughly 1.79 TB/s and about 110 tok/s on a 27B model with speculative decoding in one owner's report, but its street price is around $4,000 against a $1,999 launch price, after three GPU price hikes of 20 to 30% this year.
- **[08:40–10:17]** Renting an RTX 5090 at $0.69/hour (an H100 at $2.69) means a $4,000 card takes about 5,800 rental hours to break even — over five years at three hours a day — while a rented month running flat out costs under $500; owning instead buys a latency floor, privacy, and no 30-second-to-3-minute cold starts.
- **[10:17–11:55]** One owner of two DGX Sparks and an M3 Ultra routes work across both: prefill on the Sparks in vLLM, decode on the Mac, passing the KV cache between them, because prefill and decode want different hardware and no single box here is good at both.
- **[11:55–13:19]** Owners consistently warn about sizing: a 96 GB M3 Ultra peaks around 80 GB on one 27B instance at long context, one M3 Ultra owner paid $11,000 and was quoted $2,675 on trade-in, and a Spark owner who cut Frontier API spending from $300 to $40 a month still reaches for the hosted model on hard problems.
- **[13:19–14:42]** The speaker's routing: rent for chat and coding, buy the 48 GB M5 Pro for an always-on machine and its real prefill gain, buy the Spark only when a model over 100 GB must fit, and either budget honestly for the 5090 or rent the same silicon; the M5 Pro mini ships September 22nd and no independent decode benchmarks exist yet.

## Concepts

- Prefill vs decode bottlenecks
- Memory bandwidth as the decode ceiling
- Capacity (whether the model fits) vs bandwidth
- Street price vs launch price in a memory shortage
- Rental break-even and duty cycle
- Splitting prefill and decode across machines via KV cache transfer

## Relevance to the book

Directly supports the hardware-sizing and local vs cloud trade-off material in Chapter 03 (Running a Model) and the practical setup guidance in Chapter 05 (Building a Working Stack). Prices, the unconfirmed Spark figure, and all performance numbers are the speaker's as of 2026-08-29 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_gQ7iJuciMg0.md`](transcripts/transcript_gQ7iJuciMg0.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
