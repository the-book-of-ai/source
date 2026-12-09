---
video_id: "_Nh-wDT6Odc"
title: "Nvidia's Huge releases | Claude Opus 4.8, Liquid AI, Microsoft Lens & More AI News"
channel: "Kai"
speaker: null
published: 2026-05-31
url: "https://www.youtube.com/watch?v=_Nh-wDT6Odc"
duration: "PT20M41S"
topics:
  - ai news
  - vision models
  - open-weight models
  - claude opus
---

# Nvidia's Huge releases | Claude Opus 4.8, Liquid AI, Microsoft Lens & More AI News

## One-sentence summary

A weekly news roundup covering Nvidia's Locate Anything 3B and Pixel Diffusion Decoder, Sapient's HRM-Text-1B, a community Qwen 3.6 build, Liquid AI's on-device model, StepFun's Step 3.7 Flash, NuMind's NuExtract 3, Microsoft Lens, Claude Opus 4.8 and Perplexity's Rust tokenizer, with the speaker relaying each vendor's reported benchmarks and licences.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:51–02:30]** Nvidia's Locate Anything 3B does visual grounding and point localization from natural-language prompts using parallel box decoding, which predicts complete boxes in one step for up to 2.5× the throughput of token-by-token decoding; it was trained on 12 million images, 138 million queries and 785 million bounding boxes, is built on Qwen2.5-3B and MoonVit, and is released for non-commercial research only.
- **[01:41–03:16]** On an H100 the speaker reports 12.7 boxes per second for Locate Anything — over 10× Qwen3 VL's 1.1 and 2.5× Rex Omni — plus accuracy gains over Rex Omni of +3.8% F1 on LVIS and +1.8% on COCO.
- **[02:30–04:56]** Sapient Intelligence's HRM-Text-1B uses two transformer modules running at different speeds over multiple cycles. Trained from scratch on 40 billion tokens for roughly $1,500, it is reported at 60.7% MMLU, 81.9% ARC Challenge, 82.2% DROP, 84.5% GSM8K and 56.2% MATH, with a 0.6 GB INT4 footprint; the speaker stresses it is a pre-alignment checkpoint needing the user's own SFT or RLHF.
- **[04:56–06:30]** A community Qwen 3.6 release based on Qwen 3.6-27B compresses a teacher's reasoning into "reasoning bubbles" with a three-stage curriculum from under 4K to 32K context, is experimental with no full safety evaluations, and ships as GGUF. Liquid AI's hybrid on-device model has 8.3 billion total parameters with 1.5 billion active, was trained on 38 trillion tokens, supports a 131,000-token window and eight languages, and is presented as fastest in its size class on CPU and GPU.
- **[06:30–08:55]** Nvidia's PiD (Pixel Diffusion Decoder) turns latent-to-pixel decoding into conditional pixel-space diffusion, unifying decoding and upscaling: a 512×512 latent becomes a 2048×2048 image in under a second on an RTX 5090 at 13 GB peak, or about 211 ms on a GB200 — up to 5.9× faster than Seed VR 2's 1,237.5 ms — with checkpoints for Flux, SD3, DINOv2 and SigLIP under a non-commercial licence. The speaker corrects his own first reading of the judge-preference numbers mid-segment.
- **[08:55–11:56]** StepFun's Step 3.7 Flash is a 196-billion-parameter sparse MoE activating about 11 billion per token, with a built-in vision encoder, a 256,000-token window and three selectable reasoning levels. The speaker reports 56.3 on SWE-Bench Pro (DeepSeek V4 Flash 55.6, Gemini 3.5 Flash 55.1), 67.1 on Claw Eval (DeepSeek V4 Flash 57.8) and 79.2 on simple VQA (GPT 5.5 at 79.1), OpenRouter pricing of $0.20 in / $1.15 out per million tokens versus Gemini 3.5 Flash's $0.50 / $3, and a fully open Apache 2.0 release in BF16, FP8, NVFP4 and GGUF. The introduction gives the size as 198 billion; the detailed segment says 196 billion.
- **[11:56–14:10]** NuMind's NuExtract 3 is a 4-billion-parameter vision-language model that fills a supplied JSON template from scans, invoices, contracts and similar documents, or converts them to markdown for RAG pipelines. The speaker reports 0.651 on NuMind's extraction benchmark against Gemma 4's 0.538 at the same size and Qwen3.5-9B's 0.479, an optional step-by-step reasoning mode, Apache 2.0 licensing, a roughly 9.34 GB model and GGUF builds for llama.cpp, Ollama and LM Studio.
- **[14:10–16:37]** Microsoft's Lens is a 3.8-billion-parameter text-to-image model trained on Lens 800M, 800 million image-text pairs whose captions average 109 words from GPT-4.1. The standard model is reported to generate a 1024×1024 image in 3.15 seconds on one H100 and Lens Turbo in four steps and 0.84 seconds, with resolutions up to 1440×1440, a base variant without RL fine-tuning, and an MIT licence.
- **[16:37–18:45]** Anthropic's Claude Opus 4.8 is presented as an honesty upgrade: agentic coding up from 64.3% to 69.2%, multidisciplinary reasoning with tools from 54.7% to 57.9%, and around four times less likely to let coding errors pass unflagged. It adds user-controlled effort levels including extra and max modes, plus dynamic workflows in Claude Code (research preview) that can run hundreds of parallel sub-agents and combine verified results.
- **[18:45–20:25]** Perplexity open-sourced a Unigram tokenizer rewritten from scratch in Rust, using a double-array trie, an optimized Viterbi search and allocation-free hot paths. The speaker reports roughly 5× lower P50 latency than the Hugging Face Tokenizers library, about 2× SentencePiece and 1.5× a C tokenizer, with production CPU use down five to six times and double-digit milliseconds saved on re-ranker latency.

## Concepts

- Parallel box decoding for visual grounding
- Hierarchical / recurrent reasoning architectures
- Mixture of experts: total vs active parameters
- Pixel-space diffusion decoding and upscaling
- Purpose-built document extraction models
- Effort controls and parallel sub-agent workflows
- Tokenizer latency in small-model serving

## Relevance to the book

A dated snapshot useful mainly for Chapter 02's model-family survey (Step 3.7 Flash, HRM-Text-1B, Liquid AI) and Chapter 06's tooling notes (NuExtract 3, Perplexity's tokenizer, Lens). All figures are vendor-reported as relayed by the speaker on 2026-05-31 and should be rechecked before any citation.

## Transcript

The full transcript is
[`transcripts/transcript__Nh-wDT6Odc.md`](transcripts/transcript__Nh-wDT6Odc.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
