---
video_id: "P1K36q76Uzk"
title: "Is 8GB VRAM enough for 27B models? Tested"
channel: "Kai"
speaker: null
published: 2026-09-21
url: "https://www.youtube.com/watch?v=P1K36q76Uzk"
duration: "PT18M42S"
topics:
  - quantization
  - local inference
  - vram
  - benchmarks
---

# Is 8GB VRAM enough for 27B models? Tested

## One-sentence summary

Kai argues Prism ML's Bonsai 2 makes a 27B Qwen model genuinely usable on 8–12 GB cards and beats other ~2-bit options by about 12 points, but its 98.2% retention headline is measured against full precision at maximum reasoning effort, while the Q4 build most people already run scores slightly higher, is faster in realistic agent work, and is the better choice at 16 GB or more.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:50–02:09]** Prism ML shipped Bonsai 2 on September 17th as a 27B model in 5.95 GB claiming 98.2% of full-model performance, based on Qwen 3.8 27B, which is 53.8 GB at 16-bit and normally needs two GPUs or a 64 GB Mac.
- **[02:58–03:24]** At 5.95 GB the file is about 9x smaller (53.8 / 5.95 = 9.04), so a 12 GB RTX 3060 or an 8 GB card can run a model class previously priced around $300 used cards being excluded.
- **[03:24–05:35]** The method is ternary quantization with blockwise Hadamard rotation: weights become -1, 0, or +1 after the rotation spreads outlier values, with one 16-bit scale factor per 128 weights, landing at about 1.75 bits per weight.
- **[05:35–07:21]** Against the honest baseline, Prism ML's own 14-benchmark suite averages 86.32 for full precision, 84.78 for Bonsai 2 (the 98.2% figure), and 85.18 for the UD-Q4 build — Q4 beats Bonsai by 0.4 points while being about 17.6 GB, roughly 3x larger.
- **[07:21–08:52]** Bonsai scores above the uncompressed model on five benchmarks (e.g. AIME26 95.83 vs 94.58), which the speaker reads as measurement noise on small test sets rather than added knowledge; no confidence intervals were published and no outside party had reproduced the full suite.
- **[08:52–10:54]** The 98.2% figure is at maximum reasoning effort, falling to 96% at medium; a cited pelican-on-a-bicycle test burned 22,276 reasoning tokens and 21 minutes at max effort, which at Prism ML's reported 91.1 tok/s on a 4090 (47 tok/s on M5 Max) means minutes of thinking before output.
- **[10:54–12:22]** On long-horizon agent benchmarks retention is far lower: Terminal-Bench 2.1 at 52.8 vs 69.7 (75.8%) and SWE-bench Verified at 60.8 vs 80.6 (75.4%); one independent tester also saw failures on reconciliation and irreversible-action tasks, including deleting live rows.
- **[12:22–14:00]** Reported throughput (129.9 tok/s on a 5090, 47.0 on M5 Max) is TG128 from a near-empty context; in realistic long-context conditions testers saw teens to low 20s tok/s versus 40–60 for Q4, with one debugging task taking 27 minutes versus under 15 for Q4.
- **[14:00–15:18]** Bonsai 2 needs Prism ML's own fork (Prism build 10658 or newer); stock llama.cpp, Ollama, and ordinary MLX loaders fail silently and can produce fluent but wrong output, so the speaker recommends only the official demo repo and verifying the build string.
- **[15:18–17:31]** On an 8 GB card measured use was 7.4 GB at 4,000 tokens context and about 12.9 GB at the full 262,144-token context; for 8–12 GB users the real alternative is a 9B model or the IQ2 build at 72.59, so Bonsai's 84.78 is a 12.19-point win at that tier.

## Concepts

- Ternary quantization and Hadamard rotation for outliers
- Bits per weight vs file size vs actual VRAM including KV cache
- Full-precision vs Q4 as the honest comparison baseline
- Benchmark variance and vendor-reported retention
- Reasoning tokens as an uncompressed cost
- Silent loader failure in llama.cpp / MLX forks

## Relevance to the book

Supports Chapter 02's discussion of quantization and benchmark claims, and Chapter 03's guidance on VRAM sizing, KV-cache costs, and choosing between Q4 and aggressive low-bit builds for local inference. Most performance figures are vendor or single-tester measurements as of the video date and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_P1K36q76Uzk.md`](transcripts/transcript_P1K36q76Uzk.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
