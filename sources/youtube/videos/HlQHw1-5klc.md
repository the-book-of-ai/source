---
video_id: "HlQHw1-5klc"
title: "Why China Is Giving Away Billion Dollar AI for FREE"
channel: "Kai"
speaker: null
published: 2026-11-30
url: "https://www.youtube.com/watch?v=HlQHw1-5klc"
duration: "PT24M40S"
topics:
  - open weights
  - licensing
  - api pricing
  - business models
---

# Why China Is Giving Away Billion Dollar AI for FREE

## One-sentence summary

Kai argues that "free" Chinese AI is really three things: a free downloadable file, a per-token service that is the actual business, and a release policy that decides which models are published at all. He concludes that the losses on the paid side are carried by public shareholders, private investors and cloud profits, and that the newest flagships are increasingly released API-only, so the free menu is shrinking at the top.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–01:11]** The speaker downloaded a free open-weight model of about 864 GB, which he describes as over 1.5 trillion parameters under an MIT license. His 16 GB laptop could not load it, so he read the companies' public filings and license texts instead.
- **[01:34–05:13]** He tests four popular explanations (not greedy, a grand plan against US AI, a free-sample strategy, cheaper architectures) and finds them incomplete. His framework splits "free" into the file (a one-time download, with marginal cost mostly bandwidth), the meter (per-token GPU cost, which never stops), and the menu (which models are released and on what terms).
- **[05:42–06:32]** The speaker's estimate: running the large model at usable speed needs about eight data-center GPUs at roughly $7 to $8 per GPU-hour, over $40,000 a month in rental. Matching the lab's own per-token price would take thousands of words per second nonstop, so the file rarely competes with the API for most users.
- **[07:12–08:47]** License fences: one lab requires a separate paid agreement for companies that resell the model as a service above $20 million in annual revenue, and another uses a $50 million threshold. One lab open-sourced its serving engine but kept its caching and load-balancing code private.
- **[09:34–10:23]** Paid API prices rose in 2026, per the speaker: one flagship's output price rose about 4.5x at peak and roughly doubled off-peak, one cached-input category rose 12x, and one coding subscription's top tier doubled.
- **[10:58–11:45]** From listed-company figures the speaker cites: one lab reported about 1 billion yuan in revenue over six months, up about fivefold, and a loss above 2 billion yuan. Another lab's revenue rose nearly 300% while losing over $3 per $1 earned. A large tech company's AI segment posted a loss about 2.5 times its revenue, which the company partly attributed to its free consumer chat app.
- **[12:39–13:50]** Three funding "wallets," by the speaker's account: IPO proceeds (about 10 to 11 months of losses at one company's loss rate), private rounds (a multi-billion-dollar round and a larger later round), and cloud profits (a cloud division with revenue up over 50% and a solid profit).
- **[14:17–17:11]** Government money is "partly" involved: state-linked investors took a share in the high-20% range of one private round, and the speaker says most of that round was private. He argues that distillation, which is reported and contested, lowers only the one-time training cost, not the per-token serving cost.
- **[18:50–20:36]** One lab promised on a slide that its next two flagship generations would stay open, then 14 days later shipped its newest flagship API-only. Draft export rules would restrict the largest models but exempt public weights, use through apps or APIs from abroad, and small local models.
- **[21:03–21:51]** Counterexamples: one lab released its biggest flagship under an open license on launch day, and leaked, unconfirmed figures suggest its API runs at a healthy margin. Another open model reportedly scores higher on independent benchmarks than a rival's newest API-only flagship.

## Concepts

- Open weights vs open-source licensing
- Inference cost (the per-token meter)
- Release policy (the menu)
- License revenue thresholds
- Loss leaders and cross-subsidy
- Distillation and training cost
- Export controls on model weights

## Relevance to the book

Supports Chapter 02 (Models) on open weights, license terms, release policy, and open-vs-closed flagship comparisons. It also informs Chapter 03 (Running a Model) on the hardware reality of trillion-parameter files, and Chapter 05 (Building a Working Stack) on API price volatility when planning costs. Financial, funding and policy claims come from the speaker's reading of filings and press reports; check primary sources before citing any figure.

## Transcript

The full transcript is
[`transcripts/transcript_HlQHw1-5klc.md`](transcripts/transcript_HlQHw1-5klc.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
