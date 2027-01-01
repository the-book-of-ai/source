---
video_id: "hzpAKA67dX0"
title: "\"An endless demand for compute\" | Jonathan Ross, founder of Groq"
channel: "Julia Turc"
speaker: "Julia Turc; Jonathan Ross"
published: 2026-06-11
url: "https://www.youtube.com/watch?v=hzpAKA67dX0"
duration: "PT30M38S"
topics:
  - AI hardware
  - LPU
  - GPU
  - inference
  - agentic AI
  - compute demand
---

# "An endless demand for compute" | Jonathan Ross, founder of Groq

## One-sentence summary

In an interview, Groq founder Jonathan Ross explains how the LPU's SRAM-only
design and static scheduling speed up inference, how GPUs and LPUs can be
combined, and why he expects demand for compute to keep growing.

## Key claims

These are the speakers' claims, taken from the timed transcript.
Performance, cost, and market statements by Jonathan Ross are his own and
were not independently checked. Automatic-caption spellings of names are
unreliable.
- **[00:39–02:27]** Ross recalls that Google's speech team had a model
  better than humans at transcription but could only deploy it on Nexus
  phones for lack of compute. He began porting it to an FPGA as a 20%
  project, and Jeff Dean's analysis led to building an ASIC, the first TPU.
- **[02:27–04:28]** Ross says the goal is the lowest cost per token, since
  cost determines capacity. GPUs give the best cost per token with large
  batches but are slower; the LPU spreads a model across chips without
  external memory to use faster SRAM. He says GPUs and LPUs each win on
  different parts of the cost-speed curve, and combining them covers the
  middle.
- **[04:28–07:42]** Static scheduling matters most for low-latency,
  small-batch inference. For mixture-of-experts models, scatters and gathers
  fetch whichever expert is needed in the same time, with a small pipeline
  bubble if experts differ in size. He says experts need batch sizes of
  hundreds on DRAM-based chips but perhaps about ten on an LPU.
- **[07:42–10:29]** The LPU was designed before the Transformer paper, and
  Ross argues a chip optimized for linear algebra suits most architectures,
  with flexibility usually winning over specialization. He says
  speech-to-text is a major Groq Cloud use, and that running hundreds of
  times faster than real time allows larger audio chunks and lower error
  rates.
- **[11:03–13:40]** Ross says diffusion models benefit from total compute,
  but generating language by predicting many words in parallel is hard
  because later words depend on earlier ones. He expects successful language
  diffusion to combine autoregressive and diffusion generation, as GPUs and
  LPUs are combined for decode.
- **[13:40–16:34]** Using a logistics analogy of 18-wheelers and delivery
  vans, Ross says projections run on LPUs and attention on GPUs. After the
  NVIDIA agreement he expects hybrids: prefill on GPUs, and decode on GPUs
  for cost-sensitive users, on GPU-LPU combinations for paying users, or on
  LPUs alone for extreme latency needs.
- **[16:34–19:09]** Ross defines agentic AI as breaking tasks into parallel
  subtasks that separate context windows or agents can handle, and says AI
  handing work to other AI drives an explosion in usage, often improving
  quality through more independent checks.
- **[19:09–21:23]** Ross says AI may already be good enough to write
  kernels, though quality varies, and that the LPU's kernel-free,
  easier-to-program design helps AI produce better code for it; he says Groq
  uses AI to program LPUs.
- **[21:23–26:13]** Ross expects more people to try designing chips but
  fewer to reach production, the baby turtle problem, because chip respins
  take four to six months, masks cost tens of millions of dollars, and
  customers favor dependable suppliers. He says AI lets hardware engineers
  write their own software tests, blurring disciplines.
- **[26:13–30:34]** Ross invokes Jevons paradox: as AI gets cheaper, total
  spending and compute demand rise, and unlike oil, more compute lets more
  people use a trained model. He advises teaching children to ask better
  questions rather than only find answers.

## Concepts

- LPU architecture and SRAM
- Static scheduling
- Mixture-of-experts inference
- Cost per token versus latency
- GPU and LPU hybrid inference
- Agentic parallelism
- Jevons paradox and compute demand
- Chip design and production barriers

## Relevance to the book

This source gives a hardware founder's view of inference economics and of
how agentic workloads multiply compute demand, supporting the
hardware-sizing discussion in Chapter 02.

## Transcript

The full transcript is
[`transcripts/transcript_hzpAKA67dX0.md`](transcripts/transcript_hzpAKA67dX0.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
