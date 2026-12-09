---
video_id: "PfR4S3Zzdoo"
title: "Bytes Is This The End of Token?"
channel: "Kai"
speaker: null
published: 2026-10-30
url: "https://www.youtube.com/watch?v=PfR4S3Zzdoo"
duration: "PT23M33S"
topics:
  - tokenization
  - byte-level models
  - inference cost
  - context windows
---

# Bytes Is This The End of Token?

## One-sentence summary

Kai reviews two byte-level model papers: Meta and University of Washington's "Breaking the token ceiling", whose 4-point advantage is a fitted forecast (the trained checkpoints differ by 0.2 points), and Cartesia's HNet, which reports a measured data-efficiency gain at roughly token-level cost. He concludes that tokenizers may be on their way out, but the cost of each expensive model step is not, so the number of bytes packed into each step is what matters. Until byte models ship in APIs and runtimes, he says, bills stay priced in tokens and users should track cost per megabyte.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–04:21]** The motivation is a bill that rose about 20% after an upgrade, because the new tokenizer produced 1 to 1.35 times as many tokens at an unchanged per-token price. The speaker calls tokenizers handwritten rules plus a fixed vocabulary; he says Llama 3's two vocabulary tables are about 29% of the model's parameters. An Oxford study from 2023 found the same text can take up to 15 times as many tokens in some languages as in others.
- **[04:21–07:44]** "Breaking the token ceiling" (Meta FAIR and University of Washington, September 11) trains three 25-layer models distilled from Llama 3 8B: one reads tokens, one reads bytes, and one reads bytes with an end-of-token marker. Fitted curves predict a 52.4% ceiling for the marker model against 48.4% for tokens, which the speaker treats as a forecast. The trained checkpoints score 44.6 and 44.4, a 0.2-point gap, and reaching the forecast would need about 7.6 times the largest run's compute. The byte model spends 6.35 times more compute per byte, so its "one-sixth the data" result is a trade, not a free win.
- **[08:09–11:06]** Inference is the cost that matters for API users. A Llama 3 token covers about 4.5 bytes, so the byte model needs about 5.5 steps for the same text and about 3.9 times the weight reads. The speaker's RTX 5090 arithmetic gives about 495 tok/s for the token model against about 127 tokens' worth of text per second for the byte model. Prefill is 6.35 times slower; a 30K-token prompt that takes 2 s for tokens takes about 13 s. At a 128K-position window the token model holds about 576K bytes and the byte model about 105K. For a 100K-token codebase, the KV cache is about 20 GB for tokens and about 113 GB for bytes (1.29B-parameter model, as stated).
- **[11:06–13:52]** The paper's own data show Gemma 2B, a token model with downloadable weights, at 50.3 on the same six benchmarks, close to the byte model's 52.4 ceiling. BLT ("Byte Latent Transformer", December 2024, first author Artidoro Pagnoni) groups bytes into patches by entropy, so the large model runs once per patch. The speaker reports it scaled to 8B parameters and 4T bytes, with about 50% less inference compute than Llama 3 at matched performance, and spelling accuracy of 99.9% against Llama 3's 1.1%. Runtimes are still built for tokens.
- **[13:52–16:46]** HNet (Cartesia, from Albert Gu, October 28) learns its own chunk boundaries: small layers read every byte, and the main network sees one position per 7.6 bytes, against 4.5 for a Llama 3 token. Per training byte it spends about 4.44B operations against 4.36B for SmolLM3 (3B), within 2%. It matched SmolLM3's benchmarks after about 1T training tokens against SmolLM3's 11.1T, which the speaker calls a measured 10x data-efficiency gain. Caveats: 3.67B against 3.08B parameters, Cartesia's own recreation of SmolLM3's recipe, no inference-speed benchmark, and weights not yet released.
- **[17:10–18:42]** Tokenizer changes already move bills. Anthropic's Claude Opus 4.7 kept its per-token price but shipped a tokenizer producing 1 to 1.35 times the tokens for the same text; one measured system prompt was 1.46 times larger, and real bills rose 12–27% on longer prompts after caching. A German model, Aleph Alpha, reportedly produces 15% fewer tokens than GPT-5 on the same text. The Oxford study also found byte encodings differ by more than four times across some languages, so bytes are not a level field either.
- **[18:42–19:16]** The practical step: total the bytes of text sent and received in one week of API logs, divide the bill by that total to get cost per megabyte, and repeat after every model upgrade. If cost per megabyte rises while the per-token price is flat, the tokenizer changed.
- **[19:16–20:51]** Byte models help now for low-resource languages, narrow private data, and character-level tasks such as spelling correction and OCR cleanup. AI2's Bolmo (7B, Apache 2.0, on Hugging Face) is a patch-based byte model that can be downloaded today. Meta's byte models from the "token ceiling" paper have no released weights.
- **[20:51–22:17]** The speaker's verdict: tokenizers are probably on the way out, since models can learn their own chunking. The cost of each expensive model step is not going away. Every working design packs several bytes into each step (HNet about 7.6, BLT about 8), while Meta's end-of-token model packs 4.5, the same as the token model it replaces. His test for any byte-model headline: how many bytes go into each expensive step. For this year's API bills, nothing changes.

## Concepts

- Tokenizer, vocabulary and handwritten pre-tokenization rules
- Byte-level modeling
- Learned or entropy-based chunking (HNet, BLT)
- Bytes per model step as the inference unit
- Prefill vs decode and KV cache growth with context length
- Fitted scaling curves vs measured checkpoints
- Tokenizer drift and cost per megabyte

## Relevance to the book

Chapter 02 (Models) gains the architecture comparison: byte-level inputs, BLT and HNet, and the open-weight status of each. Chapter 03 (Running a Model) gets the local-inference costs of byte models: weight reads per byte, prefill slowdown and KV cache growth. Chapter 05 (Building a Working Stack) gets the cost-per-megabyte method for tracking spend across model upgrades. The fitted 52.4% figure is a forecast, the 44.4 vs 44.6 comparison is measured, and HNet's results are reported by its authors and a reproduction the speaker describes, so the book should keep these distinctions when citing them.

## Transcript

The full transcript is
[`transcripts/transcript_PfR4S3Zzdoo.md`](transcripts/transcript_PfR4S3Zzdoo.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
