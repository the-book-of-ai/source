---
video_id: "NA9D49kQFuU"
title: "Every Ways to Get 128GB VRAM for Local AI at Full Context"
channel: "Kai"
speaker: null
published: 2026-10-10
url: "https://www.youtube.com/watch?v=NA9D49kQFuU"
duration: "PT18M37S"
topics:
  - 128gb memory
  - local ai hardware
  - vram
  - qwen
  - inference engines
---

# Every Ways to Get 128GB VRAM for Local AI at Full Context

## One-sentence summary

Kai prices every route to 128 GB for running Qwen 3.8 Flash Next at 4-bit — Strix Halo mini PCs, Mac Studio, DGX Spark, RTX Spark laptops, and used multi-GPU servers — then argues most buyers are really just paying about $700–$2,200 for a fourth bit of precision, since a gaming PC with 64 GB RAM and the Strata engine runs the 3-bit build as fast, provided they use it enough to beat renting.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:16–02:37]** 128 GB became the target because 4-bit builds of Qwen 3.8 Flash Next land between 94 and 124 GB; the model has 125B parameters plus a 51B lookup table but reads only ~6B per token.
- **[02:37–03:52]** With expert/lookup offloading (Strata), one user ran it on an RTX 3090 using 23 GB VRAM plus 47 GB system RAM — capacity and speed are no longer the same purchase.
- **[03:52–05:34]** Advertised 128 GB is a ceiling: Windows Strix Halo and macOS cap GPU-addressable memory around 96 GB by default, and even the $6,950 DGX Spark sees ~122 GB, so Nvidia's own 124 GB 4-bit recipe offloads ~48 GB to SSD.
- **[05:34–07:05]** Cheapest 4-bit route is AMD Strix Halo (Ryzen AI Max+ 395, 256 GB/s) from $3,099 (Bosgame) to $3,799 (Minisforum); engine choice matters more than brand — one test read a 160K-token prompt at 113 vs 1,227 tok/s on identical hardware, with Strata posting 47–54 tok/s decode and ~1,300 tok/s prefill.
- **[07:05–08:36]** Mac Studio M5 Max 128 GB costs $5,099 with 614 GB/s bandwidth and a reported ~40 tok/s prose / 75 tok/s code, but no published prefill figures; the DGX Spark at $6,950 writes ~41 tok/s median (27 prose), and its old 83-second prefill advantage over Strix Halo has shrunk to ~4 seconds (1,666 vs 1,370 tok/s).
- **[08:36–10:14]** Microsoft/Nvidia RTX Spark laptops and desktops with 128 GB run $5,899.99–$5,999.99 with claimed ~273–307 GB/s bandwidth; Kai advises waiting for independent Flash Next timings because Microsoft's headline figures come from pre-production 64 GB units and 4-bit sparse math.
- **[10:14–11:30]** A viral build with four used Radeon Pro V620s totalled ~$3,000 and writes 60–70 tok/s at 4-bit, fastest on prose, but draws 500–600 W (~$120/year vs ~$38 for Strix Halo at 4 h/day); that deal is gone, and four-card alternatives now run ~$6,800.
- **[12:01–13:44]** On an ordinary gaming PC (RTX 5070 12 GB, 64 GB RAM) Strata claims 94 tok/s on the 2-bit build and 50–62 tok/s on 3-bit, with 1,750 tok/s prefill on 32K tokens; a 5090-laptop/192 GB RAM test ran 4-bit at 21–33 tok/s, about half its 3-bit speed — Kai frames this as pricing the fourth bit at ~$2,200 over a RAM upgrade, or ~$700 building new, and notes owners dispute whether 2–3 bit quality is "lobotomized" vs the lab's 99.4%-of-full-score claim.
- **[14:33–16:10]** The PC trick is model-specific: Strata serves only the Flash Next family, context was ~130K vs 256K for Qwen 3.8-27B on one setup, and it suits one user — multi-client serving favours multi-GPU (four R9700s: 165 tok/s across eight clients; DGX Spark: 26 tok/s/stream with four streams).
- **[16:10–17:48]** If the box would sit idle, rent instead: RunPod offers 96 GB RTX 6000 at $2.09/hour ($3,099 buys 1,483 hours) and Alibaba hosts Qwen 3.8 Flash at $0.47 per million output tokens; Kai's buys are RAM + 3-bit first, Strix Halo on Linux for 4-bit, Mac Studio for quiet, DGX Spark only for a specific CUDA need.

## Concepts

- GPU-addressable vs total unified memory
- Expert and lookup-table offloading
- Prefill vs decode speed at full context
- Cost per bit of quantization precision
- Inference-engine choice as a performance multiplier
- Buy vs rent breakeven for local hardware

## Relevance to the book

Core material for Chapter 03's hardware sizing, VRAM and local-inference guidance and Chapter 05's build decisions: it reframes 128 GB as buying one extra bit of precision, shows engine choice can outweigh hardware brand, and gives explicit buy-vs-rent breakevens. Prices and tok/s figures are the speaker's compilation of community reports as of 2026-10-10 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_NA9D49kQFuU.md`](transcripts/transcript_NA9D49kQFuU.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
