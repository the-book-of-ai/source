---
video_id: "cGhT8G408lA"
title: "Kimi K3 + DSpark Is INSANE (Beats Claude + 3x Faster + OpenSource)"
channel: "Kai"
speaker: null
published: 2026-08-01
url: "https://www.youtube.com/watch?v=cGhT8G408lA"
duration: "PT10M15S"
topics:
  - kimi k3
  - dspark
  - speculative decoding
  - open-weight models
  - inference speed
---

# Kimi K3 + DSpark Is INSANE (Beats Claude + 3x Faster + OpenSource)

## One-sentence summary

Kai argues that Moonshot's open-weight Kimi K3 matches or beats Claude Opus 4.8 on the coding benchmarks he cites at about half the per-task cost, and that Interact's DSpark speculative-decoding drafter triples its single-request throughput to 370 tok/s with byte-identical output — though serving a 2.8-trillion-parameter model still needs an 8-GPU Blackwell node.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:38–01:17]** On the Artificial Analysis Intelligence Index Kimi K3 scores 57 against Claude Opus 4.8's 56, and on the blind-voted Frontend Code Arena it entered at number one with an Elo of 1,679, ahead of Claude Fable 5 at 1,631.
- **[01:17–02:04]** K3 posts 81.2 on Frontier SWE, 88.3 on Terminal Bench 2.1 and a field-leading 42.0 on SWE Marathon; Artificial Analysis puts its cost per completed task at about $0.94 against Opus 4.8's $1.80, with API output at $15 vs $25 per million tokens and weights on Hugging Face under a modified MIT license.
- **[02:04–02:53]** K3 is a mixture-of-experts model with 2.8 trillion total parameters but only 16 of 896 experts firing per token, about 104 billion active parameters per forward pass.
- **[02:53–03:45]** It holds a million tokens of context using Kimi Delta Attention, which Moonshot claims decodes 6.3x faster at million-token context than standard quadratic attention, and it has native vision for images, screenshots and video.
- **[05:29–06:02]** With DSpark enabled on Nvidia GB300 hardware, single-request throughput rises from 118 to 370 tok/s (3.14x); the draft is accepted for about 4.73 tokens per step on coding and other low-entropy tasks, dropping to about 2.61 on creative writing.
- **[06:02–06:50]** DSpark combines a block-diffusion backbone drafting seven tokens in parallel, a lightweight Markov head and a confidence head that decides which guessed tokens are worth verifying; verification guarantees the output is exactly what token-by-token generation would have produced.
- **[06:50–07:43]** The DSpark drafter mirrors K3's MLA attention so draft and target share one KV-cache layout (a 576-element latent per token), was trained on hidden states extracted from vLLM itself in about one afternoon of compute, and attaches in vLLM with a single serve flag.
- **[08:09–08:46]** The speaker cautions that 3.14x is a ceiling for a single clean request, not a busy server, and that using a drafter not trained for Kimi K3 collapses the acceptance rate and adds overhead.
- **[08:46–09:34]** The native MXFP4 checkpoint is about 1.5 TB and the official vLLM recipe requires at minimum an eight-GPU Blackwell node; Artificial Analysis measured K3's hallucination rate at 51%, up from 39% on its predecessor, so the speaker advises verifying factual output.

## Concepts

- Mixture of experts: total vs active parameters
- Speculative decoding and draft-model acceptance rate
- Block diffusion drafting, Markov head and confidence head
- Byte-identical verified output vs quality trade-offs
- Per-token vs per-task cost
- Hallucination rate alongside benchmark gains

## Relevance to the book

Supports the open-weight model landscape and benchmark/cost comparisons in Chapter 02, the serving requirements and speculative-decoding optimisation for large MoE models in Chapter 03, and the choice of coding models for agent harnesses in Chapter 04. All benchmark, price and speed figures are the speaker's as of 2026-08-01 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_cGhT8G408lA.md`](transcripts/transcript_cGhT8G408lA.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
