---
video_id: "tWQDeS3EXxk"
title: "I ran Qwen3.8 27B on single 8GB Card!"
channel: "Kai"
speaker: null
published: 2026-11-26
url: "https://www.youtube.com/watch?v=tWQDeS3EXxk"
duration: "PT28M53S"
topics:
  - quantization
  - kv cache
  - consumer gpus
  - local inference
---

# I ran Qwen3.8 27B on single 8GB Card!

## One-sentence summary

Kai argues that Qwen 3.8 27B can now run usefully on an 8 GB GPU because November's aggressive quantizations shrank the weights, but the real limit is the KV cache (the conversation's memory) and the reasoning tokens the model writes by default. He concludes that the right file depends on the job: a stock-llama.cpp file for chat with thinking off, Bonsai 2.5 for agent work with a 4-bit cache, and a community fork for RTX 30-series owners on Linux. He also says renting the full model is far cheaper than buying hardware for most people.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:14–02:26]** Four outside teams compressed the 54.66 GB model in a 13-day window in November: Unsloth (November 11), two more on November 20 (including Nari Q), and Prism ML's Bonsai 2.5 (November 24). Prism ML's 5.93 GB Bonsai 2 already existed in September. The speaker's earlier view: weights compress about nine times, but reasoning tokens do not compress at all.
- **[03:51–05:29]** Bonsai 2.5 scores 54.2 across three agent coding benchmarks vs 60.5 for the full model (about 90%); tool calling is 77.2 vs 77.7. Baselines differ by team: the same full model scored 30.1 at Prism ML and 39.8 at Nari Q on one bug-fixing benchmark, so the speaker says to compare only within a single table.
- **[05:29–07:48]** Out-of-memory crashes come mainly from the KV cache. Of 64 layers, 16 use classic attention, storing 4 KV heads of 256 values at 2 bytes per token: about 64 KB per token. By the speaker's math, 1 GB holds about 16,384 tokens at full precision, about 31,000 at 8-bit, and about 58,000 at 4-bit.
- **[07:48–09:23]** On an 8 GB card, the desktop, browser and file sizes eat the budget. A file listed as 7.63 GB (decimal) uses about 7.10 GB (binary). Remaining room: under 0.9 GB for the smallest Unsloth file, about 2.5 GB for Bonsai 2.5, and the most aggressive fork keeps 6.22 GB of weights on the card with embeddings in system RAM.
- **[09:56–10:33]** Thinking consumes that room. Qwen 3.8 27B uses X-high reasoning by default; on one hard question its reasoning ran about 15,000 tokens before the reply. Prism ML advises reserving up to 16,384 tokens for the reply.
- **[11:13–12:55]** Unsloth's UD-IQ2 (7.63 GB) loads in stock llama.cpp and LM Studio. One user reported about 18 tok/s on a GTX 1080 Ti with an empty chat, falling to about 15 at 13,800 tokens. On the official bug-fixing table it scores 17.7 vs 30.1 for the full model (about 59%).
- **[13:14–15:08]** Bonsai 2.5 forces weights to -1, 0 or +1 with a Hadamard rotation, about 1.76 bits per weight. One user ran it as a coding agent on an 8 GB RTX 5060 laptop GPU with 16 GB RAM and a 54,000-token window, reporting 75 of 78 passes across 26 tasks at over 70 tok/s. The speaker compares that to 4–5 tok/s for the full 27B in September.
- **[15:08–16:35]** Bonsai's three formats: one needs Prism ML's fork; another runs on stock llama.cpp only if the build is recent. Older builds load it silently and produce confidently wrong output. Two more costs: the server's default multi-slot setup (9.5 GB dropping to 7.8 GB with one slot) and llama.cpp's default randomness filter, which the speaker says hurts this model's scores.
- **[16:35–18:21]** A solo developer's llama.cpp fork tuned for RTX 30-series cards (transcribed as "Llama Ampere") uses 2.09-bit weights (6.22 GB), keeps older KV cache at 3–4 bits, and reports a measured peak of 7,657 MB at a full 204,640-token context on an 8 GB card, against a 7,692 MB ceiling.
- **[18:48–21:07]** Speed claims: 41.4 tok/s at a 100K-token context on an RTX 3070 over PCIe 4, and 35.7 on a PCIe 3 system with a newer build. A cold 100K prompt takes about 6.5 minutes; with the prompt cache, the first word arrives in under a second.
- **[21:07–23:30]** Caveats: that fork's file is a third-party uncensored fine-tune ("Swift 1.5") under its own license, and it loads only in the fork. The 93% match is against that fine-tune, not stock Qwen. Benchmarks were run at 6K–12K context, not 200K, and every number is self-reported by a solo developer. Nari Q's 8.44 GB file matches full precision but needs a fork and was not tested on GeForce cards.
- **[24:02–27:50]** Alternatives and recommendations: a mixture-of-experts model with system-RAM offload (23 tok/s on a 6 GB RTX 2060 with 32 GB RAM, per an October video) needs a lot of RAM; renting full 16-bit Qwen on OpenRouter costs about $1.50 per million output tokens, under $0.40 for an hour at 70 tok/s. For 8 GB NVIDIA plus 16 GB RAM: Bonsai 2.5 with one slot, randomness filter off, 4-bit cache and about 50,000 tokens. For RTX 30-series on Linux: the fork. For the simplest setup: Unsloth's file, 14,000-token window, thinking off.

## Concepts

- KV cache ("notebook") and tokens per GB of VRAM
- Quantization: 2-bit and ternary-style weights, Hadamard rotation
- Decimal vs binary gigabytes in file sizes
- Default reasoning effort and reserved output tokens
- Prompt caching for long contexts
- Mixture-of-experts offload to system RAM
- Engine build version compatibility

## Relevance to the book

This source supports Chapter 03 (Running a Model) most directly: VRAM sizing for a small card, KV-cache budgets, engine versions and settings that change results. It supports Chapter 02 (Models) on quantization trade-offs, benchmark-harness mismatch, and license caveats for community fine-tunes. It informs Chapter 04 (Agents and Harnesses) on agent use under small memory budgets and the cost of reasoning tokens, and Chapter 05 (Building a Working Stack) on a concrete setup recipe. Most figures are self-reported and should be checked against the cited builds before use.

## Transcript

The full transcript is
[`transcripts/transcript_tWQDeS3EXxk.md`](transcripts/transcript_tWQDeS3EXxk.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
