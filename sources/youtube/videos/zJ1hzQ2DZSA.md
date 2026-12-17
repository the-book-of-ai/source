---
video_id: "zJ1hzQ2DZSA"
title: "Stop Looking for DeepSeek V4.1 Flash 1214 Quants: I Just Found the Best One"
channel: "Kai"
speaker: null
published: 2026-12-17
url: "https://www.youtube.com/watch?v=zJ1hzQ2DZSA"
duration: "PT29M49S"
topics:
  - local-inference
  - quantization
  - hardware
  - model-selection
---

# Stop Looking for DeepSeek V4.1 Flash 1214 Quants: I Just Found the Best One

## One-sentence summary

Facing 229 Hugging Face repos for DeepSeek V4.1 Flash 1214 three days after release, Kai sorts them by the one number that matters on a home machine—download size minus the SSD-resident engram table—and finds that for a 128 GB + 24 GB rig the 1-bit Unsloth U-D-IQ1 file beats the 2-bit recipes on both quality per gigabyte and speed.

## Key claims

These are the creator's claims, summarized from the transcript; they have not been
independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript. Auto-captions garble some product and maker names; Unsloth's "U-D-IQ1" family, "Atomic Chat", "Maya" and "ISTA" below follow his usage.

- **[00:02–01:31]** Three days after DeepSeek released 1214, 229 Hugging Face repos claimed it as their base model, with contradictory claims about 1-bit and sub-Q4 quality. Download size is the first misleading number: the smallest Unsloth file is 233 GB, but 110.6 GB of that is the engram lookup table, a 196.6B-parameter table of which the model reads only a handful of rows per token. llama.cpp maps it straight from SSD, so 47.5% of the smallest file and 44.2% of U-D-IQ1 need not touch RAM.
- **[03:00–04:16]** What must fit is "everything else": attention layers, the router and the 384 experts per layer, of which six are active per token. Unsloth prints this as "other weights": 122.4 GB (U-D-IQ1S), 139.8 GB (U-D-IQ1M) and 165.3 GB (U-D-IQ2). Unsloth's own page quotes both ~64 GB (experts streamed from SSD) and ~128 GB+ (resident), which are the same file on very different machines.
- **[04:16–06:17]** Labels do not predict memory need. Four files badged "IQ2" range from 138.4 to 165.3 GB without the table—a 26.9 GB spread. Unsloth's 1-bit file (139.8 GB) and Atomic Chat's 2-bit IQ2 (138.4 GB) sit within 1.4 GB of each other. Atomic Chat's "smallest download" (IQ2 with a Q3 table) is 8.6 GB smaller on disk than its IQ1 but needs 17.5 GB more memory, because the saving comes from the SSD-resident part.
- **[07:04–13:59]** Cross-maker quality cards are not comparable: top-1 agreement numbers for 1-bit to 2-bit files range from 80.2% to 100% depending on reference (lossless copy, native weights, or DeepSeek's API), test mix and conversation count. On one benchmark where two recipes ran at the same memory (Unsloth's IQ1 at 139.8 GB vs ISTA's IQ2 at 138.2 GB across six benchmarks plus Aider Polyglot), the lower-label file led 85.55 vs 83.68 average and 42.1 vs 36.5 on Polyglot. Caveats: it was 1017 not 1214, ISTA's original build not Atomic Chat's adaptation, and Unsloth ran the test.
- **[14:48–16:30]** Inside Unsloth's 1214 ladder, going from U-D-IQ1 to U-D-IQ1M adds 2.52 points for 17.4 GB (0.145 points/GB) and cuts KL divergence by 36%; each later step buys about half or less per gigabyte. The whole ladder shifted down versus the channel's October 256 GB video: the "one different token in 11" figure now belongs to the 1-bit file.
- **[16:30–18:33]** Unsloth's "lossless" experts Q4 (56.9 GB without the table) is not magic: DeepSeek ships experts in MXFP4 (4-bit) and dense layers plus the table at 8-bit, so Q4 copies the experts bit-for-bit; the 305.6 GB Q8 file is not an upgrade. U-D-Q8 with the original 8-bit table fails to load on current llama.cpp builds (b12233-era builds read it silently as the wrong type on older ones). A bigger engram table (Q8 at 208.9 GB vs IQ4 at 110.6 GB) costs 98.3 GB of disk and no RAM, and cuts table error about 14×, but barely moves answers (average KL 0.0116 → 0.0118 on a 3-bit file).
- **[20:03–22:27]** Reported speeds are owner anecdotes. Basalt on an RTX 5090 + RTX 5060 Ti with 121 GB RAM hit 92.4 tok/s (chat) and 243.5 (structured) using U-D-IQ1 plus an 8 GB drafter. On an RTX 5090 + 248 GB RAM, M​​aya ran 35 tok/s write / 505 read against plain llama.cpp's 24 / 204. Two RTX 3090 Ti with 128 GB DDR5 ran Atomic Chat IQ2 in Maya at 60–70 tok/s. An RX 7900 XT (20 GB) with 54 GB RAM managed 6.5 tok/s, about 10 tuned. Reading speed, not writing speed, dominates agentic use and is rarely reported.
- **[23:15–25:47]** A 16 GB card + 64 GB RAM (80 GB) cannot hold any 1214 file's "other weights"; experts stream from SSD and the drive caps speed. One 5060 Ti measurement: 12 tok/s at 128 GB RAM, ~0.25 tok/s at 64 GB. At 64 GB RAM + gaming GPU, he argues a smaller model or DeepSeek's API ($0.15/M in, $0.60/M out off-peak) beats this model on anything with a deadline. For 128 GB RAM without a big card, Maya XS (116.8 GB in memory) fits with ~11 GB spare. With 256 GB unified memory, the MLX OQ2.5E build keeps the table on SSD. With 300 GB+ fast memory, Q4 is the shipped model itself.
- **[26:34–29:27]** Three questions to apply to any future release: (1) what is the size without the engram table versus your RAM+VRAM; (2) what reference and test was each percentage measured against; (3) can the test even show a loss (a full model scoring 100 leaves no room). His rule: pick the largest file that fits without the table, leaving a few GB for system and context. For 128 GB RAM + 24 GB card (152 GB), that is U-D-IQ1 at 139.8 GB in memory, ~250 GB on SSD including the table, with ~12 GB spare and room for the 8 GB drafter; add the Q8 table if there is another 98 GB of disk. Above that tier: IQ2 at 165, Q2 at 200, IQ3 at 262, Q4 at 298.

## Concepts

- Memory-mapped SSD lookup tables (engram table) versus resident experts
- "Other weights" as the real fit number for MoE quants
- Top-1 agreement, KL divergence and why cross-card percentages are not comparable
- Quality per gigabyte across a quant ladder
- MXFP4 native experts and bit-exact Q4
- Encode-side table precision as a disk-for-accuracy trade
- Read versus write speed in agentic use

## Relevance to the book

Chapter 03 (Running a Model) is the core: this is a worked method for deciding whether an MoE model fits, separating mmap'd SSD tables from resident RAM, reading a quant ladder by points per gigabyte, and judging benchmark claims by reference and test design. Chapter 05 (Building a Working Stack) covers the engine and hardware memo: expert split across GPU and RAM, drafter costs, and why read speed and engine choice (llama.cpp vs Maya vs Basalt) change throughput more than the card.

## Transcript

The full transcript is
[`transcripts/transcript_zJ1hzQ2DZSA.md`](transcripts/transcript_zJ1hzQ2DZSA.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
