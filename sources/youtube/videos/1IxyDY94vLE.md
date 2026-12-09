---
video_id: "1IxyDY94vLE"
title: "llama.cpp 1.0 Is Out Can It Finally Catch Strata?"
channel: "Kai"
speaker: null
published: 2026-11-22
url: "https://www.youtube.com/watch?v=1IxyDY94vLE"
duration: "PT26M50S"
topics:
  - llama.cpp
  - mixture of experts
  - prefill latency
  - local inference
---

# llama.cpp 1.0 Is Out Can It Finally Catch Strata?

## One-sentence summary

Kai argues that llama.cpp 1.0 is mainly a stability and versioning release, and that its real speed gain for models larger than VRAM comes from a new MoE expert cache and CPU-share flag, which ship with defaults that hurt performance unless tuned. On a same-machine comparison the speaker cites, tuned llama.cpp closes most of the writing-speed gap with Strata but still takes roughly nine times longer than Strata to deliver the first word on a long prompt, so he advises timing your own workload before switching engines.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:14–03:06]** llama.cpp 1.0 is a stability release: it adopts semantic versioning, removes 35 deprecated functions, and drops the old defrag-threshold flag, so scripts still passing it will stop. On an RTX 2060 Super (8 GB) with five models that fit fully on the card, 1.0 versus 0.9 ranged from 3.4% slower to 1.6% faster, which the speaker treats as noise.
- **[03:06–06:44]** The speed feature is a mixture-of-experts expert cache. Qwen 3.8 Flash Next has 48 layers of 512 experts with 10 routed per layer, so experts not on the GPU must cross PCIe. The cache keeps frequently used experts on the card, and a new CPU-share flag sends some misses to the CPU; the speaker cites about 70 GB/s for CPU expert reads versus about 13 GB/s over PCIe on an RTX 5090 Laptop with 64 GB RAM.
- **[06:44–09:57]** The defaults are the problem: cache size 0, CPU share 0, and memory-mapped loading, which does not pin experts. One RTX 3090 user went from 19.5 to 31.8 tok/s after the cache change, but the speaker says direct-IO load mode alone took the same machine to 32.1 tok/s, so most of that gain came from the load mode. A 2080 Ti tester saw 42 tok/s fall to 23 with a small cache and the share off, and 51.9 with the share raised. The bundled tuner benchmarks six configurations and recommends the lowest share within 5% of the fastest. On a Radeon AI Pro R9700 on PCIe 5, any CPU share above zero cut writing by about 15%.
- **[09:57–11:55]** In a same-machine test attributed to a tester named Victor (RTX 5090 Laptop, 24 GB VRAM, 64 GB RAM, Qwen 3.8 Flash Next at 3-bit, about 84 GB), tuned llama.cpp (12 GB cache, share 0.98) wrote a 39k-token prompt at 41 tok/s, up from 29 for old llama.cpp. Strata wrote 94–156 tok/s with its drafter. Without a drafter, the speaker cites an October test in which Strata wrote 2.3–2.5x faster on an RTX 3060. He says the writing gap narrowed from about 4x to 2–4x.
- **[11:55–13:45]** Time to first token is the wait that matters. On the 39k-token prompt: old llama.cpp 232 s, tuned 1.0 166 s, Strata 14 s. At 128k tokens: 17.4 min, 13.2 min, and 48 s. For a full turn (39k in, 500 out) the totals are about 250 s, 178 s and 19 s. The speaker says 1.0 saved about 72 s, of which 67 s came from faster prompt reading, and that llama.cpp's gap went from 13x to 9x.
- **[13:45–15:22]** The speaker's explanation: llama.cpp reads prompts in 512-token slices, and each slice touches nearly every expert, so a 39k-token prompt makes about 77 PCIe trips (roughly 35 GB per slice on that laptop). Strata reads in chunks of up to 16,384 tokens, which is three trips, and streams the next layer while computing. The CPU-share feature helps decoding, not prefill.
- **[15:22–19:54]** Other levers and caveats: a tester on an RTX 3060 (PCIe 3, older i7) raised batch and micro-batch sizes to 4,096 together, moving prompt reading from 158 to 416 tok/s and a 32k-token first word from 208 s to 80 s (Strata 30 s). Raising only the micro-batch does nothing, because it is capped at the logical batch (2048 by default). Prompt caching hides most of the gap for appended conversations (1.53 s vs 1.43 s on a follow-up), but cold reads after a new session, a compaction, or an early edit restore it. With eight concurrent 32k requests on 24 GB, tuned llama.cpp totalled 7–8 tok/s against 126 for Strata.
- **[19:54–22:18]** Strata was built partly on llama.cpp and GGML, but by the speaker's account two later Strata releases (2.14 and 2.16) replaced llama.cpp code for prompt reading and matrix kernels. Strata shipped 72 releases in 59 days, against about 1,934 open llama.cpp pull requests. The speaker frames the gap as a design choice: llama.cpp must stay consistent across about 150 architectures.
- **[22:18–26:25]** When to stay on llama.cpp: the model fits on your card; you need a model outside Strata's supported families; you depend on a stable public API and defaults; or the machine is busy with other memory-heavy apps (Strata pinned about 22 GB on a 32 GB box, which the speaker says left roughly six GB, a figure that does not reconcile with 32 GB). One owner reported a llama.cpp fork holding up better past 50k tokens on Strix Halo. For a model larger than VRAM, his order is: CPU-MoE flag, run the tuner, direct-IO load mode, raise both batch sizes, then time the first word on a real prompt.

## Concepts

- Mixture of experts: total experts vs routed experts per token
- Expert cache and CPU-share offload
- PCIe transfers as the bottleneck for offloaded experts
- Prefill vs decode, and time to first token
- Batch vs micro-batch size (logical-batch cap)
- Prompt caching: warm vs cold reads
- Semantic versioning for a C library's public interface

## Relevance to the book

This source supports Chapter 03 (llama.cpp, VRAM and RAM sizing, offload flags, local inference) and Chapter 02 (MoE architecture and benchmark-method caveats). The prefill and prompt-caching material also informs the cost of agent loops in Chapter 04. All figures are the speaker's measurements from third-party tests and should be rechecked before citing; the transcript's RAM arithmetic for the Strata box does not reconcile and should not be reused.

## Transcript

The full transcript is
[`transcripts/transcript_1IxyDY94vLE.md`](transcripts/transcript_1IxyDY94vLE.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
