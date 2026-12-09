---
video_id: "vLqswKyHS64"
title: "NCM Is this the End of LLMs?"
channel: "Kai"
speaker: null
published: 2026-10-19
url: "https://www.youtube.com/watch?v=vLqswKyHS64"
duration: "PT27M1S"
topics:
  - next concept modeling
  - diffusion language models
  - inference speed
  - memory bandwidth
  - parallel decoding
---

# NCM Is this the End of LLMs?

## One-sentence summary

Kai reads the Stanford "next concept modeling" (NCM) paper and concludes it is a real but narrow advance: a coarse-to-fine generator that uses far fewer sequential passes and less weight traffic, and that wins on a Sudoku task and news summaries against diffusion baselines. He argues the "end of LLMs" framing is wrong, since NCM is still a transformer language model, the 31× speed claim is against a diffusion model rather than GPT, and the released models are small, fixed-length and not yet deployable as chatbots. The practical point he draws is that if parallel generation spreads, the bottleneck may shift from memory bandwidth toward compute.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:50–01:38]** The hype: a Stanford team's October 14 post on NCM claimed text generation 31× faster and better on some tasks, and video titles declared the end of LLMs.
- **[01:38–03:32]** Standard chatbots write one token at a time, and each token needs a full read of the model's weights. The speaker's example: a 16 GB model writing 1,024 tokens moves about 16,384 GB of data, which on an RTX 5090 (1,792 GB/s) is about nine seconds of memory traffic before any compute.
- **[04:45–05:50]** The paper's Sudoku test used 25M-parameter solvers on boards with only 30 of 81 cells filled. The word-by-word model solved 1% of boards with 128 attempts each. NCM solved 86% with 12 attempts, and the best diffusion model solved 81%.
- **[05:50–08:25]** How NCM works: a multi-scale residual VQ-VAE compresses text into a pyramid of codes, from a few coarse codes at the top to one per token at the bottom, and a standard transformer predicts a whole level per pass. An eight-level model therefore takes eight passes regardless of output length. Its "concepts" are indices into a 4,096-entry code table, not the sentence embeddings used in Meta's Large Concept Models.
- **[08:25–13:27]** Compared with diffusion language models, which refine every position on every pass, NCM's early passes handle only a few top-level codes, so they are cheap. The headline 31× is one measurement: summarizing 48-token XSum news articles on one H100 at batch size 16, with 8 passes against 128 for the diffusion model Aurora LM, at similar quality. Total system size is about 149M parameters (88M generator plus 61M compression), and pass counts are fixed per model rather than per answer.
- **[13:49–15:09]** The paper's own scoreboard is mixed. On German-to-English translation, a plain word-by-word model with 99M parameters scores 25.2 BLEU against NCM's 22.6 (120M parameters). With minimum-Bayes-risk decoding over 12 candidates, NCM ties at 25.2, but needs 132 passes against about 64. On news summaries NCM wins, 28.0 to 24.4.
- **[16:30–18:41]** Hardware implication: NCM trades weight-read bandwidth for compute. A hypothetical 32-level version of the same 16 GB model would move about 512 GB (roughly 0.29 seconds on the 5090) instead of about 9 seconds, but it processes about four times as many positions as output tokens (196 codes for 48 tokens). If this approach spreads, the bottleneck shifts from bandwidth toward raw compute, which matters for Macs and other bandwidth-rich, compute-modest machines.
- **[18:41–20:39]** Data centers batch many users' requests, so one weight read serves many conversations and the bandwidth cost is shared. A method that trades bandwidth for more math may not save a provider money. The parallel-decoding models' own benchmarks are mostly at batch size one (LLaDA 2.1 mini, and Google's diffusion Gemma model card for low-batch settings), which the speaker says is the case where parallel writing helps most.
- **[20:39–23:14]** Limitations: each model writes a fixed-size block (48 positions for the summary model, 1,024 for the web-text model), the largest released model is 725M parameters, training code is not released, and the code requires CUDA. The web-text model's Hugging Face folder holds one 5-byte file named "todo". The speaker also notes compression errors cluster on names and numbers.
- **[23:14–24:48]** A runnable alternative is Google DeepMind's Diffusion Gemma (June 10; 25.2B total and 3.8B active parameters; Apache 2.0), which writes 15–20 tokens per forward pass. It scores 69.1 on AIME 2026 against 88.3 for the autoregressive Gemma model of similar size, and 69.1 against 77.1 on LiveCodeBench v6, a cost the speaker puts at 8–19 quality points. Its KV cache is large, so context is tight on 32 GB.

## Concepts

- Next concept modeling (NCM) and multi-scale residual VQ-VAE codes
- Autoregressive vs diffusion vs coarse-to-fine (level-by-level) decoding
- Memory-bandwidth-bound generation and weight-read cost per token
- Batch size: single-stream vs batched serving
- Minimum-Bayes-risk decoding
- Fixed-length outputs and benchmark baselines

## Relevance to the book

This source supports Chapter 02 (Models) on architectures and on checking benchmark baselines, batch sizes and training-data caveats before trusting a headline. It also informs Chapter 03 (Running a Model) on how bandwidth and compute budgets trade off, and Chapter 00 (Introduction) as a worked example of separating a paper's result from its coverage. The NCM models are research artifacts, so they should not be presented as usable tools.

## Transcript

The full transcript is
[`transcripts/transcript_vLqswKyHS64.md`](transcripts/transcript_vLqswKyHS64.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
