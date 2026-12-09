---
video_id: "eckOsa0kBkY"
title: "Can 9 year old GPU beats today's latest GPUs?"
channel: "Kai"
speaker: null
published: 2026-10-13
url: "https://www.youtube.com/watch?v=eckOsa0kBkY"
duration: "PT17M25S"
topics:
  - local inference
  - gpu hardware
  - memory bandwidth
  - vllm
  - hardware economics
---

# Can 9 year old GPU beats today's latest GPUs?

## One-sentence summary

Kai examines a build of four 2017 Tesla V100s that writes text about 2.5 times faster than two DGX Sparks and argues the result is real but narrow: decode is memory-bandwidth- and interconnect-bound, and community software keeps the old cards fast. The economics only close with near-constant use or cheap power, and the payback window collides with the end of official driver support in mid-2028.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:30–03:05]** June's build mounts four SXM2 Tesla V100s on an NVLink carrier board for 128 GB total memory at about $3,500, against two DGX Spark Founders Editions at $13,900; running the same 125B Qwen model in vLLM, the V100s wrote 155 tokens/s versus about 60 for the Sparks.
- **[03:54–06:13]** Prefill is compute-bound and parallel, while decode rereads all weights per token and is memory-bound; the V100's HBM2 runs at 900 GB/s versus the Spark's 273 GB/s unified memory, and public llama.cpp results match the split, with the V100 writing 129 tokens/s versus 57 while prefill effectively ties at 3,043 versus 3,062.
- **[06:13–07:30]** An eight-card RTX Pro 6000 Blackwell server (768 GB, about $120,000) wrote 126 tokens/s on the same model, and in Alex's testing four cards wrote 58 tokens/s while all eight wrote 37, because PCIe all-to-all communication per token becomes the bottleneck; June's NVLink at 300 GB/s avoids that.
- **[07:30–09:04]** The GTX 1080 Ti is the counterexample: 484 GB/s on paper but only 62 tokens/s versus 97 for an RTX 5060, because it lacks tensor cores and software reaches about half its bandwidth; the V100 wins because developers actively optimize for it.
- **[09:04–10:19]** Most of the speed comes from OneCat vLLM, a community fork for the V100's SM70: version 1.50 did 49 tokens/s at 32k context and version 1.5.1, released October 3, did 201 tokens/s on identical hardware; it also unpacks NVFP4 weights into 16-bit numbers the Volta tensor cores understand.
- **[10:19–11:58]** A Reddit build of four 16 GB V100s costing under $400 matched an RTX 5090 on a 27B Qwen model (219 versus 214.7 tokens/s, both answering correctly five of five), reproduced on rented cloud V100s at 203 tokens/s, though the 5090 reads prompts about four times faster and the cards draw 300 W each.
- **[11:58–13:02]** CUDA 13 removed Volta, driver branch 580 is final with support until mid-2028, and PyTorch 2.14 is the last prebuilt Volta release; future model support on V100 depends entirely on community forks, not Nvidia or official vLLM.
- **[13:02–14:18]** Against Alibaba's hosted price of 47 cents per million output tokens, the rig's electricity is about 23 cents per million at 155 tokens/s and 700 W, so the $3,500 breaks even after 14.5 billion tokens: about three years running continuously or nine years at eight hours a day, landing in the same season official support ends.
- **[14:18–16:21]** The build suits users with cheap or solar power, single-conversation workloads, a need for 128 GB of fast memory at this price, or enthusiasm for building from source; it is wrong for image and video generation (a 5-second clip took 3.5 minutes versus 90 seconds on a modern card), parallel agents, easy Windows use, or anyone needing reliable support into 2029.

## Concepts

- Prefill (compute-bound) vs decode (memory-bound)
- Memory bandwidth as the decode bottleneck
- Interconnect limits in multi-GPU inference (NVLink vs PCIe)
- Spec-sheet bandwidth vs software-realized bandwidth
- Community forks sustaining end-of-life hardware
- Payback period vs support lifetime
- Hosted per-token price as the real baseline

## Relevance to the book

Central to Chapter 03's hardware-sizing and local-inference guidance: it explains why decode speed follows memory bandwidth and interconnect rather than headline FLOPS, and gives a worked payback calculation against hosted pricing. It also supports Chapter 05's build-versus-rent framing. Benchmark and price figures are as reported by the creators cited in the video in October 2026 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_eckOsa0kBkY.md`](transcripts/transcript_eckOsa0kBkY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
