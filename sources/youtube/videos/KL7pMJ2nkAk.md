---
video_id: "KL7pMJ2nkAk"
title: "Is MOJO actually better than NVIDIA's CUDA?"
channel: "Kai"
speaker: null
published: 2026-07-04
url: "https://www.youtube.com/watch?v=KL7pMJ2nkAk"
duration: "PT8M25S"
topics:
  - mojo
  - cuda
  - gpu portability
  - vendor lock-in
---

# Is MOJO actually better than NVIDIA's CUDA?

## One-sentence summary

Kai argues that Qualcomm's roughly $3.9 billion acquisition of Modular is an attack on CUDA's rewrite-cost moat rather than a claim that Mojo is already faster than CUDA. Mojo and MAX win on portability today, CUDA wins decisively on raw performance and ecosystem, and the bet could fail if Qualcomm ownership erodes Mojo's hardware neutrality.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:04–00:51]** On June 24, 2026, Qualcomm agreed to buy four-year-old Modular for roughly $3.9 billion in stock; the speaker frames this not as buying a language but as attacking CUDA, the software moat above NVIDIA's roughly $4.5 trillion valuation.
- **[00:51–01:42]** CUDA runs only on NVIDIA hardware, so moving to AMD, Intel, or Qualcomm means rewriting; Mojo's pitch is to erase the two-language problem (prototype in Python, rewrite hot paths in C++/CUDA) with one file from notebook to GPU kernel.
- **[01:42–02:23]** The headline "up to 35,000x faster than Python" comes from Modular's own Mandelbrot benchmark against naive single-threaded Python; the speaker says independent comparisons against optimized NumPy are far less dramatic and sometimes have Mojo trailing.
- **[02:23–03:56]** The founders' pedigree is central to the bet: Chris Lattner (LLVM, Clang, Swift, MLIR, Tesla Autopilot software) and Tim Davis (Google Brain, TensorFlow Lite, XLA/TPU infrastructure); Mojo is a Python superset adding static types, SIMD, and GPU targeting, borrows Rust-style ownership, and compiles via MLIR to CPUs, NVIDIA/AMD GPUs, TPUs, and custom silicon.
- **[03:56–04:46]** As of the video Mojo is at 1.0 beta 1 (May 2026), its standard library has been open source since 2024 but the compiler is still closed with open-sourcing committed for the fall; MAX, Modular's inference engine, runs one containerized model unchanged on NVIDIA, AMD, or Apple silicon through a familiar API.
- **[04:46–05:36]** CUDA's fortress is nearly 20 years of stacked libraries (cuBLAS, cuDNN, cuTensor, thousands of tuned kernels) since 2007, and ROCm, Triton, oneAPI, XLA, OpenCL, and SYCL have not meaningfully cracked NVIDIA's roughly 85% share of data-center AI accelerators.
- **[05:36–06:53]** Qualcomm brings the silicon (an AI 200 card for 2026 with 768 GB of memory, an AI 250 planned for 2027, Meta as an early server-chip customer) and Modular fills its missing developer software layer; scored honestly, CUDA wins raw single-GPU performance and ecosystem depth, while Mojo/MAX win only portability and freedom from lock-in.
- **[06:53–07:40]** The failure mode is neutrality: Mojo's value depends on being hardware-neutral, and a chip-maker owner will be pressured to optimize hardest for its own silicon, so whether Qualcomm, Lattner, and Davis can hold true portability is unresolved.

## Concepts

- CUDA as a rewrite-cost moat, not just silicon
- The two-language problem in ML engineering
- Benchmark baselines: naive Python vs optimized NumPy
- Python-superset languages with gradual performance features
- MLIR as a multi-target compiler layer
- Portability vs peak performance and ecosystem maturity
- Vendor neutrality under chip-maker ownership

## Relevance to the book

Supports Chapter 02 and Chapter 03 discussion of inference stacks, GPU portability, and why headline speedups must be read against their baselines before choosing local hardware. It also fits Chapter 05's build guidance on weighing vendor lock-in and ecosystem maturity against write-once-run-anywhere tooling such as MAX.

## Transcript

The full transcript is
[`transcripts/transcript_KL7pMJ2nkAk.md`](transcripts/transcript_KL7pMJ2nkAk.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
