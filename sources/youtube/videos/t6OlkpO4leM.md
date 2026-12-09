---
video_id: "t6OlkpO4leM"
title: "Inkling 2 Mini! Finally a Real Qwen 3.8 27B Killer?"
channel: "Kai"
speaker: null
published: 2026-11-24
url: "https://www.youtube.com/watch?v=t6OlkpO4leM"
duration: "PT29M6S"
topics:
  - open-weight models
  - inference speed
  - looped transformers
  - local hardware
---

# Inkling 2 Mini! Finally a Real Qwen 3.8 27B Killer?

## One-sentence summary

Kai argues that Thinking Machines' Inkling 2 Mini is not a clear Qwen 3.8 27B killer, and that its "five times faster" launch chart describes a theoretical ceiling that its looped architecture does not reach in practice. Across the benchmarks and user reports he reviews, Inkling is faster and cheaper on long reasoning jobs but loses on short, low-thinking tasks, so the right choice depends on the job and should be measured as tokens per reply divided by tokens per second.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:29–03:51]** The hype rested on the lab (Thinking Machines, founded by Mira Murati), specs (26.4B total parameters, 3.4B active, Apache 2.0, image input, a claimed million-token context, about a 20 GB download), and the lab's own benchmark table, e.g. 48.2% vs 42.2% on a real-bug test. The independent Artificial Analysis index put it at 20.13 vs 20.11 for Qwen 3.8 27B.
- **[03:51–05:52]** Inkling has 24 layers, but the middle 12 run three times per token, so each token makes 48 layer visits. Citing Thinking Machines, the speaker says a loopless version trained 7.5% cheaper but needed 140% more compute for the same quality. Counting loop passes, about 5.4B parameters are active per token, with 8 of 128 experts selected.
- **[05:52–09:17]** The "five times faster" chart is arithmetic: a 614 GB/s bandwidth ceiling on 16-bit weights gives about 57 tokens/s for Inkling vs about 11 for dense Qwen. Launch-night owner reports were far lower (an RTX 3090 at 61 tok/s vs 150–200 expected; an Arc Pro B70 at 8 tok/s vs 25–30 for Qwen), which the speaker blames mainly on immature llama.cpp support.
- **[09:55–13:36]** On an RTX 5090 using Basalt (a Blackwell-only engine), Inkling writes 347 tok/s vs 261 for Qwen in conversation, and Qwen wins JSON (768 vs 628). llama.cpp gives Inkling only 94.5 tok/s on the same card, so engine choice matters more than the model gap (1.3–1.5x, not 5x). Artificial Analysis also logged 151,824 tokens per task for Inkling vs 109,802 for Qwen, so per-task time came out about even.
- **[14:00–16:16]** Inkling cannot fully disable reasoning; its default effort is 0.9 ("high"). A reviewer reported 26,000 thinking tokens before a single directory listing at medium effort. The reported fix is effort 0.1–0.2 with larger output limits.
- **[16:16–18:16]** In a business test of 2,031 one-word classification jobs on four R9700 cards, Qwen with thinking off ran about 1,855 jobs/hour vs about 585 for Inkling, which was more accurate (82.2% vs 77.4%). With thinking enabled on both, Inkling ran 479 jobs/hour vs 359 for Qwen, though Qwen was more accurate (86.6% vs 83%).
- **[18:49–19:38]** On Artificial Analysis long agent tasks, Inkling finished in 13 minutes vs 27.4 for Qwen. At API prices of $0.50 vs $3 per million output tokens, the speaker estimates about $0.59 vs $3.53 per task.
- **[19:38–21:45]** Weak spots: a 36.6% hallucination rate on answerable questions vs 28.6% for Qwen; a tester saw it describe fixes instead of editing files; weak non-English output. The model card warns it may delete or overwrite files without asking. Thinking Machines reports destructive tool actions in 10.2% of calls vs 35.2% for Qwen.
- **[21:45–24:11]** Sizing: 4-bit Inkling is 16.61 GB vs 16.56 GB for 4-bit Qwen, because all experts must be stored. In one llama.cpp build an 8-bit KV cache used more VRAM than 16-bit (12.3 vs 8.8 GB). Suggested settings: effort 0.1–0.2, temperature and top-p at 1, speculative decoding if the engine supports it, and capped output length.
- **[24:11–26:35]** With 64 GB of system RAM, the relevant Qwen is Qwen 3.8 Flash Next (a 125B MoE run via Strata), which the speaker says beats both. Stanford measured Inkling at 0.703 intelligence per joule vs 0.2430 for a Qwen model on the hardware Inkling targets. Verdict: Inkling wins long reasoning and agent work; Qwen with thinking off wins short classification. Route by job type.

## Concepts

- Looped transformer: layers reused within one token's forward pass
- Mixture of experts: total vs active parameters
- Prefill (compute-bound) vs decode (memory-bound)
- Reasoning-effort floor: thinking that cannot be fully disabled
- Tokens per job vs tokens per second
- KV cache and VRAM budget
- Speculative decoding

## Relevance to the book

Helps Chapter 02 (Models) on architecture, active vs stored parameters, benchmark caveats, and the hallucination and destructive-action figures. It supports Chapter 03 (Running a Model) on why engine choice changes speed, VRAM sizing, and the KV-cache trap. It also informs Chapter 04 (Agents and Harnesses) on per-task token cost, the thinking floor, and sandboxing agents that can overwrite files, and Chapter 05 (Building a Working Stack) on measuring tokens per job. All figures are the speaker's, on launch-week software, and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_t6OlkpO4leM.md`](transcripts/transcript_t6OlkpO4leM.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
