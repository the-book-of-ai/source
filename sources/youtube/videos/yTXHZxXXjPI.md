---
video_id: "yTXHZxXXjPI"
title: "It’s von Neumann’s fault | GPU · TPU · LPU"
channel: "Julia Turc"
speaker: "Julia Turc; Jonathan Ross; Abdel Sghiouar"
published: 2026-11-02
url: "https://www.youtube.com/watch?v=yTXHZxXXjPI"
duration: "PT29M48S"
topics:
  - AI hardware
  - TPU
  - GPU
  - LPU
  - memory bandwidth
  - inference
---

# It’s von Neumann’s fault | GPU · TPU · LPU

## One-sentence summary

Julia Turc traces how Google's TPU, NVIDIA's GPUs, and Groq's LPU each
answer the von Neumann memory bottleneck, and explains why NVIDIA now pairs
Groq's SRAM-based chips with its GPUs for inference.

## Key claims

These are the speaker's claims, taken from the timed transcript, including
interview snippets with Jonathan Ross and Abdel Sghiouar. Hardware figures
and performance comparisons are as stated in the video and were not checked
against datasheets.
- **[00:00–00:52]** She opens by saying NVIDIA makes 80 cents of every
  dollar spent on AI chips, while big tech companies and newcomers design
  their own. Ross, who started Google's first TPU as a 20% project and later
  founded Groq, says designing a chip is easy but bringing one to production
  is hard, which he calls the baby turtle problem. She says NVIDIA paid $20
  billion in December 2025 to license Groq's technology and hired Ross.
- **[00:52–02:06]** In 2013 Google had a speech recognizer that cut error
  rates by 20%, but it lacked the compute to deploy it beyond Nexus phones;
  three minutes of daily voice search per user would have meant doubling its
  data centers.
- **[02:06–03:59]** CPUs spend much of their area on control logic for
  unpredictable programs, while neural networks mostly repeat matrix
  multiplications. GPUs suited training in 32-bit floating point but lacked
  integer support at the time, so Jeff Dean's analysis favored building an
  ASIC, the first TPU.
- **[03:59–05:21]** The first TPU replaced predictive machinery with a 256
  by 256 grid of multiply-accumulate units optimized for 8-bit integers,
  peaking at 92 trillion operations per second, about 35 times the CPU in
  Google's servers.
- **[05:21–08:29]** The chip had 28 MB of on-chip SRAM and 8 GB of external
  DDR3 DRAM. The DRAM channel carried 34 GB/s, while naively fetching fresh
  weights for all 65,000 MACs each cycle would demand 46 trillion bytes per
  second, leaving the processor idle 99.9% of the time.
- **[08:29–12:24]** H. T. Kung's 1982 systolic array reuses each fetched
  value across many processing elements. The TPU arranges MACs in a
  weight-stationary grid so activations flow through and partial sums
  accumulate, cutting weight traffic by a factor of the batch size.
- **[12:24–15:09]** A batch of 250 was needed to use TPU v1 at peak, trading
  latency for throughput. Control logic covered only 2% of the floor plan
  and the instruction set had about a dozen instructions. She says the first
  TPU was 15 times faster than NVIDIA's K80 at less than half the power, yet
  four of six benchmarked workloads were still memory-bound.
- **[15:09–18:17]** NVIDIA added Tensor Cores from Volta onward, using many
  small matrix tiles rather than one large one. Both sides moved to HBM, TPU
  memory bandwidth rose about 200x from v1 to v8, and pods and NVLink scale
  out many chips, but each device still faces the memory bottleneck; a 2023
  DeepMind setup still needed a batch of 120 for Llama 3 70B.
- **[18:17–21:25]** Groq's LPU drops external memory and keeps weights in
  SRAM, which can be read roughly ten times faster than HBM. She says it ran
  Llama 2 70B at 240 tokens per second in early 2024, twice the runner-up,
  but needed 576 chips because each has only 230 MB of SRAM. Deterministic
  SRAM timing lets the compiler schedule every operation, and a 2022 paper
  predicted BERT latency within 1%.
- **[21:25–25:38]** Static scheduling requires fixed shapes and
  recompilation when sizes change, handled by bucketing. Ross says
  mixture-of-experts routing still takes the same time through scatters and
  gathers, and that Groq uses AI to program the LPUs. Turc notes the
  multi-chip design echoes the systolic array, though it is officially
  classed as data flow.
- **[25:38–29:40]** Ross says GPUs give the best cost per token with large
  batches, while LPUs cost somewhere between $15,000 and $20,000 per chip.
  In the hybrid, prefill and attention, whose KV cache outgrows SRAM, stay
  on GPUs while feed-forward layers run on LPUs. At GTC in March 2026 NVIDIA
  showed a rack of 256 Groq chips, branded LPX, beside Rubin GPUs. She notes
  Cerebras as another successful accelerator.

## Concepts

- Von Neumann bottleneck and memory bandwidth
- SRAM, DRAM, and HBM
- Systolic arrays and weight-stationary dataflow
- Tensor Cores
- Static scheduling and software-defined hardware
- Prefill, decode, and the KV cache
- GPU and LPU hybrid inference

## Relevance to the book

This source explains the hardware choices behind LLM inference speed and
cost, supporting the hardware-sizing discussion in Chapter 02 and the
runtime discussion in Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_yTXHZxXXjPI.md`](transcripts/transcript_yTXHZxXXjPI.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
