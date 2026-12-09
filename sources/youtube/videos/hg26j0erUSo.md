---
video_id: "hg26j0erUSo"
title: "I Tested Every Qwen3.8-27B Quant: Here’s the Best One For Your GPU"
channel: "Kai"
speaker: null
published: 2026-09-01
url: "https://www.youtube.com/watch?v=hg26j0erUSo"
duration: "PT14M40S"
topics:
  - quantization
  - qwen
  - local inference
  - kv cache
---

# I Tested Every Qwen3.8-27B Quant: Here’s the Best One For Your GPU

## One-sentence summary

Kai argues that for Qwen3.8-27B the label's average bits matter less than what the quant packer chose to protect — above all the gated DeltaNet state — and less than KV cache precision and reasoning settings, recommending protected 4-bit builds as the floor, Q8-or-better cache, and specific files per VRAM tier.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:36]** A badly quantized model fails silently: tokens stream, GPU and temperatures look fine, and only a side-by-side comparison with full precision showed the speaker he had run a compromised build for about two weeks; the model in question is Alibaba's dense 27B Qwen3.8, released August 14th.
- **[01:36–02:52]** The BF16 original is a 55 GB file; quantization compresses each weight to fewer bits to fit a GPU, and the naive rule of buying the biggest file that fits is dangerous for this architecture.
- **[02:52–04:26]** Of its 64 layers, only 16 are regular attention and 48 are gated DeltaNet linear attention carrying a running state; over-compressing that state leaves a model that loads and generates normally but gradually loses the thread on long, multi-step work.
- **[04:26–06:02]** Good quants protect the output layer, attention value projections, and down projections at 5 bits or better: the Ridge quant (11.7 GB) refuses to compress the DeltaNet state, Unsloth's approach is dynamic, and Bartowski's importance-matrix calibration used a corpus that was 63% tool-calling traffic; Atomic Chat's KL numbers put its 4-bit build at 96% top-token agreement with the full model and 8-bit at 98.9%.
- **[06:02–07:36]** In Quesma's roughly $3,000 independent run across GPQA Diamond, IFBench, and TerminalBench, 4-bit matched full BF16 on TerminalBench outright and instruction following held down to 2-bit, while both 1-bit builds scored around random guessing on reasoning (the smaller below random); the speaker's conclusion is 4-bit is the floor, 8-bit is splitting hairs, and 1-bit is a science experiment.
- **[07:36–09:03]** The speaker's own two-week mistake was a copied launch line setting the KV cache to Q4: a cited measurement on a different 7B coder model found Q8 cache output 81.6% similar to full precision but Q4 cache only 8.3% similar, with throughput dashboards staying green; at short context Q4 cache saved only 112 MB, so he recommends Q8 or full-precision cache.
- **[09:03–11:03]** Per-card picks: on 24 GB (RTX 3090/4090), Unsloth's UDQ4KXL at 17.92 GB leaves about 7 GB, enough for 32–64K context at an 8-bit cache; on 32 GB, the Q6 or Q8 variant; on 16 GB, Bartowski's IQ4XS; at 12 GB or less, run a smaller model instead, since 2-bit builds disagree with the full model on worse than one in eight tokens; vision needs the separate projector file, and downloads should be pinned because Unsloth replaced its builds on August 19th.
- **[11:03–13:17]** Three settings matter more than Q4 vs Q6: reasoning effort (the model defaults to its highest mode; one SVG prompt used 22,276 thinking tokens and one job fell from 21 minutes to 137 seconds with reasoning off), the built-in draft-MTP speculative decoding (self-reported 31–41 tok/s on a 3090, but flat at 5.8 tok/s on an M4), and the jinja/chat-template flag, without which multi-turn history degrades.
- **[13:17–14:05]** The best independent benchmark was run against files that have since been replaced and with the KV cache at full precision, so the speaker treats every benchmark as a snapshot: what stays stable is the ordering — what the packer protected, then cache precision, then reasoning length, and only then the number in the file name.

## Concepts

- Quantization and bits per weight
- Gated DeltaNet / linear attention state sensitivity
- Importance-matrix (imatrix) calibration and dynamic quants
- KL divergence and top-token agreement vs task benchmarks
- KV cache quantization
- Speculative decoding with a built-in draft (MTP) head
- Reasoning effort as a latency/cost setting
- Pinning model file revisions

## Relevance to the book

Directly supports the quantization guidance in Chapter 02 (Models) and the local-inference practice in Chapter 03 (Running a Model), especially silent quality loss from weight and KV cache compression. File names, sizes, and benchmark figures are the speaker's as of 2026-09-01, several already superseded in the video's own telling, and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_hg26j0erUSo.md`](transcripts/transcript_hg26j0erUSo.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
