---
video_id: "6tihP50zlcE"
title: "Every Way to Get 512GB of VRAM for Local AI (at Full Context)"
channel: "Kai"
speaker: null
published: 2026-10-17
url: "https://www.youtube.com/watch?v=6tihP50zlcE"
duration: "PT22M27S"
topics:
  - local inference
  - kv cache
  - hardware sizing
  - mac studio
  - dgx spark
---

# Every Way to Get 512GB of VRAM for Local AI (at Full Context)

## One-sentence summary

Kai argues that shopping for 512 GB by model download size is the wrong math: KV-cache bytes per token vary about 100x between models, so DeepSeek V4.1 Flash needs only ~300 GB at full 1M context while GLM 5.3 and Muse Spark Open do not fit 512 GB at full context at all, and most buyers would pay back the hardware faster through an API unless the workload must stay on-premises.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:37–03:35]** The 512 GB figure traces to Meta's Muse Spark Open (816B) model card specifying two 512 GB M5 Ultra Mac Studios — a configuration not yet on sale — with DeepSeek V4.1 Flash a 510 GB download and GLM 5.3's popular 4-bit build 467 GB; Kai says coverage confuses download gigabytes with memory needed while a conversation runs.
- **[03:35–05:39]** KV-cache cost per token decides the budget: DeepSeek at 890 bytes/token costs under 1 GB per 1M tokens, Muse Spark Open about 64 KB/token (~69 GB), and GLM 5.3 about 88 KB/token at 16-bit (~94 GB), a roughly 100x spread for the same context length.
- **[05:39–07:18]** DeepSeek's 196B-parameter Engram lookup table need not sit in fast memory: Dwarf Star (by Antirez, as cited) reads rows from SSD on demand, so the 4-bit main weights (294 GB) plus 1M context total about 295 GB, not 512 GB.
- **[07:18–09:14]** A 512 GB M5 Ultra Mac Studio is estimated around $17,200 by linear extrapolation from the $4,000 96→256 GB step, and macOS by default exposes only ~3/4 of memory to the GPU (384 GB), so GLM 5.3 (435 GB) and Muse Spark (471 GB) do not load without a terminal limit that resets on reboot; a 512 GB M3 Ultra read a 62K prompt at 813 tok/s, about 22 minutes for 1M tokens before prompt caching.
- **[09:14–11:32]** Four DGX Sparks (128 GB each, $6,950 after Nvidia's price rise, $27,800 plus a $7,000–$9,000 switch) run DeepSeek at full 1M context in the cited Mia AI Labs recipe at 87.7 tok/s single-user and ~5,000 tok/s prompt reading, with a warning not to push allocation above ~92% per box; eight 64 GB Sparks would cost $39,992 for the same memory.
- **[11:32–13:24]** Four RTX Pro 6000 Blackwell Max-Q cards (384 GB total) beat the Sparks on DeepSeek as cited (249.1 tok/s, 17,982 tok/s reading a 32K prompt) because Engram stays off-VRAM, but at $16,000 per card ($64,000) versus $9.96/hour to rent four on RunPod ($64,000 ≈ 6,400 hours); eight such cards running GLM 5.2 still got only 49,600 tokens of context using 738 of 784 GB.
- **[13:24–16:48]** Cheaper memory trades money for time: a $6,000 EPYC build with 768 GB DDR (January 2025) would now cost $31,200 for the RAM alone and reads prompts slowly (40m30s for 500K tokens as cited); 16 used MI50s give 512 GB for roughly $2,900–$7,400 of cards at 12.2 tok/s, and Strix Halo boxes (128 GB, $3,879) run 2-bit DeepSeek at 14–15 tok/s with 41-minute 1M prompts.
- **[16:48–18:31]** For GLM 5.3, 435 GB of weights plus ~88 GB of 16-bit cache is 523 GB, so owners compress the cache (32K/64K/100K tokens at 16/8/4-bit on four Sparks) and scored 70.8% on Terminal-Bench 2.1 at 100K vs 81% full precision, with the cause of the drop not isolated; Muse Spark at 535 GB with context needs two machines (~$34,400 estimated), and Kimi K3 (1.56 TB) is out of this class entirely.
- **[19:03–22:06]** Against DeepSeek API pricing ($0.15/$0.60 per million read/written tokens as cited), four Sparks at single-user rate take almost 17 years to pay back ($1,659/year of API-equivalent output, plus ~$1,122/year electricity), or 4.3 years running 16 sessions constantly; Kai's framework is to pick the model first, ask its KV-cache bytes per token, and only then price hardware — using the API for Muse Spark Open and waiting for the real 512 GB Mac price and prompt speed.

## Concepts

- KV cache bytes per token as the real memory budget
- Download size (GB) vs runtime memory including context
- Engram / lookup tables streamed from SSD
- Unified-memory GPU limits on macOS
- Prompt (prefill) speed vs decode speed and prompt caching
- KV-cache compression and its quality risk
- Hardware payback vs API pricing and utilization

## Relevance to the book

Central to Chapter 03 on local inference hardware sizing, VRAM and KV-cache planning, and Chapter 05 on build-vs-API decisions for a working stack; also touches Chapter 02 on why model architecture (cache per token) drives hardware needs. Prices and owner benchmarks are as reported as of 2026-10-17, several for unreleased hardware, and must be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_6tihP50zlcE.md`](transcripts/transcript_6tihP50zlcE.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
