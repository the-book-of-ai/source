---
video_id: "dgBarn8aUYg"
title: "The Most Underrated Feature of Your Gemini Plan"
channel: "Kai"
speaker: null
published: 2026-12-13
url: "https://www.youtube.com/watch?v=dgBarn8aUYg"
duration: "PT26M52S"
topics:
  - cloud-gpu
  - cost
  - local-inference
  - agents
  - performance
---

# The Most Underrated Feature of Your Gemini Plan

## One-sentence summary

Kai reframes the Colab compute units bundled with Gemini plans as a capped meter whose exchange rate Google changes without notice, and shows they are worth roughly their retail price—best spent on short, finite jobs like a two-hour test drive of a 96 GB card before buying hardware.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:41]** Google AI Pro's 200 units bought 22 hours on a 96 GB Nvidia card in July and buy 16 hours this week at the same $19.99/month. The plan page never changed; what a unit buys did, without announcement. He credits the popular demos (a 1080p Blender render in 1:43 for 0.6 cents from an 8 GB Mac, two models on one 24 GB card for about 4 cents per 10 minutes, a folder of transcriptions for 10 cents) but disputes calling the feature "free."
- **[02:14–03:01]** Two properties are genuinely unusual: there is no overdraft (exhausted paying users drop to the free tier rather than being billed), and units roll over for 90 days, which is how one creator found nearly 3,000 unspent.
- **[03:01–05:10]** The pricing is circular by design. Plus is $4.99 for 50 units, Pro $19.99 for 200, Ultra $99.99 for 1,000 and $199.99 for 2,000—exactly 10 cents per unit on every tier, the same as buying 100 standalone Colab units for $9.99. So "200 units is $20 of GPU time" restates the price rather than revealing a bonus; the units feel free only if you would pay for Gemini anyway.
- **[05:10–06:44]** A unit has no published value in hours. Google says it depends on the VM configuration and that limits and GPU types vary over time without published rates, so every per-hour figure is crowdsourced. Cody Collier's July 27 log put the L4 at 1.54 units/hour, the 40 GB A100 at 5.30, the G4 (96 GB RTX Pro 6000 Blackwell) at 8.90, and the H100 at 18.05.
- **[06:44–09:02]** User logs show the rate rising repeatedly with no plan-page change: GitHub issue 6194 (October 29) reports an 80 GB A100 jumping from 6.77 to 8.88 units/hour mid-run on an unchanged notebook, and the G4 moved 8.9 → 10.05 → 11.2 → 12.35. Versus July that is +39% on the G4, +81% on the A100, +77% on the L4—Pro's 200 units went from 22.5 to 16.2 G4 hours, 37.7 to 20.9 A100 hours, and about 130 to 73 L4 hours. Google had not replied to the issue at recording time.
- **[09:02–09:51]** He corrects two figures from the popular videos: the "160 hours on the $20 plan" headline only works on the T4, the oldest and slowest card, and one video credited the $100 Ultra plan with about 1,500 units where Google's table says 1,000. His practical advice is to check the live rate yourself in the resource monitor or with `colab usage` before any serious run.
- **[09:51–11:46]** Priced against Vast.ai, the units are fair but not a gift. A G4 hour costs about $1.24 of units versus Vast's $1.60 median and $0.93 floor; a 40 GB A100 hour about $0.96 versus an $0.84 median for an 80 GB A100; an L4 hour about $0.27 versus $0.32. Pro's 200 units buy roughly $15–26 of equivalent rental time depending on card and listing.
- **[11:46–13:48]** Availability is the real limiter: highly liked comments describe 15-hour waits for a G4 that is reclaimed after 10 idle minutes, posts report no L4, H100, or G4 allocations on given days, and even Ultra subscribers report 30-minute waits or no compute. Google's wording promises "priority access" while its FAQ says resources are not guaranteed—priority is a better place in line, not a reserved seat.
- **[13:48–15:42]** Units bill for the assigned machine, not for running code, so an agent-driven notebook keeps metering after the job ends. His example: an A100 left connected for eight idle hours at 12.35 units/hour burns about 99 units—half of Pro's month. The `colab run` CLI starts a machine, runs a script, retrieves output, and releases the machine so the meter stops with the job, but it supports only Linux and macOS, not Windows.
- **[15:42–17:46]** The slow private-chatbot demos were memory-bandwidth-bound, not compute-bound. A roughly 9 GB Qwen 14B on the L4 (300 GB/s) has a ceiling near 33 tokens/s before overhead, matching the observed 16–30 tokens/s. A 12 GB RTX 3060 has more bandwidth (360 GB/s) and an RTX 3090 has 936 GB/s (about 104 tokens/s on the same file) while renting at a $0.21 median—cheaper and faster than the Colab L4 for a model that fits in 24 GB. The G4's 1,597 GB/s would allow about 177 tokens/s, but that is the scarce card.
- **[17:46–19:23]** On policy: the FAQ bans standing web services, remote proxies, mining, deepfakes, and multi-account limit evasion on all runtimes; SSH shells, remote desktops, and web UIs are banned only on the free tier and permitted with a positive paid balance. An interactive chat window tunneled to your own laptop is fine, sharing it as a service is not, and renders, transcription batches, and test drives are untouched by the bans. One user reported suspension after a CLI opened listening ports. The VM is private to your account but still Google's server, so anything that cannot leave the house should run at home.
- **[19:23–21:25]** Ultra 20X is the one tier where units exceed their price: 2,000 units is about 162 G4 hours at 12.35 units/hour, worth roughly $259 at Vast's median against a $199.99 plan; Ultra 5X is about 81 hours, or $130 against $99.99. Ultra also adds background execution after the laptop closes and larger Google Cloud credits ($40/$100 versus $10 on Pro). The value depends on getting the card, spending units within 90 days, and the rate holding.
- **[21:49–23:11]** The structural advantage over hourly rental is the capped meter: at zero units you drop to the free tier with no card charge, and 90-day expiry prevents a forgotten balance. T4 hours are the least valuable part of the plan because Kaggle already gives free T4 sessions with a weekly quota; the hours worth spending are on the big, scarce cards.
- **[23:11–26:44]** His recommended use is finite jobs with a clear finish line: a render, a transcription batch, a small fine-tune, or a two-hour G4 test drive (about 25 units, an eighth of Pro's month) loading the exact model you are considering buying hardware for, with real messy prompts, before deleting the runtime. Colab is the wrong tool for always-on serving, for regions that only ever get a T4, and for Windows users who cannot use `colab run`; buying the plan only for GPU time barely beats spending $19.99 directly on Vast (12.5 hours at median versus 16.2 if the card is available). His checklist: check the rate before every job, pick work that finishes, use `colab run` where supported, delete the runtime once output is saved, and never build anything that needs the card to still exist tomorrow.

## Concepts

- Compute credits as a private currency with a floating exchange rate
- Silent repricing versus an unchanged advertised allowance
- Capped meters, no-overdraft billing, and credit expiry
- Idle-runtime billing versus job-scoped execution (`colab run`)
- Memory bandwidth, not VRAM capacity, as the chat-speed ceiling
- GPU scarcity, priority queues, and idle reclamation
- Acceptable-use boundaries for interactive versus standing services
- Renting a test drive before committing to a hardware purchase

## Relevance to the book

Chapter 03 (Running a Model) gets a worked cost model for choosing between local hardware, hourly GPU rental, and subscription compute credits, plus a clear demonstration that memory bandwidth—not VRAM size—sets token throughput. Chapter 04 (Agents and Harnesses) can use the MCP-driven notebook example to show why agent jobs must release their runtime on completion and why unattended, always-on workloads belong on hourly rental or per-token APIs rather than on an interactive notebook meter.

## Transcript

The full transcript is
[`transcripts/transcript_dgBarn8aUYg.md`](transcripts/transcript_dgBarn8aUYg.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
