---
video_id: "QFWxR4Hcczc"
title: "Qwen 4 35B Runs on a 16GB Mac Mini. It Shouldn't"
channel: "Kai"
speaker: null
published: 2026-12-07
url: "https://www.youtube.com/watch?v=QFWxR4Hcczc"
duration: "PT27M30S"
topics:
  - local inference
  - Apple Silicon
  - mixture of experts
  - quantization
  - memory sizing
---

# Qwen 4 35B Runs on a 16GB Mac Mini. It Shouldn't

## One-sentence summary

Kai shows that Qwen 4 35B runs at about 32 tok/s on a 16 GB Mac mini from a 23.4 GB file because the question is how many bytes each token touches and how much GPU-wired memory is left, not file size against total RAM.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:18–03:05]** The September claim that 16 GB is a hard wall was right for dense models; file size versus RAM is the wrong measure for this model.
- **[03:05–04:27]** Decode speed on a dense model is bounded by memory bandwidth divided by the bytes read per token: Qwen 3 8B at 4-bit (~5 GB) on an M4 at 120 GB/s has a ceiling near 24 tok/s and measured 17.2.
- **[04:27–06:24]** About half of the IQ2 file (11.5 GB) is an n-gram lookup table that reads only ~18 KB per token, so llama.cpp can leave it on the SSD.
- **[06:24–07:55]** The mixture-of-experts core (~3.8B active of 35B) must stay in memory because the router picks different experts per token; it needs about 10.6 GB on the GPU side.
- **[07:55–09:21]** Hybrid linear attention keeps the KV cache at about 25 KB per token, roughly a sixth of the dense 8B model, so speed falls only ~9% at 16K context.
- **[09:21–11:12]** macOS lets the GPU wire about 12.7 GB of a 16 GB Mac, leaving roughly 2 GB of headroom, which supports a context of about 16K tokens.
- **[11:38–14:58]** Agents strain that budget: a ~19K-token system and tool prompt pushes the model into a slower 32K mode with a 3–4 minute first response, and default high-effort thinking adds minutes more.
- **[14:58–17:07]** Three groups measured the 2-bit quality loss differently (under 2 points, about 7 points, and a GPQA drop on smaller builds); short questions barely suffer, long reasoning does.
- **[17:07–19:04]** Rule of thumb: the n-gram table can live on the SSD, the experts cannot. Streaming experts from disk drops speed to roughly 5–18 tok/s.
- **[19:04–21:23]** The M6's higher bandwidth does not guarantee a speedup because decode is currently limited by kernel launch overhead; one software fusion change gained 35% on an M4 Pro.
- **[21:23–26:21]** For buyers, 24 GB (+$200) is the comfortable tier; buying a 16 GB Mac just to save money against API pricing does not pay off, and the reasons to buy one are ownership and privacy.

## Concepts

- Bandwidth-bound decode
- Bytes touched per token vs file size
- N-gram tables kept on SSD (mmap)
- Mixture of experts residency
- KV cache per token and hybrid linear attention
- macOS GPU wired-memory limit
- Reasoning effort and agent prompt overhead

## Relevance to the book

Directly supports hardware sizing and local model selection in Chapter 02 and running models with llama.cpp in Chapter 03. The agent prompt-overhead section is relevant to Chapter 04. The figures come from community reports cited in the video and are specific to builds from early December 2026.

## Transcript

The full transcript is
[`transcripts/transcript_QFWxR4Hcczc.md`](transcripts/transcript_QFWxR4Hcczc.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
