---
video_id: "6UjDw-2s4ik"
title: "Can a $22K Mac Studio Replace Claude Subscription? (512GB M5 Ultra)"
channel: "Kai"
speaker: null
published: 2026-11-05
url: "https://www.youtube.com/watch?v=6UjDw-2s4ik"
duration: "PT24M56S"
topics:
  - local vs cloud
  - hardware cost
  - open-weight models
  - agentic coding
---

# Can a $22K Mac Studio Replace Claude Subscription? (512GB M5 Ultra)

## One-sentence summary

Kai works through whether a $22,299 512 GB Mac Studio can replace a $200-a-month Claude plan and concludes it cannot for most people: the single box runs the best-fitting open model about 23 points behind Claude Opus 5.5 on agentic coding, and a four-Mac cluster that could run the newest open model costs about $89,610, serves roughly 15 tokens per second to one user, and takes minutes before the first word. He recommends a 256 GB Mac for routine work plus a cloud plan for hard tasks, with local-only setups justified mainly by privacy or long unattended jobs.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:26–02:05]** Subscription math: at $200 a month a top Claude plan costs $2,400 a year, about $21,600 over nine years. The speaker notes that Anthropic renamed its $200 plan and changed what its usage multiplier means. A $22,299 Mac Studio would take about 9.3 years to match that spend.
- **[02:05–05:45]** The local case: 512 GB of unified memory and 1.2 TB/s of bandwidth let a desktop hold models that once needed server racks, and local use keeps NDA or regulated data on the machine. Used 512 GB M3 Ultra units sold for $16,000–$20,000 against $9,499 new. But memory is most of the price: $15,500 of the $22,299 is the memory upgrade, and going from 256 GB to 512 GB costs $11,500 (about $45 per extra GB). Memory sets which models fit, bandwidth sets writing speed, and compute sets how fast prompts are read.
- **[05:45–07:31]** What fits: macOS reserves part of memory, so the GPU sees about 384 GB by default, and one terminal command raises that. GLM 5.3 (418 GB at 4-bit) and DeepSeek V4.1 Flash (432 GB) fit; Meta's Muse Spark Open (533 GB) does not. Two 256 GB Macs cost $701 less than one 512 GB machine but cannot hold either of the first two at 4-bit.
- **[07:31–09:07]** On Terminal-Bench 4.0 with Claude Code as the harness, Claude Opus 5.5 finishes 64.85% of tasks and GLM 5.3, the best open model that fits a 512 GB Mac, finishes 41.82%, a 23-point gap. The speaker notes the official scores are full precision, so 4-bit results may differ.
- **[09:07–11:18]** Kimi K3.1 Pro (2.8T total parameters, 104B active, weights native at about 4-bit, 1M context) scores 65.7% on Moonshot's own table against 66.4% for an Opus model. The transcript lists that model as "Opus 1.5", which is probably a mis-transcription of Opus 5.5; it was not changed. Artificial Analysis measured 67.2% independently, above Claude Sonnet 5.5's 63.6%, and the open-vs-closed gap on its intelligence index shrinks from 12 to 3 points. The transcript gives the weights as 1,561 GB and 1,512 GB, two different sizes that it does not reconcile.
- **[11:18–13:17]** Cluster build: tensor parallelism needs 1, 2, 4 or 8 machines, so three Macs (about 1,518 GB) will not do and four are needed. Four 512 GB Macs cost $89,196, and six Thunderbolt 5 cables at $69 bring the total to $89,610. Eight 256 GB Macs would be $2,804 cheaper but need seven Thunderbolt ports per machine, and the M5 Ultra has six. Setup requires enabling RDMA from recovery mode and matching macOS builds; a free OMLX server lets Claude Code talk to the cluster.
- **[13:17–16:27]** Speed is estimated, not measured: no one has run Kimi K3.1 Pro on four M5 Ultras. Apple's October figure for a different model (Muse Spark Open, 42B active) was 36.73 tok/s on four M5 Ultras; scaled to Kimi's 104B active, the speaker estimates about 15 tok/s, close to the 14.7 tok/s Alex Ziskind reported for an older Kimi K3 on four M3 Ultras. At about 238 tok/s prompt reading, a 30k-token agent prompt waits about two minutes for the first word. In Ziskind's app-building test (the video is sponsored by the cloud provider, as he disclosed), the cloud agent finished in 15 minutes and the local cluster took four hours. The cluster serves one user at a time; on 256 GB, total throughput peaked at four concurrent users and fell at eight.
- **[16:27–18:14]** Value math, in the speaker's best case: 15 tok/s for a year is about 473 million tokens, worth $9,461 at Claude Opus 5.5's $20-per-million output rate, so the $89,196 cluster needs about 9.4 years to "pay back." At Kimi's $10-per-million hosted rate it takes about 18.9 years. Electricity is roughly $2,400 a year for four machines at 385 W. The $89,196 equals about 37 years of Claude Ultra.
- **[18:14–22:03]** Capability and use cases: on Zero Research's experimental test, Kimi K3.1 Pro sat about 4.6 months behind the frontier, roughly Claude Opus 4.8 by the speaker's reading, and gained less from extra thinking time. Spicy Neuron's six months of local use put open models 6–12 months behind cloud. Legitimate cases the speaker accepts: code that legally cannot leave the premises; long unattended jobs (Federico Viticci reported research agents on DeepSeek V4 Flash running 24 hours a day for 99 days on a 256 GB M5 Ultra, at "$0" in his words); and weights that do not change under you.
- **[22:03–24:52]** Verdict: the single 512 GB box is not a Claude replacement; the four-Mac cluster matches on one benchmark but is too slow for interactive agents. The speaker's pick is a 256 GB M5 Ultra ($10,799) for routine local work plus Claude Max at $100 a month for hard tasks, buying 512 GB only if a required model will not fit in 256 GB and the data cannot leave. Rent Kimi first: Moonshot charges $2 per million input and $10 per million output tokens. He cites Bloomberg's Mark Gurman as reporting no M6 Ultra, with the next chip likely an M7 in 2028.

## Concepts

- Unified memory and memory bandwidth
- Mixture-of-experts models: total vs active parameters
- Tensor parallelism and power-of-two cluster sizes
- Thunderbolt full-mesh topology and RDMA
- Native low-bit weights vs post-hoc quantization
- Prefill (prompt reading) vs decode (writing) speed
- Cost per token vs total cost of ownership

## Relevance to the book

This source supports Chapter 02 (open-weight model choice, quantization, and how to read vendor vs independent benchmarks such as Terminal-Bench), Chapter 03 (sizing memory for a model, multi-Mac clusters, single-user throughput, and prefill cost), and Chapter 04 (agent harness costs on long prompts and concurrent helper agents). The payback and token-value arithmetic is the speaker's and uses late-2026 prices, so recheck before citing.

## Transcript

The full transcript is
[`transcripts/transcript_6UjDw-2s4ik.md`](transcripts/transcript_6UjDw-2s4ik.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
