---
video_id: "M5pn7z-vQNw"
title: "This Free Tool Can Make Your Local AI Inference 83x Faster (NeuralSplice)"
channel: "Kai"
speaker: null
published: 2026-12-25
url: "https://www.youtube.com/watch?v=M5pn7z-vQNw"
duration: "PT28M46S"
topics:
  - local inference
  - kv cache
  - speculative decoding
  - prefill vs decode

# This Free Tool Can Make Your Local AI Inference 83x Faster (NeuralSplice)

## One-sentence summary

Kai argues that NeuralSplice's headline "83x faster" compares the tool's prompt cache with the same tool's cache disabled on one follow-up request, not a gain over a well-configured server, and that after a week of outside tests its writing speed-up on a 24 GB card was closer to 1.3×.

## Key claims

These are the creator's claims, summarized from the transcript; they have not been
independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript. Auto-captions garble several names ("Neural Splice"/"NeuroSplice"/"NeuroSplyce", "Quen"/"Quinn", "Deep Flash 2"); the summary uses the names as they appear in
context.

- **[00:01–01:34]** NeuralSplice, released December 20th, claims to make a second question about a long document 83× faster. On one RTX 3090 with about 246,000 tokens loaded, a follow-up took 94 s one way and 1.13 s the other, but the tester's existing server answered it in 1.79 s, and hours earlier NeuralSplice itself needed 103 s.
- **[01:34–02:52]** It is made by Joshua Warner, Apache 2 licensed, with about 490 GitHub stars; it sits in front of engines such as llama.cpp, vLLM, Ollama, Strata and MLX servers. In forwarding mode it adds no writing speed; "managed decode" loads the model itself, and starting without a model file usually gives forwarding mode.
- **[02:52–07:01]** The 83 comes from a GitHub user comparing NeuralSplice with its cache discarded (93.84 s) against its cache kept (1.13 s); the tester said it was not a speed-up over their own server (Strata, 1.79 s). The ratio varied with context: about 2.5× at 8,000 tokens, 13.5× at 64,000, 22× at 128,000 and 48× at 246,000 on December 22nd.
- **[07:01–08:59]** On December 19th NeuralSplice re-read the full conversation each turn (103 s follow-up); a fix landed within four hours. On launch day two newer versions reused the cache on zero of 44 follow-ups because the cache (about 5.4 GB) did not fit the memory set aside, with no error shown; later retests got 44/44 and 176/176.
- **[08:59–12:52]** Kai gives a two-minute stopwatch test comparing time to first word on the first and second question, and llama.cpp's `cache_n`/`prompt_n` timings. Five cache leaks: a changing line at the top of the prompt (Claude Code's attribution line, which Unsloth's guide puts at about 90% slower), Qwen 4's reasoning-effort setting near the ninth token, parallel slots, Ollama unloading idle models after five minutes, and sub-agents evicting the main prompt.
- **[12:52–18:47]** The 2.28× claim concerns speculative decoding: 112.5 to 256.7 tok/s on the 3090, with a separate drafter doing the guessing while the adaptive controller was off in the developer's best run. Output mismatches appeared and were fixed; with the exact check, the December 25th report showed about 1.28× on a long coding job (111 to about 142 tok/s), and short prompts were slower than plain writing (about 126 vs 135).
- **[18:47–25:01]** No speed tests were found for 8–12 GB cards; on a 16 GB RTX 5060 Ti the developer's gain was 6% with Qwen 4 35B at 2-bit; an RTX 5090 averaged 22% but only 8% outside copying jobs; an outside 5090 user ended about 1% apart. Mac results varied, and Mac support is a separate benchmark script. A two-chip "splicing" headline of 7.16× used a tiny model, and a DGX Spark plus Radeon pair lost to the Radeon alone. llama.cpp's built-in drafting and lookup flags beat NeuralSplice in one Windows 5090 test.
- **[25:01–28:37]** Kai advises keeping the current server, naming the model file at start, checking the stats page for managed decode, timing whole replies, and testing at your own temperature. He recommends it only for 24 GB cards with at least 32 GB RAM and long Qwen 4 35B coding sessions, expecting about 1.3× on writing.

## Concepts

- Prompt (KV) cache reuse on follow-up requests
- Prefill versus decode time on long contexts
- Prompt-prefix changes that invalidate caches
- Speculative decoding and draft models
- Exact verification and output equivalence
- Benchmark framing of speed-up ratios

## Relevance to the book

This supports the runtime and performance discussion in Chapter 03: most waiting on long local sessions is re-reading, so verifying prompt-cache reuse matters more than adding an accelerator, and speed-up ratios need their baseline stated.

## Transcript

The full transcript is
[`transcripts/transcript_M5pn7z-vQNw.md`](transcripts/transcript_M5pn7z-vQNw.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
