---
video_id: "ugKAkCVBcz0"
title: "I Tested Every Best Local AI For GPU (8GB TO 24GB VRAM)"
channel: "Kai"
speaker: null
published: 2026-10-21
url: "https://www.youtube.com/watch?v=ugKAkCVBcz0"
duration: "PT16M1S"
topics:
  - local models
  - quantization
  - vram
  - mixture of experts
  - model selection
---

# I Tested Every Best Local AI For GPU (8GB TO 24GB VRAM)

## One-sentence summary

Kai argues that GPU "best model" tier lists miss the point: the specific quantized file (its bit allocation and who made it) and whether it fits in VRAM matter more than the model name, and mixture-of-experts models can run usably by keeping most experts in system RAM. He gives card-by-card picks for 8, 12, 16 and 24 GB. His closing rule is to check system RAM on 8 GB cards, leave VRAM headroom for the desktop and context on 16 GB, and judge speed by time per finished task rather than tokens per second alone.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–01:15]** The speaker's own first local setup took about 2.5 hours to produce one page of output, and the cause was the wrong file rather than the wrong model. The argument: the file matters more than the model name.
- **[01:15–03:19]** Rule of thumb: at common 4-bit compression a model costs a little over 0.5 GB per billion parameters (Qwen 3.8 27B at Q4 is a 16.46 GB file). Speed is set by memory bandwidth: an RTX 3090 (936 GB/s) gives a ceiling near 57 words/s for that file, and one user measured 41. Spilling into dual-channel DDR4 (about 51 GB/s) is roughly 18× slower.
- **[03:19–04:57]** Mixture-of-experts models behave differently. Qwen 3.6 35B-A3B has a 22 GB 4-bit file but reads under 2 GB per token (about 3B active parameters), roughly a ninth of the per-token memory traffic of the dense 27B model. That makes it workable with experts in RAM, so dense models want to fit in VRAM while MoE models mainly need enough RAM.
- **[04:57–06:26]** On 8 GB, an RTX 4060 running the 27B model managed 4.2 tokens/s (the speaker's 2.5-hour page). An RTX 2060 with 6 GB VRAM and 32 GB of DDR4, keeping experts in RAM, ran the 35B MoE at about 23 tokens/s and finished the same job in 27–42 minutes. The speaker says 32 GB of RAM is the real requirement for that file. For chat only, Gemma 4 12B at Q3 (5.69 GB) fits on the card.
- **[06:26–08:05]** A promotional segment for Chat LLM by Abacus AI (about $10/month). The speaker suggests running five of your own prompts through the local model and a set of hosted models to see whether the local file is good enough. The transcript does not state a sponsorship arrangement.
- **[08:05–10:05]** At 12 GB, Qwen 3.8 27B becomes usable only at 2–3 bits, and the uploader matters. Two 2-bit builds from different makers fixed 16 and 7 of 20 real Python bugs in the speaker's test, and a larger 8.98 GB file performed worst. ISTA's build (an Austrian lab that searches for per-layer bit allocation) scored 29/30 on AIME against 26 for a similar-size Unsloth 2-bit build, and 84.85 vs 76.26 on GPQA, figures the speaker flags as ISTA's own. Liquid AI's LFM 2.5 24B ran at 87 tokens/s on a 3060 but fixed only 8 of 20 bugs.
- **[10:05–11:40]** At 16 GB, the default Q4 file (16.46 GB) does not fit in practice: the card holds about 17.18 GB, and the Windows desktop takes 1–2.3 GB, so the model silently spills to RAM. ISTA's 3.5-bit build (11.77 GB) matched the full model on two of three tests in ISTA's table. The context cache also needs memory, and across 189 benchmarks a bigger file with a 4-bit cache beat a smaller file with a full-size cache, though the speaker says Gemma models need full-size caches.
- **[11:40–13:11]** At 24 GB, Qwen 3.8 27B at Q4 with a 128K context at 8-bit uses about 21 GB and runs about 41 tokens/s on a 3090. Nvidia's new Nemotron 3.5 Bolt (74B total, 9B active, trained to recover quality after 2-bit compression) takes about 23.75 GB with its vision module, leaving roughly 2 GB of headroom. Nvidia's chart compares it with Qwen 3.6 35B and omits the 27B model. The speaker suggests a few weeks of real-world testing first.
- **[13:11–14:47]** Tokens/s is not time to answer. A reasoning model can spend about 20,000 thinking tokens on one prompt: about 80 minutes at 4.2 tokens/s versus about 8 minutes on a 3090. A 3090 Founders Edition's memory reached 112°C under load; capping it at 270 W with fans at 100% kept it in spec but cost about 30% of speed.
- **[14:47–15:57]** Recommendations: 8 GB, check RAM first (32 GB or more) for the 35B MoE, otherwise use Gemma 4 12B for chat only. 12 GB, ISTA's 3-bit build if context fits, otherwise the 2-bit. 16 GB, ISTA's 3.5-bit build instead of the default Q4, and shrink the context cache before the model. 24 GB, plain Q4 with long context. The closing rule: check who made the file before how many bits it has.

## Concepts

- Quantization and per-layer bit allocation
- Mixture of experts: total vs active parameters
- Memory-bound token generation and spill to system RAM
- VRAM headroom for the desktop, context and KV cache
- Reasoning tokens vs tokens per second
- Model file maker vs bit count

## Relevance to the book

This source supports Chapter 02 (Models), on quantization, MoE architecture and why vendor and uploader benchmarks need checking. It supports Chapter 03 (Running a Model) on VRAM sizing, RAM spill and context-cache trade-offs. It also suggests the Chapter 05 method of testing with your own prompts before trusting a benchmark. Most figures are the speaker's own tests or vendor-reported numbers, and some are flagged as such in the video.

## Transcript

The full transcript is
[`transcripts/transcript_ugKAkCVBcz0.md`](transcripts/transcript_ugKAkCVBcz0.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
