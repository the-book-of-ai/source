---
video_id: "0y9B_sDLxjQ"
title: "The Open Model That Popped the AI Bubble"
channel: "Kai"
speaker: null
published: 2026-08-04
url: "https://www.youtube.com/watch?v=0y9B_sDLxjQ"
duration: "PT9M20S"
topics:
  - qwen
  - open-weight models
  - benchmarks
  - inference pricing
  - frontier models
---

# The Open Model That Popped the AI Bubble

## One-sentence summary

Kai argues that Alibaba's Qwen 3.8 Max, promised as the first open-sourced Max-class Qwen, threatens not the closed labs' technology lead but their pricing premise, because a downloadable near-frontier model makes AI bills negotiable. He cautions that every headline number so far is Alibaba's own, that the model still trails on hard coding, and that the missing license and independent scores are what to watch.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–00:51]** In Alibaba's lead demo the model, left alone in an empty repository for 16 days, filed 151 issues, assigned them to itself and merged 127 pull requests across 265 commits with no human in the loop; Alibaba shipped it today with weights promised the following week.
- **[00:51–01:39]** In further demos it reproduced a research paper's six main results in 125 hours of compute, 7,600 lines of code and 33 GPU training jobs, beating the paper's method on AIME 24 by 2.7 points, and in a live Tianchi competition against 526 human teams lifted accuracy from 0.60 to 0.853 over 45 submissions, finishing ahead of 458 teams.
- **[01:39–02:28]** It also reduced a cryptographic block from 8,298 to 678 gates (die area down 81% after layout) and, run as a shop on anonymized Taobao data, turned 100,000 yuan into 416,252 yuan over a simulated fiscal year, 38% ahead of the runner-up.
- **[02:28–03:19]** The machine is a 2.4-trillion-parameter mixture of experts with 95B active per token (about 4%), a million tokens of context, and text, image and video input; Alibaba's new Recreation Bench tests rebuilding a running application from clicks and keystrokes alone across five platforms.
- **[03:19–04:31]** In Alibaba's own table it leads on Terminal-Bench 2.1 (86.6, above Opus 4.8 and Fable 5 at 84.6, below GPT 5.6 Sol at 88.8), PaperBench (93) and IFBench (82.8), but trails badly on hard coding — SWE-bench Pro 67.7 vs Fable 5's 80 and Frontier SWE 73.5 vs 88.8 — while GPQA Diamond barely moved (92.4 to 92.6) and Alibaba's own RL scaling curve turns down after about 4,000 training environments.
- **[04:31–05:44]** All launch numbers are Alibaba-run, some multimodal comparisons use Qwen 3.7 Plus rather than Max, and at recording there was no Artificial Analysis entry, no LM Arena position, no license and no technical report; the one outside evaluation the speaker cites scored a preview 80/100 against Kimi K3's 83 on a 269-file architecture task, with none of its 44 tool calls failing.
- **[05:44–06:31]** Against Anthropic's and OpenAI's IPO filings, which the speaker says rest on frontier intelligence staying scarce, Alibaba prices at $2 per million tokens in and $6 out, with Kimi K3 a week earlier and GLM's next release behind it — a queue of open near-frontier models undercutting the scarcity premise, even though Fable 5 remains better at most viewers' actual work.
- **[06:31–07:35]** Reviewers found it very good and very slow, the cheap pricing is preview pricing at 10% of standard rate, no license is published yet, and an Alibaba engineer described the model as continuously evolving — a moving target for workflows.
- **[07:35–08:07]** Of three ways in, running the 2.4T flagship yourself is a multi-node data-center job, waiting for the smaller Qwen 3.8 27B checkpoint suits real hardware, and the speaker's own route was a $6 light API tier that speaks both OpenAI and Anthropic API formats, so Claude Code, Codex and OpenClaw work with a base-URL swap.
- **[08:07–08:40]** Hosted use sends data to servers in Hangzhou and consumer traffic feeds training by default, which the speaker treats as fine for hobby work and a compliance question for regulated work; self-hosting the weights, once released, is the actual answer, with the weights drop and Artificial Analysis's independent score the two dates to watch.

## Concepts

- Open weights as a price floor on hosted inference
- Vendor-run vs independent benchmarks
- Mixture of experts at trillion-parameter scale
- Agentic and computer-use benchmark design
- Preview pricing and unpublished licenses
- Data residency for hosted Chinese models

## Relevance to the book

Supports Chapter 02's discussion of open-weight model families, benchmark literacy and licensing risk, and Chapter 04's framing of per-task agent costs when a near-frontier model is cheap or self-hostable. All benchmark and pricing figures are Alibaba's as reported on 2026-08-04 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_0y9B_sDLxjQ.md`](transcripts/transcript_0y9B_sDLxjQ.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
