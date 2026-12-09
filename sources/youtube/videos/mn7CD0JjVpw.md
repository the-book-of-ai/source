---
video_id: "mn7CD0JjVpw"
title: "Best Local AI Models For Every VRAM Tier"
channel: "Kai"
speaker: null
published: 2026-08-11
url: "https://www.youtube.com/watch?v=mn7CD0JjVpw"
duration: "PT10M19S"
topics:
  - local models
  - vram
  - quantization
  - ollama
  - coding
---

# Best Local AI Models For Every VRAM Tier

## One-sentence summary

Kai recommends local models by available VRAM, from lightweight 4 GB options through 27B and mixture-of-experts models on larger systems, with quantization and context headroom determining what is practical. His rule is to run the largest model that fits with memory left for context, while acknowledging that local coding quality still trails closed frontier systems.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:13]** Kai says VRAM, rather than an abstract intelligence ranking, is the first constraint on model choice. He presents Ollama's command-line workflow and LM Studio's GUI as the two common runtime options before discussing model files and memory.
- **[01:13–02:36]** A 7B model needs about 14 GB at 16-bit precision but around 4.5 GB at Q4, at some quality cost; he prefers a smaller model at Q8 to a larger one compressed to Q2. For 4 GB cards he highlights Microsoft's 3.8B Phi-4 mini, citing roughly 68% on MMLU and 70% on HumanEval for lightweight coding and chat.
- **[02:36–03:23]** At 4 GB, he positions Gemma 4 E2B for writing and document work and Qwen 3.5 2B for coding. His attempt to run Mistral 7B Q3 produced only four to five tokens per second as memory spilled from VRAM into RAM, illustrating why a model merely loading is not enough.
- **[03:23–05:28]** For 6 GB, Kai lists Phi-4 mini at Q5 and 15–30 tokens per second as the safe option, Mistral 7B Q3_K_M for documentation-style writing, and Qwen 2.5 7B Q3_K_S for basic coding despite outdated-API hallucinations. He advises an 8K maximum context because larger KV caches caused memory overflow and Ollama crashes in his tests.
- **[05:28–06:32]** His preferred 8 GB model is Qwen 3.5 9B at Q4_K_M, occupying 6.6 GB in Ollama and leaving context headroom. He reports an Artificial Analysis Index score of 32.4, 38% above his runner-up, full GPU residency at 32K context on his setup, and support for up to 200K context.
- **[06:32–07:20]** Llama 3.3 8B is his balanced 8 GB alternative, with cited MMLU and HumanEval scores of 73.0 and 72.6 and a large fine-tuning ecosystem. He recommends Mistral Small 3 7B for lower latency, citing an MT-Bench score of 8.0.
- **[07:20–08:09]** On his 16 GB RX 960 XT, Kai runs Qwen 3.6 27B at Q4_K_M with context room to spare, and separates it from Codestral autocomplete with a 1,024-token maximum prompt. At 24 GB he says the same 27B model fits comfortably and 30B mixture-of-experts experiments become practical.
- **[08:09–09:25]** For a 128 GB Mac Studio or multi-GPU system, he cites Qwen 3 Coder Next as an 80B MoE with about 3B active parameters per token, requiring roughly 45 GB at 4-bit and providing a 256K context window. His cited SWE-bench Verified figures are 58.7% for Qwen and 62.4% for Claude Sonnet 4.6, while he says the closed frontier remains well ahead overall.
- **[09:25–10:19]** Kai's selection rule is to maximize model size only while preserving context headroom. He argues that the practical local-model floor is rising quickly, notes that the listed models are free Hugging Face downloads, and encourages new users to start with the model matching their current memory tier.

## Concepts

- VRAM capacity and memory headroom
- Weight precision and quantization labels
- KV cache growth with context length
- Dense versus mixture-of-experts models
- Ollama and LM Studio runtimes
- Separate chat and autocomplete models
- Local coding benchmarks and quality ceilings
- Hardware-tier model selection

## Relevance to the book

This is a direct source for Chapter 03's VRAM sizing, quantization, runtime selection, context-memory trade-offs, and local coding setups. Chapter 02 can use its model-family and benchmark comparisons, but the numerous version-specific scores and personal throughput measurements should be rechecked before being treated as purchasing or selection guidance.

## Transcript

The full transcript is
[`transcripts/transcript_mn7CD0JjVpw.md`](transcripts/transcript_mn7CD0JjVpw.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
