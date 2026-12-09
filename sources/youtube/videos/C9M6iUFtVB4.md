---
video_id: "C9M6iUFtVB4"
title: "I Tested Every Local AI Model So You Don't Have To"
channel: "Kai"
speaker: null
published: 2026-09-26
url: "https://www.youtube.com/watch?v=C9M6iUFtVB4"
duration: "PT13M34S"
topics:
  - local inference
  - hardware sizing
  - kv cache
  - quantization
---

# I Tested Every Local AI Model So You Don't Have To

## One-sentence summary

Kai argues that from 12 GB to 48 GB of VRAM the recommended local coding model barely changes — what changes is how much context (KV cache) it can afford and how fast it reads — so buyers should size for working context, enable multi-token prediction and medium reasoning for free speed, and rent rather than buy at the 128 GB tier and beyond.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:49–01:37]** Tier lists that match model size to card size miss the point: across 12–48 GB it is effectively the same 27B-class model, and the real variables are how much of the codebase it can hold and how fast it can read it.
- **[01:37–03:07]** The usual sizing rule (~0.5 GB per billion parameters at 4-bit) ignores the KV cache — the growing per-token notes stored beside the weights; the favoured 27B keeps growing cache in only 16 of 64 layers, so 128K context costs under 9 GB, vs over 21 GB for a similarly sized Mistral 24B where every layer grows.
- **[03:07–03:43]** Agent harnesses spend context before any work: three MCP tool connections reportedly eat 3,000–5,000 tokens, while many default setups allow only ~4,000 tokens of context on smaller cards.
- **[03:43–05:02]** At 4–6 GB only small autocomplete-class models fit and none is a real agent; at 8 GB the 27B spilled into system RAM runs 4–5 tok/s (over an hour for one webpage), whereas a mixture-of-experts model mostly resident in 32 GB of system RAM on a 2016-era 8 GB card reaches ~26 tok/s, albeit with unstable long tool-calling.
- **[05:52–07:07]** At 12–16 GB the standard 4-bit build (~17.4 GB) does not fit a 16 GB card, but a 3-bit build (~13 GB) reportedly builds a working REST API and benchmarks nearly identically on coding tasks; at 12 GB, two different 2-bit uploads of the same model diverged wildly — one matched the hosted API score, the other solved under half as many bugs — so who produced the quantization matters.
- **[07:07–07:50]** At 24 GB the 4-bit build fits but needs ~22 GB at 64K context; 32 GB gives full context; 48 GB only upgrades to an 8-bit build of the same model. Buyers are warned that a laptop GPU sharing a desktop name may carry 24 GB instead of 32 GB and run at roughly half the speed.
- **[07:50–09:29]** Two free settings beat most upgrades: multi-token prediction took cited cards from 48 to 76 tok/s and from 74 to 180 tok/s (with no benefit on Apple silicon in the speaker's account), and dropping the default maximum reasoning to medium kept scores near-identical while one drawing prompt fell from 21 minutes to about 2 minutes with reasoning off.
- **[09:29–11:00]** Only at 128 GB does the model change, to a 100B+ mixture-of-experts needing ~111 GB at 4-bit and generating ~50 tok/s on a mini-PC-class setup — but prefill/read speed lags, so a full prompt reload can take over a minute (a few seconds on a four-GPU rig), making reading speed the binding constraint.
- **[11:00–12:47]** Past that tier the speaker says rent: hosted access to the huge model costs pennies per million output tokens (~10x cheaper than renting the 27B), one high-end GPU's price buys billions of rented tokens, and a pair of AI workstation boxes breaks even only after ~6 years — while heavy daily renters of the 27B can pay off a 24–32 GB card in about a year, and privacy-bound buyers (finance, healthcare, NDA) are exempt from the price logic entirely.

## Concepts

- KV cache as recurring memory "rent"
- Hybrid cache architectures (growing vs fixed layers)
- Quantization provenance at 2–3 bit
- Multi-token prediction / speculative decoding
- Reasoning-effort settings as a speed lever
- Buy-vs-rent break-even for local hardware

## Relevance to the book

Directly supports Chapter 03's hardware-sizing and local-inference guidance (context budgeting over headline model size) and Chapter 05's practical build advice on harness overhead and free inference settings. Figures are community reports relayed by the speaker as of 2026-09-26 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_C9M6iUFtVB4.md`](transcripts/transcript_C9M6iUFtVB4.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
