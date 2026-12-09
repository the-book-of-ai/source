---
video_id: "dXieY9PwvJg"
title: "DeepSeek's $1 Billion Is a Price Hike, Not Growth"
channel: "Kai"
speaker: null
published: 2026-09-25
url: "https://www.youtube.com/watch?v=dXieY9PwvJg"
duration: "PT12M59S"
topics:
  - inference pricing
  - open-weight models
  - api costs
  - coding agents
---

# DeepSeek's $1 Billion Is a Price Hike, Not Growth

## One-sentence summary

Kai argues that DeepSeek's reported jump to a $1B annualized revenue run rate was driven mostly by a large August price increase rather than by growth in paid usage. Because the weights are MIT-licensed, much of the model's growing usage moved to cheaper third-party hosts, so model popularity and DeepSeek's own API revenue diverged.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:16–02:52]** The $1B annualized figure came from founder Liang Wenfeng speaking to investors during fundraising, relayed by The Information; it is not a public filing or audited report, and DeepSeek published nothing itself. From January through July DeepSeek booked about ¥475M (roughly $70M).
- **[02:52–03:19]** Two things changed between July and September: real usage growth, with DeepSeek models rising from about 5% of OpenRouter token volume in February to nearly 20% by June, and a substantial price increase on August 16 that viral posts conflated with growth.
- **[03:19–04:54]** The new pricing splits peak (Beijing office hours) and off-peak rates for V4 Flash and V4 Pro: output tokens rose 2.25x off-peak and 4.5x at peak, and cached input on Pro rose 12x, hitting coding agents that resend the same context hardest.
- **[04:54–05:43]** OpenCode's Dax reported his users spending $130,000 per day (about $47M annualized) on DeepSeek at a 96.56% cache-hit rate, making OpenCode its largest customer on the speaker's account, and began looking for alternative hosting when the hike took effect.
- **[05:43–07:21]** If revenue roughly doubled while prices rose 2x–4x, paid volume was flat or fell; repricing one March 2025 traffic day under the new sheet gives a bill about 2.4x higher. By July the same V4 Flash had 31 providers on OpenRouter, with Nebius, Together, Parasail, and CoreWeave still charging old or lower prices for the same MIT-licensed weights.
- **[07:48–09:07]** DeepSeek's own figures put its API gross margin at 82.9% from January through July at the old prices, so the hike was not loss recovery; with over 70% of GPU capacity devoted to training and under 30% to serving, Kai reads the increase as traffic shaping, like surge pricing, to manage overload.
- **[09:07–10:43]** Prices had been expected to fall once Huawei Ascend 950 supernodes shipped in volume, but with the chips not yet arrived (Bloomberg reportedly cited plans for at least 160,000 Ascend 950DT chips), pricing did the load-management work instead; on September 10, V4.1 Flash partly reversed the hike, returning cached input on Flash to near pre-August levels, so the $1B run rate was measured under prices that partly no longer exist.
- **[10:43–12:19]** The first doubling to a $500M run rate was real demand, the second was mostly the price sheet, and any next doubling must come from customers; heavy agent users should measure their own cache ratio (the speaker cites a source putting DeepSeek's near 99%, and notes five percentage points of cache ratio can nearly double an input bill), while lighter users should shop among providers and pin a specific provider in router configuration.

## Concepts

- Revenue = price × volume
- Price-driven vs volume-driven revenue growth
- Peak/off-peak API pricing as traffic shaping
- Cached-input pricing and cache-hit ratio
- Open weights decoupling model usage from vendor revenue
- Run rates measured during fundraising

## Relevance to the book

Supports Chapter 02's open-weight model and licensing discussion, Chapter 04's treatment of agent token costs (cached input dominates coding-agent bills), and Chapter 05's practical provider-selection and routing advice. All prices, margins, and run-rate figures are the speaker's reporting as of 2026-09-25 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_dXieY9PwvJg.md`](transcripts/transcript_dXieY9PwvJg.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
