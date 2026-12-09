---
video_id: "RlRC_6hbBHc"
title: "Xiaomi & DeepSeek Just Solved the Biggest Bottleneck in Your Local AI"
channel: "Kai"
speaker: null
published: 2026-10-01
url: "https://www.youtube.com/watch?v=RlRC_6hbBHc"
duration: "PT14M26S"
topics:
  - kv cache
  - prefill
  - agent workloads
  - model architecture
---

# Xiaomi & DeepSeek Just Solved the Biggest Bottleneck in Your Local AI

## One-sentence summary

Kai argues that DeepSeek's and Xiaomi's near-simultaneous designs matter less for shrinking KV-cache memory than for halving the cost of reading new input, because agent workloads generate little text but constantly process long new observations. He advises judging models by prefill speed and time to first token, while noting long-context recall is not yet proven for the split designs.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:36–03:13]** DeepSeek V4.1 Flash was headlined as holding 1M tokens in 0.93 GB and Xiaomi's HySparse 2 (transcript: "Highsparse 2") as a 4.5× memory shrink, but the two ratios compare each lab against its own previous design at different precisions/settings, so they are not a head-to-head race.
- **[03:13–04:41]** Both papers open by saying storage was not the main problem: agent workloads are input-heavy, generating short actions and processing long observations such as test output and logs.
- **[04:41–06:15]** Reading is split between cheap KV-cache hits (cited at ~$0.003 per million tokens on DeepSeek) and cache misses for new text (~$0.15 per million, ~50× more), because new input must be processed through every layer from scratch.
- **[06:15–07:38]** Both labs adapt the YOCO ("you only cache once") idea from Microsoft Research and Tsinghua University (May 2024): the bottom half of the network reads the prompt into shared notes and the top half only generates, roughly halving reading cost; DeepSeek's 40-layer version uses 20 reading layers and cites 8B active parameters per read token versus 16B per written token.
- **[07:38–09:02]** Only four of DeepSeek's 40 layers keep context-growing notes, giving ~890 bytes/token storage; Xiaomi's 49-layer version exits prompts at layer 25, claims 5× fewer operations to process a 1M-token prompt, and could let a reading machine skip loading the top half entirely.
- **[09:02–10:40]** Kai attributes the convergence partly to shared lineage (a Xiaomi model lead who helped build DeepSeek V2), notes a LocalLLaMA user grafted the idea onto a smaller Qwen model within a day, and says the design is claimed as the core of Xiaomi's next model while DeepSeek already shipped it in V4.1 Flash.
- **[10:40–11:55]** In one cited beta build, 99.5% of 11.59M tokens were cache hits yet the 0.5% new tokens were still almost a fifth of the input bill, illustrating why halving new-input reading matters as cached reading gets cheaper.
- **[11:55–13:15]** Locally, a cited 512 GB M3 Ultra read at ~450 tok/s regardless of context, so 100k tokens took nearly 4 minutes and 1M tokens ~39 minutes before the first output token despite sub-gigabyte cache storage; recall caveats include Xiaomi's sub-60% recall score, no standard DeepSeek recall test, and user reports of forgetting past ~400k tokens.

## Concepts

- KV cache storage vs cache hit/miss cost
- Prefill (reading) vs decode (writing)
- YOCO / encoder–decoder split inside a transformer
- Input-heavy agent loops
- Time to first token as the practical bottleneck
- Long-context recall as the unsolved remainder

## Relevance to the book

Supports Chapter 02 (Models) on architecture and context-window claims, Chapter 03 (Running a Model) on prefill speed and local waiting time, and Chapter 04 (Agents and Harnesses) on why input-heavy agent loops are billed and bottlenecked differently from chat. Figures are the speaker's reading of the two papers and cited user reports and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_RlRC_6hbBHc.md`](transcripts/transcript_RlRC_6hbBHc.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
