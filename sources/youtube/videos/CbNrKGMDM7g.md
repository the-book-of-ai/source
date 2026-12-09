---
video_id: "CbNrKGMDM7g"
title: "Mojo + Vulkan is INSANE: Run Local AI on ANY GPU (Goodbye CUDA)"
channel: "Kai"
speaker: null
published: 2026-07-27
url: "https://www.youtube.com/watch?v=CbNrKGMDM7g"
duration: "PT7M59S"
topics:
  - local inference
  - vulkan
  - mojo
  - cuda alternatives
---

# Mojo + Vulkan is INSANE: Run Local AI on ANY GPU (Goodbye CUDA)

## One-sentence summary

Kai argues that Nvidia's CUDA moat is draining from two directions — Vulkan (via llama.cpp) already runs local models on AMD, Intel, Apple and integrated GPUs, sometimes beating vendor stacks, while Modular's Mojo rebuilds CUDA-class GPU programming portably — though CUDA still wins at the flagship top end.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:03–00:58]** For 15 years local GPU AI effectively required CUDA and therefore Nvidia; the speaker says that rule has broken, and points to Qualcomm paying nearly $4 billion in June for Modular, the company behind Mojo, as evidence the shift is real.
- **[00:58–01:45]** CUDA is genuinely good software, but it runs only on Nvidia while PyTorch, TensorFlow, JAX and vLLM all sit on it — the "CUDA moat" is a software lock, not a hardware gap, since AMD and Intel GPUs often offer more memory per dollar.
- **[01:45–02:34]** Vulkan, the vendor-neutral graphics API, performs the same matrix math for tokens as for triangles, and llama.cpp's Vulkan backend lets one binary run on Nvidia, AMD, Intel and Apple GPUs (alongside its CUDA, ROCm, Metal and SYCL backends) with no vendor toolkit install.
- **[03:05–03:53]** Cited results: an AMD 7900 XTX on Vulkan reaches ~190 tok/s and beats AMD's own ROCm stack; Strix Halo runs ~20% faster on Vulkan than ROCm; an Intel Arc B580 does ~70 tok/s; an M3 Ultra via MoltenVK clears 115 tok/s; and an integrated Ryzen GPU runs a 7B model at comfortable reading speed.
- **[03:53–04:34]** At the top end CUDA still wins the drag race — an RTX 5090 does ~290 tok/s on CUDA vs ~260 on Vulkan — but the contest has shifted from "Nvidia is the only option" to "Nvidia is a bit faster if you buy the flagship."
- **[04:34–05:21]** Mojo, from Chris Lattner's Modular, aims for Python-like code at hand-tuned C++ speed, compiling one kernel to Nvidia or AMD targets; the speaker cites the same container serving on AMD and Nvidia datacenter GPUs unchanged, up to 50% more throughput than vLLM on AMD's MI300X, and parity with Nvidia's H200 on another AMD chip, followed by open-sourcing the kernel code.
- **[05:58–06:37]** A Mojo rewrite of an elite hand-tuned Nvidia kernel on Nvidia's own B200 reportedly matched it at 130 teraflops in ~770 lines of Mojo vs roughly 3,000 lines of CUDA.
- **[06:37–07:36]** The speaker concedes CUDA's 15-year head start and Mojo's youth, and gives the practical takeaway: install LM Studio, switch the runtime to Vulkan, load a small model — about 15 minutes and $0 on hardware many spec sheets call unsupported.

## Concepts

- The CUDA moat as software lock-in
- Vulkan as a portable GPU compute backend
- llama.cpp backend diversity (CUDA, ROCm, Metal, SYCL, Vulkan)
- Mojo and portable GPU kernel compilation
- Vendor stacks vs vendor-neutral paths (Vulkan vs ROCm)
- Tokens per second as a readability threshold

## Relevance to the book

Supports Chapter 03's local-inference engine and hardware guidance — readers with non-Nvidia GPUs are no longer excluded — and Chapter 06's tooling survey (llama.cpp, LM Studio, Mojo/Modular). Performance figures and the Qualcomm acquisition claim are the speaker's as of 2026-07-27 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_CbNrKGMDM7g.md`](transcripts/transcript_CbNrKGMDM7g.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
