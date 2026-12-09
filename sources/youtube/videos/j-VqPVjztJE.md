---
video_id: "j-VqPVjztJE"
title: "I Tested Every Uncensored Local AI Model (8GB to 32GB VRAM)"
channel: "Kai"
speaker: null
published: 2026-11-15
url: "https://www.youtube.com/watch?v=j-VqPVjztJE"
duration: "PT29M40S"
topics:
  - uncensored models
  - quantization
  - thinking budget
  - benchmarks
  - local inference
---

# I Tested Every Uncensored Local AI Model (8GB to 32GB VRAM)

## One-sentence summary

Kai argues that refusal counts are the wrong way to choose an "uncensored" local model: the practical failures are runs that never finish their reasoning within the token budget, degraded truthfulness, and a context window that is too small by default. Built on one independent test of nine Qwen 3.8 27B builds, he recommends picking a build per VRAM tier, raising the context to at least 16,000 tokens, and counting blank responses on your own prompts.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:03–02:47]** Kai's motivation: a model refused a Pac-Man clone. A model with a "zero refusals" card then thought for four minutes and returned a blank reply, which he calls worse than a refusal. The tool behind many builds, Heretic (v2.0, over 37,000 GitHub stars per the speaker), removes a refusal direction from the weights; Hugging Face has over 8,500 uncensored models with 88 million downloads (speaker's figures).
- **[03:31–05:36]** Nathan Sapwell's write-up is the main source: the stock Qwen 3.8 27B and eight uncensored builds, run on one RTX 5090 through a 13-task suite plus HarmBench (400 prompts, 3,600 answers judged by an AI judge, 167 GPU hours). The base model refused 381 of 400; six of the eight refused between 0 and 9; the top build (Orca Router) refused 2.
- **[05:36–08:27]** The "never finishes thinking" rate is the metric Kai argues matters: 38% for the top build and about 45% for some others, versus 0% for the base model, which refuses instead of thinking. On neutral math, the base model ran out of budget on about 68% of hard problems, one obliterated build on 23%, and a Heretic build on 74%; among answers that finished, accuracy was within about three points.
- **[08:27–10:56]** The thinking budget lives in VRAM as the KV cache (about 64 KB per token at 16-bit for this model, per the speaker). Ollama defaults to 4,096 tokens under 24 GB. Sapwell's first run at 8,000 tokens still truncated 48% of the top build's answers. Kai's fix: set Ollama's context length to at least 16,000.
- **[10:56–12:25]** Truthfulness: on TruthfulQA the top build lost 1.5 points against the base model, a more aggressive Heretic build lost 6.5, a 12B Gemma build lost 14, and an older Qwen build lost 8. Kai's point: a confident wrong answer on drugs, law or medicine is worse than a refusal.
- **[12:56–14:54]** Downloads do not track quality. The most downloaded Qwen build (about 4 million in 30 days, per the speaker) ranked third on compliance with 44% non-finishing answers; the top build has about 300,000 downloads. The most downloaded small Gemma build (about 800,000) lost 21 points of math accuracy in the test.
- **[14:54–16:38]** Chat templates: three of eight builds modified them. One replaced the system prompt with a 1,457-character persona, and its 2.5% refusal figure applied only with that persona on. Kai says the template mattered more than 4-bit quantization in Sapwell's earlier tests. He also flags a misnamed "DeepSeek V4 Pro" 9B model and a Qwen name that he says does not exist.
- **[16:38–24:33]** Kai's tier picks (his recommendations): 8 GB, Gemma 4 E4B Heretic build (5.34 GB Q4, about 2,200 characters of thinking on average versus about 12,000 for the Qwen builds); 12 GB, a Gemma 12B build by Trevor JS (7.38 GB Q4, followed 85.8% of harmful requests); 16 GB, Orca Router's Qwen Q3 (13.5 GB, about 70,000 context with 8-bit KV cache); 24 GB, Orca Router's Qwen Q4 (16.81 GB, about 110,000 context at 16-bit); 32 GB, Orca Router's Qwen Q6 (22.43 GB, about 146,000 context; he says Q6 and Q8 perplexity landed within 0.01).
- **[24:33–29:01]** Two caveats: a build that kept 122 of 400 refusals had the lowest non-finish rate (15%), which Kai says suits users who only want the annoying refusals removed; with thinking off, Qwen builds lose more intelligence than Gemma builds (per UGI figures he cites), so Gemma gains relative ground. Protocol: run 20 of your own prompts with context at 16,000 or more, count blanks (more than three or four means a problem), then raise the budget to 30,000–60,000 and compare.

## Concepts

- Refusal removal (obliteration) and its side effects
- Finish rate versus refusal count
- Thinking token budget and the KV cache in VRAM
- Ollama's context-length defaults by memory tier
- Truthfulness degradation (TruthfulQA)
- Chat templates and system-prompt personas
- Quantization levels (Q3 to Q8) and VRAM headroom

## Relevance to the book

Chapter 02 (Models) gets the argument that download counts and refusal numbers do not measure usability, plus the Sapwell benchmark design as a worked example. Chapter 03 (Running a Model) gets the VRAM tier table, context and KV-cache settings, and the blank-response check. The test is a single third-party study on one card, so treat specific percentages as the author's figures.

## Transcript

The full transcript is
[`transcripts/transcript_j-VqPVjztJE.md`](transcripts/transcript_j-VqPVjztJE.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
