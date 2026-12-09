---
video_id: "wiMs92u-dk0"
title: "Deepseek V4.1 Flash Runs With No GPU Just 64GB RAM"
channel: "Kai"
speaker: null
published: 2026-11-13
url: "https://www.youtube.com/watch?v=wiMs92u-dk0"
duration: "PT29M52S"
topics:
  - local inference
  - quantization
  - mixture of experts
  - cpu inference
  - hardware sizing
---

# Deepseek V4.1 Flash Runs With No GPU Just 64GB RAM

## One-sentence summary

Kai argues that DeepSeek's V4 Flash (0731 release, 284B parameters, MIT-licensed) can run at about 8.7 tokens per second on a 64 GB laptop with no GPU, but only through a patched llama.cpp build that squeezes it to about 1.7 bits per weight. Based on the developer's own perplexity figure (60.8% above the official weights), he recommends a 96 GB machine as the realistic target and a smaller model for everyday work. The 64 GB route runs V4 Flash 0731, not V4.1 Flash, which the speaker says needs about 340 GB.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:44–04:17]** The model is DeepSeek-V4-Flash-0731 (MIT license, 284.33B parameters), which scores 82.7 on Terminal Bench 2.1 in DeepSeek's table versus 85.0 for Anthropic Opus 4.8. The official download is 155 GB, and the smallest Unsloth quant (76.87 GB) still runs out of memory on 64 GB. The "Llama Mod Chip" project (developer Syncopate, October 29, Apache 2.0) patches llama.cpp; its default file is 56.93 GB and generates 8.66 tok/s on the developer's Ryzen 9 9955HX laptop with 64 GB DDR5.
- **[04:17–05:17]** The model is a mixture of experts: 43 layers, each with 256 routed experts and one shared expert, with six routed experts activated per token. Per the speaker, about 13.17B parameters do computation for each token while roughly 271B sit idle in RAM.
- **[05:17–06:53]** Bit math: about 62.5 GB usable on a 64 GB Linux machine caps the average at about 1.89 bits per weight; the 64 GB file averages about 1.71. The official weights average about 4.70 bits (FP4 experts, FP8 elsewhere), not 16, so the file keeps about 37% of the original bytes.
- **[06:53–09:56]** The "lossless" score of 1.0 compares the patched engine with an unpatched engine on the same file. It shows that the speed changes do not alter outputs, not how far the file is from DeepSeek's weights. The first perplexity figure (November 12–13) puts the official weights at 4.54 and the 64 GB file at 7.30, which is 60.8% higher; the speaker treats that as about ±5 points because the two were measured on GPU and CPU. The same developer's Nemotron 30B squeezed to 13.3 GB rose only 6.92%. A viral 99.15% cosine-similarity figure refers to one tensor of that Nemotron model.
- **[09:56–12:43]** Atomic Chat's ladder of community quants, measured against the 4.54 reference: 64 GB is 61% worse, 65 GB 41%, 79 GB 21%, 97 GB 8%, 110 GB under 3%, and DeepSeek's native 4-bit at 144 GB within 0.2%. The damage concentrates at the small end. The developer's README compares the 64 GB build to a larger Q2 file, but Unsloth's 90 GB UD Q2 scores 5.16 (13.6% off).
- **[13:10–15:57]** A 64 GB DDR5 kit costs about $1,000 and 96 GB about $1,460. At 96 GB the bits-per-weight ceiling rises to 2.84 and the 79 GB file is 21% off instead of 61%. AMD's spec lists 96 GB for the 9955HX, and the README sets desktop context to 32K by default and recommends 96 GB or more for 256K. The speaker's cost math: 30 days of nonstop generation is about 22.4M output tokens, roughly $13.47 at quoted DeepSeek API prices, against $7.44–$10.15 of electricity. Local use buys privacy, offline access, and no rate limits, not savings.
- **[15:57–18:54]** Independent runs: Mr. Kraken (November 11) got 6.35 tok/s on a Ryzen 7 9800X3D on native Windows 11 (8.04 with four experts), and Kevin Blow (November 12) got 8.11 tok/s on a Ryzen 9 9950X3D with 128 GB DDR5-6000 on a refusal-removed variant. The speaker corrects one post: 27.55 is prefill speed, not decode. He estimates the laptop uses about 28 GB/s of roughly 75 GB/s available bandwidth (about 37%), so faster RAM alone would not change decode much.
- **[18:54–22:05]** Prefill, the reading speed, is the coding bottleneck: about 36–37.6 tok/s cold, falling to about 30.7 at roughly 3,000 tokens. Claude Code's 2,776-token tool list alone takes about 77 s to read, and a 20,000-token session takes over nine minutes. The project's saved state restores the tool list in 10.4 ms, but new files still read at prefill speed. On the same chip, AVX-512 vs AVX2 changed decode little (8.48 vs 8.41 tok/s), so AVX-512 mainly helps prefill.
- **[22:05–24:11]** The fastest 64 GB entry on the leaderboard is an M5 Max Mac at 20.7–23.6 tok/s, which the speaker attributes to unified memory and GPU use, so it is a different architecture. He also notes that DeepSeek retired V4 Flash 0731 from its API on September 10, the day V4.1 Flash launched, and now routes the old name to V4.1 Flash. The README says V4.1 Flash needs about 340 GB even at 2 bits, so local and API users are not running the same model.
- **[24:11–28:03]** Verdict: the best fit is someone who already owns a 64 GB Zen 4 or Zen 5 machine and wants private, offline drafting, summaries, or batch jobs and accepts the quality loss; for long, precise technical work, use a bigger file or a hosted API. The speaker's everyday pick is the developer's Nemotron 30B (22.44 tok/s on the laptop, 6.9% quality loss). He suggests an old server with 512 GB of DDR4 could run the native 144 GB file at 0.2% perplexity loss on stock llama.cpp, though its decode speed is unpublished, and he says 96 GB, not 64 GB, is the target.

## Concepts

- Mixture of experts: stored vs. active parameters
- Bits per weight and the memory ceiling for a given RAM size
- Perplexity as a quality proxy compared with headline benchmark scores
- Quantization ladder: file size vs. quality loss
- Prefill vs. decode on CPU-only inference
- Model versioning and API routing (V4 vs. V4.1)

## Relevance to the book

This source supports Chapter 02 (model families, quantization, open-weight licensing, and why headline benchmarks differ from measured quality loss) and Chapter 03 (hardware sizing: RAM as the hard limit, CPU-only inference, memory bandwidth, and prefill vs. decode). The local-vs-API cost arithmetic also fits the practical build decisions in Chapter 05. The figures are the speaker's arithmetic and third-party measurements as reported in a video published 2026-11-13; the speaker's own caveats (GPU vs. CPU measurement, unmeasured coding quality) should be carried over when citing.

## Transcript

The full transcript is
[`transcripts/transcript_wiMs92u-dk0.md`](transcripts/transcript_wiMs92u-dk0.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
