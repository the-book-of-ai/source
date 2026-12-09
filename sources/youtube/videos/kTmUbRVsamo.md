---
video_id: "kTmUbRVsamo"
title: "What’s the Best AI Model Your GPU Can Actually Run?16GB to 1TB  VRam"
channel: "Kai"
speaker: null
published: 2026-11-02
url: "https://www.youtube.com/watch?v=kTmUbRVsamo"
duration: "PT29M21S"
topics:
  - hardware sizing
  - quantization
  - open-weight models
  - cloud vs local
---

# What’s the Best AI Model Your GPU Can Actually Run?16GB to 1TB  VRam

## One-sentence summary

Kai argues that the usual "more memory, smarter model" chart hides a memory ladder where most doublings (64 GB, 512 GB) buy better-preserved copies of the same model, and that the real gains come at 32 GB, 128 GB, and a 1 TB tier that holds Moonshot's Kimi K3.1 Pro if its weights ship as promised. His advice is to rent a model first and buy hardware only for a specific reason, such as compliance, sustained multi-agent volume, or owning the weights.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:48–03:53]** The usual framing ties memory to benchmark score. Using the Artificial Analysis Intelligence Index, the speaker cites Claude Opus 5.5 (max) at 58.4, Qwen 3.8 27B at 20.1 and DeepSeek V4.1 Flash at 32.5, then argues the rising curve has three flaws: it averages over doublings that changed nothing, some scores come from an older index version, and one model on the top rung sits 13.5 points above the previous ceiling.
- **[03:53–06:03]** 16 GB: the best option is Qwen 3.8 27B. Its 4-bit weights (about 17–18 GB) do not fit once a conversation starts, so owners run 3-bit (12–13 GB); one owner reports 45 tok/s on short prompts and 31 tok/s at a 55K context on an RTX 5060 Ti. On a Mac, macOS gives the GPU about three quarters of memory by default, leaving a 16 GB machine roughly 12 GB, enough only for Gemma 4 12B. 32 GB: the same 27B model at 20.1, now with all four bits and a 128K context window.
- **[06:03–08:21]** 64 GB: the 27B runs at 8-bit with a 256K context in about 46 GB, still scoring 20.1. The speaker's real argument for this tier is concurrency: one owner reports up to 10 simultaneous sessions at about 150 tok/s combined, while a single session runs about 10 tok/s on a 64 GB M5 Pro Mac mini. He would skip it unless running several agents.
- **[08:21–11:03]** 128 GB: the first rung that buys a smarter model. GLM 5.3 Flash (320B total, 18B active) scores 27.8; Qwen 3.8 FlashNext has no score on the current index. On a Mac, the default GPU share (about 103 GB) is smaller than the 4-bit FlashNext build (about 111 GB), so the run silently uses a smaller build unless a terminal command raises the limit. Reported speed is about 69 tok/s on an M5 Max.
- **[11:03–13:51]** 256 GB: DeepSeek V4.1 Flash (552B total) scores 32.5. Its roughly 196B-parameter lookup table can stay on SSD, so the 3-bit build of the rest is about 233.5 GB and agrees with full precision 95.1% of the time (speaker's figure). The default Mac memory split (about 206 GB) still blocks that build, and the speaker says the same terminal setting decides between 27.8 and 32.5 on one machine. Reading a 32K-token prompt takes 18–80 s on the Mac versus about 15 s on two DGX Sparks.
- **[13:51–15:24]** 512 GB: DeepSeek at 4-bit (about 298 GB) keeps the same 32.5 score but agrees with full precision 98.5% of the time. GLM 5.3 (753B) scores 31.7. The speaker argues two 256 GB Mac Studios ($21,598 together) cost $701 less than one 512 GB unit ($22,299) and link over Thunderbolt 5.
- **[15:24–18:43]** 1 TB: the earlier models here score lower (Mistral Large 4 at 26, Inkling at 12.5, Nemotron 3 Ultra at 11.8). Moonshot's Kimi K3.1 Pro scores 46.0 on the new index, 13.5 points above DeepSeek, with weights promised for November 4. The full file is expected near 1.56 TB; the speaker cites Unsloth's 2-bit builds of the earlier Kimi K3 (861 GB and 711 GB, agreeing with full precision 90.4% and 84.1% of the time) and says four 256 GB Macs could hold the smaller one. He notes that nobody outside Moonshot has measured the 2-bit score.
- **[18:43–20:45]** On a PC, the Strata engine splits a model across GPU, system RAM and SSD. The speaker reports a 2-bit Flash Next writing 94 tok/s on an RTX 5070 with 12 GB VRAM and 64 GB RAM, DeepSeek at 4–6 tok/s on the same box, and 9–11 tok/s on an older RTX 3060 box. He flags Strata's default 8,192-token context as too small for serious agent work.
- **[20:45–25:09]** Renting runs the opposite way from buying. On OpenRouter, Qwen 3.8 27B costs about $1.875 per million output tokens and GLM 5.3 Flash about $0.092. Per task, the speaker's benchmark-suite estimates are about $3.53 for Qwen 3.8 27B and about $0.60 for DeepSeek. Kimi K3.1 Pro ($10 per million output tokens) is the exception: eight DGX Sparks ($55,600) would need about 5.6B tokens to break even. Speed is the other ceiling: Kimi's 104B active parameters read about 52 GB per token, and the one published 8-Spark test reached 2.2 tok/s, about 14 times slower than Kimi's API (median 31 tok/s).
- **[25:09–28:47]** The speaker's three cases for owning hardware are regulated data that cannot leave the premises, sustained multi-agent volume that amortizes hardware across sessions, and control over the weights (fine-tuning, study, protection against withdrawal), for which a terabyte is the smallest rung holding the top open model. For everyone else, he says, rent first, then buy the smallest rung that fits the model you need: 32 GB for the 27B, 128 GB (plus the Mac setting) for the first real intelligence step, and 256 GB for DeepSeek. He calls 512 GB a flat step and 1 TB worth it only if the weights arrive.

## Concepts

- Quantization bit-width and agreement with full-precision output
- Apple unified memory: the GPU's share of system RAM
- KV cache and concurrent sessions
- Mixture of experts: total vs active parameters
- Memory bandwidth as the decode ceiling
- Per-token vs per-task cost; rental vs hardware pricing

## Relevance to the book

Chapter 03 (Running a Model) is the main fit: memory tiers, quantization, the Mac memory split, KV cache and concurrency, and hardware sizing. Chapter 02 (Models) benefits from the model-by-model scores and the benchmark-index caveats, and the rent-first and per-task arguments inform Chapter 05's evaluation guidance. Most figures are the speaker's, based on index scores and prices as of early November 2026, and should be rechecked before citing. The video's DeepSeek V4.1 Flash size (552B total) conflicts with the companion video on the same model name (763B); check the size against the model card before citing either.

## Transcript

The full transcript is
[`transcripts/transcript_kTmUbRVsamo.md`](transcripts/transcript_kTmUbRVsamo.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
