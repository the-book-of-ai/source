---
video_id: "SGh85p5WEQg"
title: "Why is Everyone Suddenly Looking At Amazon Ergo?"
channel: "Kai"
speaker: null
published: 2026-12-08
url: "https://www.youtube.com/watch?v=SGh85p5WEQg"
duration: "PT28M41S"
topics:
  - open-weight models
  - inference cost
  - cloud vs local
  - licensing
  - hardware
---

# Why is Everyone Suddenly Looking At Amazon Ergo?

## One-sentence summary

Kai argues that the right comparison for Amazon's free 1.1-trillion-parameter Ergo model is not Ergo versus Kimi or Opus, but Ergo on Bedrock versus every other way to run it, and that each of those alternatives ends up priced against Amazon's own $1 in / $3 out.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:40–03:15]** Ergo is the strongest open-weight model from a US lab on Artificial Analysis and Arena's agent leaderboard, and in one third-party bug-fixing test it roughly tied Opus 5.5 at about a sixth of the cost.
- **[03:15–05:08]** Most favorable launch numbers are Amazon's own runs; in Amazon's own table Ergo beats Opus 5.5 in 2 of 11 rows, and it trails Opus by 21 points on the Artificial Analysis index. It is text only.
- **[05:44–07:35]** As a mixture-of-experts model (~55B active of 1.1T), Ergo computes with about 5% of its weights per token but must keep 100% in memory: 626 GB at 4-bit. There is no small Ergo; DSpark (3.24B) is only a speculative-decoding draft model.
- **[07:35–10:51]** Two 512 GB Mac Studios run a ~3-bit build at about 22 tok/s, with prefill around 1,111 tok/s; at roughly $44,600 of hardware the speaker estimates about $21 per million output tokens and a 7.8-year payback against Bedrock's effective price.
- **[10:51–13:57]** A rented 8x B300 node only beats Bedrock's output price when tuned and kept saturated (~$2.44 per million tokens); at half load the cost doubles, and full saturation needs about 17 billion tokens a month.
- **[13:57–17:29]** Few third-party hosts serve Ergo and most charge Amazon's price. The speaker links this to a license clause requiring a separate agreement for model-as-a-service businesses above $20M total company revenue, while noting that this cause is unconfirmed.
- **[19:07–22:44]** Agent bills are dominated by cached input and reasoning tokens. Ergo is about 3.3x cheaper than Kimi per output token but only about 11% cheaper per task on Amazon's own measurements.
- **[22:44–26:14]** The speaker reads Ergo as a Trainium strategy: a free model that sets Amazon's price as the benchmark every competitor and hardware owner compares against.
- **[26:14–28:21]** Owning the weights still makes sense for internal use (exempt from the clause), regulated or on-premises workloads, fine-tuning, and protection against providers withdrawing access.

## Concepts

- Mixture of experts: active vs stored parameters
- Prefill vs decode in agent workloads
- Hardware payback and utilization
- Per-token vs per-task cost
- Cached input and reasoning tokens in the bill
- Open-weight licenses that limit hosting

## Relevance to the book

Supports the model-selection and open-weight licensing discussion in Chapter 02, the local vs cloud cost trade-offs in Chapter 03, and the token-cost framing for agent workloads in Chapter 04. Most figures are the speaker's arithmetic on third-party benchmarks and prices as of 2026-12-08 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_SGh85p5WEQg.md`](transcripts/transcript_SGh85p5WEQg.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
