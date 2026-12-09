---
video_id: "LqAxNIalgOw"
title: "How AI Got Smaller And Still Became Smarter"
channel: "Kai"
speaker: null
published: 2026-09-15
url: "https://www.youtube.com/watch?v=LqAxNIalgOw"
duration: "PT13M12S"
topics:
  - active parameters
  - mixture of experts
  - kv cache
  - local inference
  - reasoning tokens
---

# How AI Got Smaller And Still Became Smarter

## One-sentence summary

Kai argues that models became much cheaper per token of compute without becoming smaller to store: active parameter counts fell, while total weights, KV cache for long context, and default reasoning-token budgets — the costs users actually pay — grew.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:39–02:27]** Six years ago the frontier model was GPT-3 at 175B parameters in a data center; DeepMind's Chinchilla (70B, versus its own previous 280B) was fed four times more data and won soundly, showing the industry had built models too big and fed them too little.
- **[02:27–03:08]** Mixture-of-experts routing activates only a few specialized modules per token, taking work per token from 175B parameters to maybe 5–6B — roughly a 30x reduction in computation per word in about five years; the active count is a compute number, not a memory number.
- **[03:42–06:02]** All experts must still sit in memory for the router to choose from. For the 27B Alibaba model (17 GB weights, 262,000-token context), the speaker calculates about 64 KB of KV cache per token across its 16 traditional-attention layers, or 16 GB for a full context — a second copy of the model; without the other 48 layers using fixed-size memory it would have been 64 GB.
- **[06:02–07:11]** The headline 61.7 on SWE-Bench Pro beating Claude Opus comes with a model-card footnote: Qwen rendered its model using Anthropic's own coding harness at settings it chose, while Opus was scored from a publicly reported number from a different setup. Opus leads on Terminal-Bench 2.1 (78.2 to 73.0) and GPQA Diamond (91.3 to 89.2).
- **[07:11–08:35]** Flash Next headlines six billion active parameters, but totals about 180B (125B main model, 51B embedding system, 4B prediction module); its quantized file is 111 GB across four shards, and a reported run on a 24 GB card leaned on 110 GB of system RAM. DeepSeek's budget model likewise went from 284B total to a 552B backbone plus nearly 200B more while its active count fell.
- **[08:35–09:22]** A mixture-of-experts model is not a small model but a large model that is cheap to run; that suits data centers, where compute is scarce and memory is already bought, while a desktop's bottleneck moves from math to shelf space.
- **[09:22–10:59]** Reasoning-effort defaults are usually cranked to maximum. Community analysis of about 2,000 posts found low and medium presets score within a couple of points of the headline on most benchmarks while cutting thinking tokens and wall-clock time several-fold; a cited GPT-5.5 Codex run over 26 Go tasks passed 21 of 26 at low, 25 at high, and 24 at extra high, and a Microsoft paper is cited for reasoning mode burning three to six times the output tokens.
- **[10:59–11:48]** Within about 8,000 tokens of context the 17 GB file is as good as it sounds — fast and free per token — and at serving scale the KV cache is per session while weights are shared, so a small-cache design fits more conversations per card and lowers serving costs.
- **[11:48–12:59]** The hard case is the middle: one user, long context, chasing the benchmark number. The speaker's replacement questions are how many bytes must be stored before the first word, how many bytes each context token adds, and how many tokens the model burns before it is done.

## Concepts

- Active vs total parameters in mixture-of-experts models
- KV cache growth with context length
- Hybrid attention: growing-cache vs fixed-size layers
- Benchmark comparability across harnesses and settings
- Reasoning effort and thinking-token cost
- Compute cost vs memory (shelf-space) cost

## Relevance to the book

Supports Chapter 02's treatment of model families, mixture of experts, and benchmark caveats, and Chapter 03's hardware sizing for local inference, where total weights plus KV cache — not active parameters — determine whether a model fits. The reasoning-preset discussion also feeds the cost controls in Chapter 05.

## Transcript

The full transcript is
[`transcripts/transcript_LqAxNIalgOw.md`](transcripts/transcript_LqAxNIalgOw.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
