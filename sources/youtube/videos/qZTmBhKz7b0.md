---
video_id: "qZTmBhKz7b0"
title: "Qwen 3.8 27B Just Got 2× Faster on Mac Same Hardware"
channel: "Kai"
speaker: null
published: 2026-09-22
url: "https://www.youtube.com/watch?v=qZTmBhKz7b0"
duration: "PT16M28S"
topics:
  - local inference
  - apple silicon
  - speculative decoding
  - benchmarks
---

# Qwen 3.8 27B Just Got 2× Faster on Mac Same Hardware

## One-sentence summary

Kai argues that Splash's headline 2× speedup for Qwen 3.8 27B on a Mac comes mostly from speculative decoding rather than the specialized engine itself, and that cache-driven time-to-first-token matters more to real use than decode tokens per second. He recommends most Mac owners enable the model's built-in multi-token prediction and time complete cold and warm responses instead.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:10–01:58]** Splash, an Apple Silicon inference engine shipped as an LM Studio backend, was shown running Qwen 3.8 at 144 tok/s on an M5 Max MacBook Pro and 74 tok/s on a 48 GB machine, with no hardware change.
- **[01:58–03:34]** Splash is Apache 2.0 and specialized for only the Qwen 3.8 27B and 35B models, letting kernels, weight layout, and memory planning be fixed ahead of time; it refuses to boot with a memory report if a Mac cannot run the model.
- **[03:34–05:10]** Local decode on Apple Silicon is memory-bandwidth bound: a ~15.1 GB 4-bit 27B model on an M5 Pro with 307 GB/s bandwidth has a ceiling near 20 tok/s, so 74 tok/s implies something beyond a better kernel.
- **[05:10–06:43]** That something is speculative decoding: a 1.2 GB draft model (named Dlash 2 in the transcript) proposes about seven tokens per step, of which roughly three to four survive verification, giving about 3.5× the bandwidth ceiling on both machines discussed.
- **[06:43–08:18]** The specific 2× compares Splash's 74 tok/s with OMLX's 38 tok/s, but the vendor's own notes say each engine ran its recommended settings and that OMLX then lacked draft-model support for Qwen, so the comparison is speculative versus autoregressive decoding, not an isolated engine test.
- **[08:18–09:43]** Qwen 3.8 27B already ships a built-in multi-token prediction head, so users may get free gains without Splash; cited community results were about 23–38% (e.g. 31→41 tok/s on a 3090, 37→51 on a laptop 5090), largest on predictable code, JSON, and tool calls.
- **[10:31–12:08]** Decode rate hides prefill cost: on a 48 GB M5 Pro a cold 32k-token prompt took 96 seconds to first token (versus 317 s for OMLX), while 1,024 output tokens at 54 tok/s took only 19 seconds; another cited case was effectively ~3 tok/s end-to-end with prefill at 94% of response time.
- **[12:08–13:44]** With a warm cache the same prompt's time to first token fell to 282 ms and effective rate rose from 8.9 to 53 tok/s, a ~6× felt improvement; Splash also handled 16 concurrent 32k-token requests versus nine for the comparison setup.
- **[13:44–15:13]** Splash requires an M3 or newer, macOS 26.4, and at least 36 GB unified memory (48 GB recommended), and uses a proprietary 17.4 GB package rather than existing MLX/GGUF files; Kai recommends it mainly for long coding-agent sessions on suitable high-memory Macs, and multi-token prediction at draft depth two or three for everyone else.

## Concepts

- Memory-bandwidth ceiling in token decode
- Speculative decoding and draft-model acceptance rate
- Multi-token prediction built into model weights
- Prefill / time to first token vs decode tok/s
- Effective tokens per second over a full response
- Warm vs cold KV/prompt cache
- Specialized vs general-purpose inference engines

## Relevance to the book

Directly supports Chapter 03 (Running a Model) on Apple Silicon sizing, bandwidth limits, and why headline tok/s misleads, and Chapter 05 (Building a Working Stack) on measuring real workloads cold and warm before choosing an engine. Most figures are vendor or community numbers reported by the speaker and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_qZTmBhKz7b0.md`](transcripts/transcript_qZTmBhKz7b0.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
