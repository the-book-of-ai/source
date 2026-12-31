---
video_id: "e2To5nC-Qrk"
title: "How to get FREE INFERENCE using the Agent Zero Token"
channel: "Agent Zero"
speaker: null
published: 2026-01-19
url: "https://www.youtube.com/watch?v=e2To5nC-Qrk"
duration: "PT8M37S"
topics:
  - token staking and lock multipliers
  - shared inference quotas
  - wallet allowances and contract verification
  - configuring api providers in an agent
---

# How to get FREE INFERENCE using the Agent Zero Token

## One-sentence summary

A walkthrough of staking the Agent Zero token (AOT) to receive a share of a
daily pool of Venice AI inference credits, then generating an API key and
configuring Agent Zero to use it.

## Key claims

These are the presenter's explanations and demonstrations, taken from the
timed transcript. Token mechanics and quotas are as described in the video.
The presenter says it is not financial advice.

- **[00:01–00:40]** AOT is described as a way for the open-source project's
  developers to be paid and to enable distributed governance; voting requires
  staking AOT, which he says makes it harder to game. Another use is inference
  through the Venice AI API.
- **[00:40–01:51]** A global API quota is shared among everyone staking AOT,
  so it is a shared pool rather than free inference from nowhere. A small
  stake gives a small daily quota. The quota resets at midnight UTC, and near
  the end of the day, if much quota remains, users get a dynamic boost above
  their base quota.
- **[01:51–03:30]** A web3 wallet such as MetaMask is needed, and AOT can be
  bought on decentralized exchanges. He warns that prices can be highly
  volatile and advises checking the contract address against the official
  site to avoid clones or scams. AOT is on the Base network, so funds on other
  networks must be bridged.
- **[03:30–05:06]** After connecting the wallet, he stakes 10 tokens. With no
  lock, the multiplier is 1x and the stake can be withdrawn anytime; longer
  locks raise the multiplier, and a two-year lock gives 9x, but the stake
  cannot be withdrawn before the lock ends.
- **[05:06–06:11]** An allowance must be approved in the wallet before
  staking. With 1 token unlocked and 10 tokens locked for two years, his total
  stake is 11 but his stake score is 91. The API dashboard shows the daily
  credits.
- **[06:11–07:50]** He generates an LLM API key and pastes it into the "Agent
  Zero Venice AI" provider in Agent Zero, which differs from the regular
  Venice AI provider used for a personal Venice key. He picks models from the
  Venice model list and recommends checking capabilities such as function
  calling, reasoning, and vision, noting the browser model needs vision.
- **[07:50–08:30]** A test chat searches memories with the utility model and
  returns an LLM response using the generated key.

## Concepts

- Token staking and lock multipliers
- Shared inference quotas
- Wallet allowances and contract verification
- Configuring API providers in an agent

## Relevance to the book

The video is mostly about a project token and an inference credit scheme. It
touches on choosing and configuring model providers for an agent, a minor
connection to Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_e2To5nC-Qrk.md`](transcripts/transcript_e2To5nC-Qrk.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
