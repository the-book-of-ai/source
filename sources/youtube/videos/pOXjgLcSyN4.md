---
video_id: "pOXjgLcSyN4"
title: "I Tested Dory 2.0: The End of 35B Models? (LOOPED)"
channel: "Kai"
speaker: null
published: 2026-12-26
url: "https://www.youtube.com/watch?v=pOXjgLcSyN4"
duration: "PT27M40S"
topics:
  - local inference
  - benchmarks
  - quantization
  - vram

# I Tested Dory 2.0: The End of 35B Models? (LOOPED)

## One-sentence summary

Kai argues that NVIDIA's claim that the 4B Dory 2 matches or beats a 35B Qwen holds only at four loops with the full-size file and the memory saver off, and that Dory is still useful on 6–12 GB cards if loops, thinking limits and memory settings are chosen deliberately.

## Key claims

These are the creator's claims, summarized from the transcript; they have not been
independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript. Auto-captions garble several names ("Dori"/"Dory", "Quinn"/"Quen", "Superbo Labs"); the summary uses the names as they appear in
context.

- **[00:02–02:20]** NVIDIA released Dory 2 on December 22nd; it averages 58.6 across 13 benchmarks against 58.4 for a 35B Qwen, a 0.2-point lead. Kai credits NVIDIA with running every model through the same setup and notes Dory wins six of 13 tests at its top setting, including all three math tests, and that a 4-bit Dory is 2.7 GB against about 22 GB for the Qwen.
- **[02:20–05:22]** Dory 2 has 52 layers; the middle 24 can run one to four times, so a token passes through 52, 76 or 124 layers. Version 2.0 tells each pass which loop it is on; at four loops SWE-bench Verified rose from 61.8 to 65.5 and Terminal-Bench from 22 to 30. "Depth distillation" trains shallower loops from deeper ones and lifted the one-loop average from 38.5 to 43.3.
- **[05:22–07:08]** By loop count Dory averages 43.3, 55, 57.8 and 58.6, so three of four settings lose to the 35B; NVIDIA's model card recommends two loops. The `last loop` memory saver cost 1.4 points on average over 10 benchmarks, more than the 0.2 lead, and the scores come from the full 8.2 GB version with no published 4-bit benchmark.
- **[07:08–09:35]** The lead rests on IFBench (76 vs 57.4); without it the Qwen leads 58.4 to 57.1. Friday AI's 10 strict-instruction prompts gave Dory 3–4 passes and Qwen 9. Kai notes the comparison uses Qwen 3.6 35B, not Qwen 4, which NVIDIA's Nemotron Cascade 3 page puts at 85.7 on Terminal-Bench 2.1 versus Dory's best 30.8.
- **[09:35–11:18]** Dory reads about 3.7B weights per token at one loop and 8.3B at four, while the 35B MoE reads about 3B; four chips slowed 2.2–2.4× from one to four loops (RTX 3080 67 to 31 tok/s). Friday AI's R9700 ran Qwen 4 at about 250 tok/s and Dory at four loops at 24.
- **[11:18–17:43]** Dory can "think on the page" or "think in the loop". On one RTX 3080, one loop with thinking on scored 72.6 using 19,477 tokens in 378 s, while four loops with thinking off scored 74.7 using 1,641 tokens in 86 s. OpenModelGarage's five tickets: one loop solved one, four loops all five, while Qwen 4 solved four or five and was faster. Runaway thinking caused many failures; capping thinking at 512 tokens and forcing structured output took an 8-bit two-loop run from one to five of five.
- **[17:43–22:21]** Looping helps reasoning more than knowledge: a close relative went from 12 to 28 on Terminal-Bench but 8.1 to 9.3 on a knowledge test, so Kai advises pasting in the source document. Memory does not quadruple with loops; the 4-bit file takes 3.1 GB at two loops and 3.3 at four with 8,000 tokens. `last loop` cuts cache at 256,000 tokens from about 16 GB to 6.4 GB but drops long documents from 73 to 67.3. A December 26th 4-bit file roughly matched the original on short tests.
- **[22:21–27:30]** NVIDIA's self-speculation measured 1.73× at four loops, but a llama.cpp port was about a third faster on a DGX Spark and slower on an RTX 5090 (114 to 63 tok/s). As of December 26th llama.cpp support was an unmerged draft, with no Windows build steps. Kai recommends Qwen 4 35B for 24 GB cards, and for 6–12 GB cards the 4-bit Dory starting at two loops, four loops with thinking off for tool calls, and capped thinking for math.

## Concepts

- Looped (recurrent-depth) transformers
- Depth distillation
- Benchmark averages dominated by one test
- Active weights per token versus parameter count
- Latent looping versus written reasoning
- KV cache growth and memory-saving settings
- Self-speculative decoding

## Relevance to the book

This supports the model-selection discussion in Chapter 02 and runtime tuning in Chapter 03: headline benchmark leads can depend on one setting and one test, and for small looped models the loop count, thinking budget and cache settings decide both quality and speed.

## Transcript

The full transcript is
[`transcripts/transcript_pOXjgLcSyN4.md`](transcripts/transcript_pOXjgLcSyN4.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
