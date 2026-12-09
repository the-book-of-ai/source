---
video_id: "5TFzJ38ae1s"
title: "The Study NVIDIA Doesn't Want You to See"
channel: "Kai"
speaker: null
published: 2026-08-30
url: "https://www.youtube.com/watch?v=5TFzJ38ae1s"
duration: "PT16M11S"
topics:
  - gpu economics
  - hardware depreciation
  - total cost of ownership
  - tokens per watt
  - used hardware
---

# The Study NVIDIA Doesn't Want You to See

## One-sentence summary

Kai re-reads the viral Dumpster Cluster paper and argues its headline 35x cost advantage for $60 V100s collapses at 70B once full system price, three years of electricity, carbon and software support are counted — so the paper ends up supporting Nvidia's tokens-per-megawatt case and pointing to a used A100 80 GB as the real sweet spot.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:09]** The Dumpster Cluster paper built 128 used V100s into a cluster run for a year, costed at about $22,000 to rebuild (about $32,000 spent in 2024) against roughly $600,000 for an 8-GPU B200 system; Kai says he shared it before reading the tables and footnotes.
- **[01:09–02:47]** The cluster is 16 nodes of 8 V100s with NVLink in groups of four, 100 Gb RDMA, dual Xeons and 256 GB RAM per node, nearly all second-hand; V100s fell from $10,000 at 2018 launch to about $215, then $60, a 99.4% drop that outpaced their loss of usefulness.
- **[02:47–04:30]** The viral peak tokens/s/$ figure at 8B (V100 pod 29.16 vs B200 0.84, H100 1.59, A100 2.15) counts capital only and prices the V100s as $7,680 of cards against a complete B200 system; using the $22,000 whole-cluster estimate cuts it to roughly 10, still about 12x the B200.
- **[04:30–06:12]** At the 70B workload in the paper's title the advantage vanishes (V100 0.20 vs A100 0.19, H100 0.13, B200 0.06), and over three years with electricity paid the V100 lands near $0.12 per million tokens vs about $0.08 for H100.
- **[06:12–07:49]** Carbon also favors new hardware: on grid power the V100 emits about 4x the CO2 per token at 8B and over 40x at 70B (1,015 g vs 24.62 g per million tokens in the China-grid example), and even on 100% wind it stays far higher (46.45 g vs 0.61 g), which aligns with Nvidia's tokens-per-megawatt framing.
- **[07:49–09:31]** Volta is being dropped by the software stack — PyTorch 2.11 prebuilt CUDA 12.8/12.9 binaries and recent vLLM dropped SM_70 — and the V100 lacks bfloat16, so it errors rather than slows; Kai notes the paper itself benchmarked B200 on vLLM 0.17 vs H100/A100 on 0.6.
- **[10:18–12:14]** In 12 months the cluster logged 58 incidents (8 physical replacements: 2 NICs, 5 CPUs, 1 GPU; 32 PCIe and 18 software resets), about 6.25% annual device failure with ~10% spares kept, and most failures were networking, CPUs and power, not GPUs — diagnosis labor never appears on the eBay listing.
- **[12:14–14:05]** CoreWeave's disclosed A100 contract running into 2029 implies a possible 9-year commercial life for a 2020 architecture, undercutting the claim that new generations make old Nvidia cards worthless; on the full multi-year picture the paper's most cost-effective option is a used A100 80 GB, not the $60 V100.
- **[14:05–16:03]** Kai's lesson is to judge a GPU by useful tokens over its whole life — hardware survival, electricity per token, failure and support labor, and whether the software still runs — because physical, economic and software clocks can each end a card's useful life; he also warns the $60 card is the 16 GB SXM2 version, while practical 32 GB PCIe cards were $600–$800 as of 20 July 2026.

## Concepts

- Peak tokens per second per dollar vs total cost of ownership
- Capital-only vs whole-system pricing
- Tokens per megawatt and carbon per token
- Hardware, economic and software-support depreciation clocks
- Loss of bfloat16 / compute-capability support (SM_70)
- Used-market arbitrage that shrinks if demand returns
- Residual value and GPU financing

## Relevance to the book

Supports Chapter 03 on hardware sizing and the real cost of running models locally or on owned hardware, and Chapter 05 on evaluating a working stack beyond headline benchmarks. Prices, failure rates and vendor tokens-per-megawatt claims are as reported in the paper and video as of 2026-08-30 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_5TFzJ38ae1s.md`](transcripts/transcript_5TFzJ38ae1s.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
