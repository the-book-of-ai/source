---
video_id: "c9xCBROqB2E"
title: "The Free 32GB VRAM Server You Didn't Know Existed"
channel: "Kai"
speaker: null
published: 2026-11-21
url: "https://www.youtube.com/watch?v=c9xCBROqB2E"
duration: "PT24M7S"
topics:
  - free compute
  - kaggle
  - cost per token
  - privacy
---

# The Free 32GB VRAM Server You Didn't Know Existed

## One-sentence summary

Kai tests the popular "free 32 GB GPU server" tutorial, which runs Qwen 3.8 27B on Kaggle's free T4 pair behind Ollama and a Cloudflare tunnel, and finds that it works but keeps costing setup time, is fragile, and sits in a gray zone of Kaggle's terms. He argues that "free" is a currency you pay in hours, access, data or identity, so the right choice depends on which currency you can afford: Kaggle for learning, training and sizing decisions; a capped cloud credit for a real endpoint; cheap hosted tokens for daily coding with a provider whose data policy you have read; and local hardware when code must stay on-premises.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–03:52]** The tutorial: a Kaggle notebook installs Ollama, serves Qwen 3.8 27B (about 16.8 GB to download, under 17 GB at 4-bit) across two 16 GB T4 GPUs with about 29 GB system RAM and roughly 30 GPU hours a week, and exposes it through a Cloudflare tunnel. Reported speed is about 16 tok/s. By late September the speaker counted 53 near-identical videos with more than 600,000 views combined.
- **[03:52–05:10]** Sponsored segment: TestSprite 4.0, a testing agent that the video presents as catching agent changes that break unrelated parts of an app. The video makes no independent claim about its performance.
- **[05:10–06:52]** Operational cost: Kaggle ends a session after 20 minutes of notebook inactivity. Each restart means reinstalling Ollama, re-pulling the model, and getting a new tunnel address, which the speaker and a forum post put at 15–30 minutes. One forum user estimated about six usable hours of a supposed 30 per week.
- **[06:52–08:59]** The currency framing: the speaker prices free GPU time in hours. Thirty hours at about 16 tok/s is roughly 1.75 million tokens, about 88 cents at a cheap host's $0.50 per million output tokens. He estimates about $35 of compute a week from two T4s (using Modal's $0.59/hour T4 price), so the compute is worth roughly 40 times what it yields in tokens.
- **[08:59–11:36]** Access is tightening: Kaggle retired the P100 in mid-September, leaving the T4 pair as the only GPU tier, and users report "no accelerator available" errors. The TPU option (eight chips, 128 GB, 20 hours a week) reportedly ran Qwen 3.8 27B at 16-bit at 130 tok/s. Enabling it required a biometric face scan through Persona, one per account.
- **[11:36–13:42]** Terms and risk: Kaggle's acceptable-use policy bans crypto mining, server farming and "activity unrelated to ML data science". The speaker found no official Kaggle statement that LLM serving gets accounts banned, but describes user reports of bans for keep-alive scripts and of a request to flag tunnels; these are unverified. Ollama has no authentication by default, so a public tunnel URL is an open model endpoint.
- **[13:42–15:19]** Modal as the "real server" option: $30 of monthly credit, per-second billing, scale-to-zero and a stable HTTPS endpoint, but a payment method is required up front. Modal keeps a GPU warm for 15 minutes after the last request, which the speaker estimates at about $0.49 per idle cooldown on an L40S, so a workspace budget should be set before deploying.
- **[15:19–16:53]** Single-user economics: at 8-bit, Qwen 3.8 27B's roughly 28 GB of weights on an L40S (864 GB/s) limit one user to about 31 tok/s. By the speaker's arithmetic, $30 buys about 1.7 million tokens that way, versus about 60 million from the cheapest hosted provider, because hosts batch many users against each read of the weights.
- **[17:21–18:40]** Free tokens: AMD's Token Lab, OpenRouter (50 requests a day free, 1,000 a day after a $10 deposit) and others offer free inference. The speaker cites a researcher who found nine of 19 free OpenRouter models served by providers whose published policy allows training on prompts, and notes that Google's free Gemini API terms allow human review. His point: with a coding agent, what gets sent is code, architecture and possibly environment files.
- **[19:04–23:44]** Local option and verdict: Qwen 3.8 Flash (125B total, about 6B active per token) reportedly ran at up to 30 tok/s generation and 900 tok/s prompt reading on an RTX 5060 laptop GPU with 8 GB VRAM and 32 GB RAM, with caveats about small quantization. The speaker estimates about 25 cents of electricity per million tokens at 150 W. Verdict: Kaggle suits learning, training runs and hardware sizing; a tunnel for daily coding is the wrong fit; pick by which currency you can spend.

## Concepts

- Free compute as a currency (time, card, identity, data)
- Ephemeral sessions and idle timeouts
- Single-user inference vs batched hosting
- Per-hour vs per-token pricing
- Acceptable-use policies and terms of service
- Data retention and training policies of free hosts
- Mixture-of-experts active vs total parameters

## Relevance to the book

This source supports Chapter 03 (sizing a 27B model against 16 GB and 32 GB cards, and the speed of a laptop with system RAM), Chapter 04 (exposing a local endpoint without authentication, and where prompts and code end up on free hosts), Chapter 05 (choosing a deployment path such as Modal or hosted tokens), and Chapter 06 (Kaggle, Modal and OpenRouter as tools). Pricing, quotas and policy wording are as the speaker read them in November 2026 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_c9xCBROqB2E.md`](transcripts/transcript_c9xCBROqB2E.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
