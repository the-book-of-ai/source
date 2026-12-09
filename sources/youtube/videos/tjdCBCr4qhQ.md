---
video_id: "tjdCBCr4qhQ"
title: "Run KIMI K3 on Your Laptop Locally (No GPU Needed)"
channel: "Kai"
speaker: null
published: 2026-08-01
url: "https://www.youtube.com/watch?v=tjdCBCr4qhQ"
duration: "PT11M35S"
topics:
  - kimi k3
  - open-weight models
  - local inference
  - quantization
  - mixture of experts
---

# Run KIMI K3 on Your Laptop Locally (No GPU Needed)

## One-sentence summary

Kai examines Moonshot's 2.8-trillion-parameter open-weight Kimi K3 and the Deltafin project that streams its experts from disk to run it on a 64 GB M1 Max laptop at 14.6 seconds per token, concluding this is an existence proof that frontier weights are now a downloadable file — the bottleneck has moved from permission to storage and read bandwidth.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:03–00:34]** Two days after K3 shipped, a developer had it generating on a 2021 M1 Max laptop with 64 GB of RAM at 14.6 seconds per token — roughly a minute per word — sparking debate over whether that is impressive or pointless.
- **[00:34–01:24]** K3 has 2.8 trillion parameters (104 billion active per token), a 1-million-token context window, and a 1.56 TB downloadable file; 896 experts per layer with 16 firing per pass still means about 25.8 GB of weight reads per token.
- **[01:24–01:59]** About three quarters of its layers use Kimi Delta Attention, holding a fixed-size recurrent state instead of a growing KV cache, which moves the memory wall from the cache onto the weights themselves.
- **[01:59–02:32]** K3 topped the front-end Code Arena at Elo 1,679 (ahead of Claude Sonnet 5 at 1,631), winning six of seven categories, while harder benchmarks were near-ties: GPQA Diamond 93.5 vs GPT-4.5's 94.1, Terminal Bench 2.1 88.3 vs 88.8, and a BrowseComp win 91.2 to 90.4.
- **[02:32–03:22]** The custom license allows downloading, running, and fine-tuning, but commercial inference above $20M annual revenue needs a separate arrangement; the file had 99,000 downloads in a month despite most downloaders being unable to store it.
- **[03:22–04:09]** K3 ships in MXFP4 (4-bit block floating point, applied selectively to expert weights) and was trained that way through quantization-aware training, so the downloaded 4-bit file is the same precision as the paid API.
- **[04:09–05:10]** Unsloth's quant ladder runs from 594 GB (1-bit) through 711–861 GB (2-bit) to 1.51 TB (4-bit); next-token agreement with the full model rises from 78.9% at 1-bit to 90.4% at 2-bit XL, with 4-bit effectively the original. The speaker corrects a widely quoted 555 GB figure to 594 GB.
- **[05:10–06:37]** Deltafin keeps a roughly 60 GB INT8 "spine" resident and fetches only the 16 routed experts per layer via HTTP range requests (about 17 MB each); optimization over two days cut first-token time from 24,429 seconds to 28 seconds and decode about 82×, to 14.6 seconds per token.
- **[06:37–07:51]** Deltafin is greedy-only (temperature and top-p ignored), serves one request at a time, and needs 1.7 TB locally or about 215 GB with streaming at 3 minutes per token; on a DGX Spark the same code took 865 seconds per token in BF16 on CPU and 221 seconds on CUDA.
- **[07:51–09:10]** The utility debate: 1,000 output tokens at 14.6 seconds each is about 4 hours, versus roughly 1.5 cents via Moonshot's API; the maintainer calls it a research artifact and existence proof for streaming inference, not a practical chat setup.
- **[09:35–10:23]** Even the 1-bit build needs about 610 GB of combined RAM/VRAM to load conventionally (2-bit XL 880 GB), while Apple removed the 512 GB Mac Studio option in March and consumer machines now top out at 256 GB.

## Concepts

- Mixture of experts: total vs active parameters
- Quantization-aware training and MXFP4
- Expert streaming / offloading from disk or network
- KV-cache alternatives (recurrent state attention)
- Quantization ladders and fidelity trade-offs
- Open-weight licensing revenue thresholds
- Existence proofs versus practical local inference

## Relevance to the book

Supports Chapter 02's coverage of open-weight model families and licensing, and Chapter 03's hardware sizing for local inference — especially how MoE weight storage and per-token read bandwidth, not active parameter count, decide feasibility. Most figures are the speaker's reading of model cards and a two-day-old project as of 2026-08-01 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_tjdCBCr4qhQ.md`](transcripts/transcript_tjdCBCr4qhQ.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
