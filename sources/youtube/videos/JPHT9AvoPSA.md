---
video_id: "JPHT9AvoPSA"
title: "Every Way to Get 256 GB of VRAM for Local AI at Full Context"
channel: "Kai"
speaker: null
published: 2026-10-29
url: "https://www.youtube.com/watch?v=JPHT9AvoPSA"
duration: "PT27M24S"
topics:
  - local inference
  - hardware
  - quantization
  - cost
---

# Every Way to Get 256 GB of VRAM for Local AI at Full Context

## One-sentence summary

Kai compares the routes to running DeepSeek V4.1 Flash locally on about 256 GB of memory (Mac Studio, DGX Spark pairs, Strix Halo mini PCs, a DDR4 server build, GPU pile, and old V100/MI50 cards), and argues the real decision is which quantization bit level you need, since the fourth bit costs far more on most routes. He concludes that privacy-bound users should buy hardware, that a DDR4 build is the cheapest path to three bits with an upgrade route, and that the API is cheaper for most people.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:03–02:21]** Apple's 512 GB Mac Studio was listed at $22,299 and the 256 GB model at $9,499, so two 256 GB units ($21,598) cost less than one 512 GB unit. DeepSeek V4.1 Flash is about 552B parameters plus a 196B lookup table, roughly 510 GB on disk.
- **[03:03–03:39]** The lookup table (engram) is read only a few rows per token, so newer engines can leave it on SSD. The speaker cites a 2-bit build of about 152 GB for the core model. The transcript gives the table as both 196B parameters and 189 GB, which are not reconciled.
- **[04:09–04:58]** Quantization fidelity, from a quantizer team the transcript names only as "Animesh team": agreement with the original's next token was 91.2% at 2-bit, 95.1% at 3-bit, and 98.5% at 4-bit (about one mismatch every 11, 20, and 67 tokens).
- **[05:23–07:34]** Memory needs: about 165–200 GB for 2-bit, 234–262 GB for 3-bit, and about 298 GB for 4-bit. Mac OS by default gives the GPU about 192 GB on a 256 GB Mac Studio, and a terminal command can raise it to about 248 GB, but it resets on reboot. The speaker reports 70–105 tokens/s writing on the 80-core Mac with a draft head.
- **[08:23–09:47]** Two DGX Sparks ($6,950 each per NVIDIA list, $13,900 for two) give about 260 GB usable, enough for a 2.9-bit build at about 196 GB. The speaker reports about 2,100 tokens/s prompt reading, 31 tokens/s without a draft, and 87–131 with one.
- **[10:36–12:43]** Strix Halo mini PCs ($3,449–$4,549 each) can be paired for about 6,900–7,800 total. Windows gives the GPU about 96–110 GB per box, Linux a kernel setting can push that to about 120 GB, and the USB4 link between boxes is a bottleneck. Gorgon Halo, a single 192 GB box at $7,399 (Minisforum), is flagged as one to watch.
- **[13:39–15:12]** A DDR4 build (one RTX 3090 plus 256 GB of DDR4 and an SSD) is estimated at about $6,000. The speaker reports 26 tokens/s for one user and 41 across four, with prompt reading of 600–800 tokens/s. DDR4 server memory was about $6.23/GB versus about $29.37/GB for DDR5, and two more 64 GB sticks ($798) would reach the 4-bit range if the board has slots.
- **[15:42–18:07]** A proof of concept ran unquantized DeepSeek on a 96 GB RTX Pro 6000 with 512 GB DDR4: 65 tokens/s for one user, 143 across eight. GPU options: eight Radeon AI Pro R9700s ($1,680–1,700 each) or Arc Pro B70s, which leave no slot for a fourth-bit upgrade, and a 496 GB RTX Pro 6000 upgrade at about $64,000. Old V100s (~$3,000 for eight, per the speaker) and MI50s are cheap but dropped by current CUDA and vLLM (per the speaker).
- **[20:32–22:22]** The KV cache is small (about 0.93 GB at 1M tokens), but a 1M-token first prompt takes about 12 minutes on a Mac and about 22–29 minutes on the slower builds. Engines cache the prefix, so later turns in the same session are fast.
- **[22:22–24:05]** Economics: at about $0.60 per million output tokens off-peak, the API would take about $9,499 of output tokens to match a 256 GB Mac Studio. At 35 tokens/s around the clock, the speaker estimates about 14 years to break even, or about 6 years at 80 tokens/s with a draft. The speaker says the box is worth it when privacy requires local data or when agents run all day for a team.
- **[24:05–25:47]** The fourth-bit upgrade cost by route: about $798 for DDR4, roughly $3,639–$7,800 for Strix Halo, $11,500 for the Mac's 512 GB model (or about $9,499 for a second 256 GB Mac over Thunderbolt 5, not yet benchmarked), $13,900 for two more Sparks, and about $64,000 for the GPU route. The speaker's recommendations: DDR4 for cheapest three-bit with upgrade, Mac for easiest setup, Sparks for CUDA and prompt speed, and the API for most other users.

## Concepts

- Quantization bit width and token-level fidelity
- Mixture of experts and lookup-table (engram) offload to SSD
- Unified memory vs discrete VRAM vs system RAM
- Prefill vs decode speed
- KV cache size and prompt caching
- Cost per token and break-even on owned hardware

## Relevance to the book

This source supports Chapter 03 (Running a Model) on hardware sizing, VRAM, and memory bandwidth. It also supports Chapter 02 (Models) on quantization trade-offs and open-weight model sizes. The break-even numbers are the speaker's own estimates and should be rechecked against current prices before the book cites any figure.

## Transcript

The full transcript is
[`transcripts/transcript_JPHT9AvoPSA.md`](transcripts/transcript_JPHT9AvoPSA.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
