---
video_id: "yJCHNdQ8sLs"
title: "What Would it Cost to Run Claude Opus 5 Locally?"
channel: "Kai"
speaker: null
published: 2026-08-23
url: "https://www.youtube.com/watch?v=yJCHNdQ8sLs"
duration: "PT16M20S"
topics:
  - local inference
  - inference cost
  - hardware
  - mixture of experts
  - cloud vs local
---

# What Would it Cost to Run Claude Opus 5 Locally?

## One-sentence summary

Kai uses Moonshot's open-weight Kimi K3 as a stand-in for the undisclosed Claude Opus 5 and argues that memory bandwidth, not just capacity or purchase price, makes local frontier inference impractical for most people, especially since the local machine would still not be running Opus 5 itself.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:25–02:13]** Anthropic has published no parameter count, architecture, or weights for Opus 5, so exact GPU recommendations are guesses. As a stand-in, Kimi K3 has 2.8 trillion total parameters, 93 layers, 896 experts per layer, and 16 routed experts per token.
- **[02:40–03:52]** The speaker says mixture-of-experts routing does not reduce storage: all experts must remain in memory. He cites Kimi K3 builds of 1,508 GB at 4-bit, 861 GB at 2-bit, and 594 GB at about 1.5-bit, with roughly 610 GB needed after KV cache and runtime overhead.
- **[04:23–05:48]** A properly VRAM-resident setup is described as eight 80 GB cards or seven 96 GB RTX Pro 6000 Blackwells. At a cited $16,000 Nvidia listing, seven cards cost $112,000 before the rest of the system and draw 4.2 kW in GPUs alone.
- **[05:48–07:09]** In the one measured run the speaker describes, four A100s loaded the 594 GB quant but generated only 0.1 tok/s, abandoning 128 tokens after 17 minutes, with GPU utilization around 0–1%.
- **[07:09–08:36]** The speaker attributes that result mainly to memory bandwidth rather than capacity or compute, contrasting bandwidth-starved high-capacity machines with B200-class hardware said to reach roughly 20 tok/s.
- **[08:36–10:16]** Seven cards at 4.2 kW and a US-average 18.44–18.5 cents/kWh cost about $18.59 per day, $565 per month, or $6,786 per year for GPUs only. Against that, he cites Opus 5 API pricing of $5 input / $25 output per million tokens and an Anthropic worked example of about 70.5 cents for a one-hour coding session, or 52 cents with cached input.
- **[10:54–12:46]** Two cited break-even analyses conflict because they replace different API bills: one finds payback in 1.6–3 months against list frontier prices at full utilization before undermining it with falling inference prices and low utilization, while another finds local electricity alone at 2.4–12x DeepSeek API cost.
- **[12:46–14:25]** The speaker gives four rational cases for local inference: industrial token volume, data that legally cannot leave the building, continuously running agents, and avoiding dependence on a provider that can change prices or models.
- **[14:25–15:37]** Even in a multi-node home cluster, networking becomes the next bottleneck; the speaker quotes a drop from 200 Gb to 100 Gb networking costing 2% of generation speed but 20% of prefill.

## Concepts

- Mixture of experts: total vs active parameters
- Memory capacity vs memory bandwidth
- Quantization and KV-cache overhead
- Prefill vs decode bottlenecks
- Hardware payback, utilization, and falling API prices
- Per-hour API cost vs owned-hardware cost
- Interconnect bandwidth in multi-node inference

## Relevance to the book

Supports Chapter 02's discussion of MoE model scale, Chapter 03's hardware sizing for local inference (capacity, bandwidth, quantization, and power), and Chapter 05's practical build-vs-API cost analysis. Most prices are the speaker's vendor-page arithmetic as of August 2026 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_yJCHNdQ8sLs.md`](transcripts/transcript_yJCHNdQ8sLs.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
