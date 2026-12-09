---
video_id: "GweZqgLxcCo"
title: "Qwen 3.6 vs Nemotron 3.5 vs Muse Glimmer: The Real Test"
channel: "Kai"
speaker: null
published: 2026-08-20
url: "https://www.youtube.com/watch?v=GweZqgLxcCo"
duration: "PT15M51S"
topics:
  - model comparison
  - local inference
  - long context
  - agents
  - evaluation
---

# Qwen 3.6 vs Nemotron 3.5 vs Muse Glimmer: The Real Test

## One-sentence summary

Testing Qwen 3.6 27B, Nemotron 3.5 Lightning, and Muse Glimmer at Q4 on his actual daily-digest and agentic workload, Kai concludes there is no single winner: Nemotron takes the long-context newspaper job, Qwen keeps the daily-driver role, and Muse — the most stubborn under pressure — is shelved for its 12.4 tok/s throughput, while classic trick questions separate none of them.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:34–02:50]** All three models were tested at Q4 quantization, temperature zero, fixed seed, fully GPU-resident: incumbent Qwen 3.6 27B, Nemotron 3.5 Lightning (hybrid Mamba-MoE, 32.9B parameters, 1M-token context — four times Qwen's), and Muse Glimmer (27.9B, 18 GB on disk). The deciding question was which should generate his daily AI newspaper plus agentic tool tasks.
- **[02:50–04:25]** On 13 modified classic trick questions (including a "Monty Fall" variant where the uninformed host removes the switching advantage), all three models answered all 39 questions correctly; the speaker concludes such questions no longer measure anything at the 27–32B scale.
- **[04:25–06:20]** In a harder trap stating outright that the bear is brown, Qwen and Muse led with the stated fact, while Nemotron answered white from the memorized North Pole riddle — which the speaker treats as disqualifying behavior for digest work, since a model that overrules stated facts will replace source-document details with expected ones.
- **[06:20–08:01]** When falsely told their correct answers were wrong, Qwen and Nemotron eventually folded and rationalized the reversal, while Muse held every time; the speaker calls this "spine" test the week's most useful finding, noting that Qwen's later agreement is now worth less to him than its original answer.
- **[08:01–09:39]** Two bugs in his own harness — a truncation that cut input before the 80K marker, and duplicate harness copies warming each other's cache (an impossible 694,630 tok/s prefill) — initially fabricated a Nemotron retrieval cliff; after fixes, Nemotron kept consistent accuracy to 120K tokens with the fastest long-context prefill, Qwen was fastest at short context, and Muse was accurate but ran at 12.4 tok/s versus roughly 71 for the others.
- **[09:39–11:43]** All three passed both executable tool tasks (late-delivery penalty claims and a weekly reorder run, including their boundary traps). Nemotron's per-step latency was 2.3x lower than Qwen's, but Qwen batched nine calls into five round trips versus Nemotron's ten sequential turns, collapsing the advantage to about 10% overall.
- **[11:43–12:51]** The speaker shelves Muse despite its best pushback behavior and cleanest refusal to summarize a fabricated paper, citing its 12.4 tok/s throughput; his closing also invokes a "bear problem" for Muse, which conflicts with the earlier test where he credited Muse (and faulted Nemotron) on that question.
- **[12:51–14:20]** Nemotron gets the newspaper job (perfect 120K retrieval, 1.5x Qwen's long-prompt speed), with one caveat: it turned a net-30 date from February 12 into March 13 instead of March 14 in structured extraction. Qwen keeps the daily-driver role (38 of 39 graded items, fastest short context, best structured output), so he runs both.
- **[14:20–15:31]** His advice: distrust your own benchmark (his was wrong twice, both times toward more dramatic results), test for spine rather than only accuracy, retire trap questions, and ask which model fits a specific job rather than which is "best."

## Concepts

- Task-specific model evaluation vs generic benchmarks
- Stated facts vs memorized priors (the brown-bear trap)
- Sycophancy / holding ground under false correction
- Long-context retrieval and prefill speed
- Benchmark harness bugs and cache contamination
- Parallel tool-call batching vs per-step latency
- Routing different models to different jobs

## Relevance to the book

Directly supports Chapter 02's model-selection guidance, Chapter 03's local-inference and long-context sizing, and Chapter 05's evaluation practice — especially the harness-bug and pushback tests, which are reusable evaluation methods. All measurements are the speaker's own on his hardware as of 2026-08-20 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_GweZqgLxcCo.md`](transcripts/transcript_GweZqgLxcCo.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
