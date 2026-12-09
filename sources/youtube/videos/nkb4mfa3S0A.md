---
video_id: "nkb4mfa3S0A"
title: "I Run Full DeepSeek v4.1 Flash on a 12GB GPU"
channel: "Kai"
speaker: null
published: 2026-11-06
url: "https://www.youtube.com/watch?v=nkb4mfa3S0A"
duration: "PT24M0S"
topics:
  - mixture-of-experts
  - quantization
  - local-inference
  - hardware
  - deepseek
---

# I Run Full DeepSeek v4.1 Flash on a 12GB GPU

## One-sentence summary

Kai argues that the "full versus 2-bit" debate uses the wrong unit: DeepSeek already ships its expert weights at 4-bit, so what decides speed and storage is how many bytes must move from storage to the GPU for each generated word. Using that frame, he compares the Prometheus engine (which runs a 2-bit copy first and recomputes uncertain words from the full FP4 experts) with the 2-bit Strata build, and concludes that the 2-bit Strata build is the practical choice for a 12 GB card with 64 GB of RAM, Prometheus is a Windows-only, storage-heavy option, and paid API or subscription access is cheaper for most people.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–03:34]** Context: a Reddit post ran DeepSeek on a 12 GB card and comments called it a lobotomized 2-bit copy. The speaker's own Strata 2-bit install was fast and fluent but sometimes missed; then Ryan Flavel's Prometheus engine claimed the full DeepSeek v4.1 Flash (about 510 GB) on a 12 GB card.
- **[03:34–04:54]** Per DeepSeek's config on Hugging Face, dense weights ship as FP8 and expert weights as FP4. At 16 bits 763B parameters would be about 1,526 GB; the speaker's breakdown is about 288.8 GB of experts (15,360 at about 18.8 MB), about 196 GB of an N-gram lookup structure, and about 25 GB for the rest, totalling about 510 GB. The "full" model is therefore already 4-bit for most of its bulk.
- **[04:54–07:14]** Bytes per word: 40 layers with 6 of 384 experts active gives 240 experts per token, about 4.5 GB of FP4 reads per word. Prometheus's 2-bit experts cost about 2.8 GB per word and Strata's about 2.1 GB. On the reference machine (Ryzen 9 3950X, 64 GB RAM, RTX 3060, two NVMe drives), the GPU holds about 78 of 15,360 experts (about 0.9 GB, under 1%).
- **[07:14–09:22]** Measured speed: the full FP4 weights ran at 2.14 tok/s, which the speaker's bandwidth estimate (9.9 GB/s NVMe, about 2.2 tok/s) predicts. Strata's 2-bit build reached about 4.7 tok/s on an RTX 5070 with 64 GB RAM (about 2.2x on roughly half the bytes). Independent reports were lower: 1.84 tok/s on a 5070 with 32 GB, and 2.8 tok/s on a 4070 with 128 GB, rising to 4.7 with a second 24 GB card; one 11.5-minute single coding answer was reported on that setup.
- **[09:22–11:25]** Prometheus's "compress, then correct" method: the 2-bit copy runs first; words where the top-two candidate gap is below 0.45 are recomputed from stored correction data at 2.6–3.2 s each. DeepSeek's built-in draft head proposes four words per pass; in one logged run 122 of 129 guesses (94.6%) were accepted, averaging 4.13 words per round, which the speaker says gives about 7 tok/s on his reference PC.
- **[11:25–13:18]** Accuracy: over 960 words, the 2-bit copy matched the full model's top word 97.4% of the time (98.33% after corrections). Strata's own numbers are 83.7% (2-bit) and 87.2% (2.25-bit), with perplexity 15.5% higher at 2-bit. The speaker stresses that per-word agreement compounds: a second installer's outputs diverged at word 4 of 56 on an agent prompt. One blind review of a car-racing prompt scored cloud 10/12 and local 2/12, which he calls a single test.
- **[13:18–17:23]** Install reports: a 192 GB, two-RTX-3090 machine got 3.10 tok/s on code and 0.49 on reasoning while using one card. A 4090 machine went from 2.66 and 1.20 tok/s at stock settings to 9.75 and 5.23 after reserving 3,000 MB of VRAM (the default left 384 MB, which the display driver was contesting) and pinning performance cores (GitHub issue 7). Prefill is slow: about 126 s for a 1,163-token prompt, and about 16 minutes for a 9,100-token agentic prompt at 9.2 tok/s, against about 39 s in Strata.
- **[17:23–19:32]** Cost: Prometheus needs about 1,009 GB of storage (Strata 257 GB), runs only on Windows with an RTX 30 or 40 card, handles one request at a time, took about 4 hours to build, and needed a 2 TB NVMe drive (about $300 on November 1). DeepSeek's API is $0.60 per million output tokens off-peak and $1.20 at peak. The speaker's best-case Prometheus output (7.4 tok/s for a month, about 19.2 million tokens) would cost about $11.51 at the off-peak API price. The $10 Open Code Go plan includes $100 of DeepSeek usage, about 166.7 million output tokens at that price.
- **[20:06–22:35]** Who it is for: data that cannot leave the building is the one case where local is the only option. Prosumers with 64 GB and a 4090 can reach about 9.75 tok/s on code with the reserve setting. With 128 GB or more RAM, a lossless 508 GB llama.cpp build merged on October 25 avoids a new engine. Speaker's picks: 32 GB RAM, use a subscription; 12 GB GPU and 64 GB RAM, Strata 2-bit; Windows with RTX 30 or 40 and about 1 TB free, Prometheus; paid output, use the API.

## Concepts

- Mixture of experts: active experts per token versus total stored weights
- Bytes per word and memory-bound decoding
- Storage tiers: GPU VRAM, system RAM cache, NVMe streaming
- Shipped precision (FP8 dense, FP4 experts) versus 2-bit derivatives
- Built-in multi-token draft heads and speculative acceptance rates
- Confidence-gated recomputation ("compress, then correct")
- Prefill versus generation speed
- Per-word versus per-sequence agreement under greedy decoding

## Relevance to the book

Chapter 02 (Models) gets the most from this source: what "full" means for a model whose experts ship at 4-bit, and why quantization claims need a per-word and per-sequence measure. Chapter 03 (Running a Model) gets the VRAM and RAM tiering, storage needs, and the reserve-VRAM setting. Chapter 05 can use the install-report pattern (one default changed, big speed gain) as an evaluation lesson. Most figures come from the speaker, the engines' documentation, and two external reports, so treat them as indicative.

## Transcript

The full transcript is
[`transcripts/transcript_nkb4mfa3S0A.md`](transcripts/transcript_nkb4mfa3S0A.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
