---
video_id: "3J3ExNrq1cg"
title: "How to Get the Most Tokens Per Second on Qwen 4-35B!"
channel: "Kai"
speaker: null
published: 2026-12-20
url: "https://www.youtube.com/watch?v=3J3ExNrq1cg"
duration: "PT29M16S"
topics:
  - local-inference
  - quantization
  - hardware
  - inference-engines
---

# How to Get the Most Tokens Per Second on Qwen 4-35B!

## One-sentence summary

Kai argues that a tokens-per-second figure bundles output type, speculative-decoder acceptance and memory conditions, then ranks the levers that move an honest average—RAM/VRAM fit, MoE expert caching, engine choice, drafter settings and reasoning effort—before closing that the real metric is seconds per answer, not tokens per second.

## Key claims

These are the creator's claims, summarized from the transcript; they have not been
independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript. Auto-captions garble several names ("Quinn 4"/"Quen 4", "Basalt",
"Strata", "Flash 2", "llama.cpp"); the summary uses the names as they appear in
context.

- **[00:02–03:14]** Two people running the same file on similar cards can report 123 tok/s and 22–24 tok/s and both be telling the truth, because a tok/s number combines at least three measurements. Kai cites a Basalt test on one RTX 5090 where ordinary prose ran at 369 tok/s but structured JSON at 1,080 tok/s with the same card, file and settings—roughly 3× from output type alone—plus community reports of large gains from changing llama.cpp flags.
- **[03:14–05:49]** He explains speculative decoding as a small guesser (a roughly 2B-parameter MTP module, or a separate ~400M Flash-2 drafter guessing up to seven tokens ahead) whose guesses are verified in one big-model pass; if seven guesses land, eight tokens cost one read. He quotes Flash-2's model card as measuring 5.8 tokens accepted per check on grade-school math versus 3.0 on ordinary chat, so conversational text gets roughly half the payoff.
- **[05:49–07:36]** He cites a Sloth test on an RTX 5090 with an UQ4 file and mainline llama.cpp: with no drafter, code ran 174.9 tok/s and prose 168.6; with 3-ahead MTP, code rose to 221.2 (+27%) while prose reached 174.9 (+4%). He reports acceptance rates of about 89% at 1-ahead, 68% at 2-ahead and roughly a coin flip at 3-ahead, recommends draft depth 2 generally and 1 for prose, and warns of an open llama.cpp bug (issue 33673) where draft depth 2+ with two parallel slots crashes.
- **[08:03–10:07]** He describes llama.cpp PR 33682 (merged 7 December) as fixing a long-context slowdown: with an 8-bit cache on an RTX 5090 laptop at an IQ4 file, 124.8 tok/s at 16k history fell to 67.9 at 128k (−46%), and after the fix the same test ran 142.4 and 121.9. He attributes the design to sparse attention with a fixed 2,048-token budget, says the fix is Nvidia-only and only for 16/8-bit caches, and notes Q4 (Q40) caches still read every cell (130.1 → 67.7).
- **[10:41–12:40]** He disputes a guide's headline of 195 tok/s on a single RTX 3060: the post's own table shows ordinary decoding at 69 and the adaptive guesser at 149, with 195 a coding-benchmark peak and the author's agentic average around 75. His arithmetic: a 2,000-token answer takes 10 seconds at 195 tok/s but 27 seconds at 75. He says comparisons should record quant, actual context fullness, text type, and peak versus honest average.
- **[12:40–16:28]** Memory is his first lever: Unsloth's IQ4 build is 20.52 GB of weights plus an 11.52 GB n-gram table, so an 8–12 GB card holds only part and the rest sits in RAM or on SSD. He cites an RTX 5060 Ti owner (16 GB VRAM) who went from 32 to 64 GB DDR4 and from 18 to 94 tok/s with nothing else changed, and reports that expert caching gains in Unsloth's tests were about 1.8× across 8/16/24 GB cards—though those runs used a machine with 128 GB of system RAM.
- **[16:57–21:16]** Engine choice is the biggest single jump but depends on card generation: in a cited RTX 5070 Ti comparison, llama.cpp ran 80 tok/s at 100k context, Strata 150 at 262k and Basalt 240 at 262k. He reports Basalt is Blackwell-only, Strata's support splits at the RTX 20 series, and an M5 Max measurement put Splash at 318 tok/s versus 153 for llama.cpp with MTP on. He warns that Strata 0.2.3.1 fresh installs shipped without the 0.38 GB draft layer, so speculative decoding was silently off until 0.2.3.2.
- **[21:16–29:10]** He argues writing fewer tokens beats writing them faster: a cited 130-problem run on a Radeon AI Pro R9700 took 951.9 s stock versus 362.8 s with a retrained "Loose Qwen 4 fast" model (2.62×) while scoring 116 versus 117, and decode only moved 22.5 → 26.6 tok/s because the tuned model wrote 50.6% fewer tokens. He also cites low reasoning effort scoring 113/130 in 59.4 s versus high effort at 107/130 in 82.7 s, and gives a checklist: measure your own honest average at your real context length, fit the model in RAM/VRAM, pick an engine for your card generation, use an 8-bit cache at long context, match and update the drafter to your text, lower reasoning effort and check accuracy.

## Concepts

- Tokens per second as a composite metric (output type, drafter acceptance, context/memory conditions)
- Speculative decoding, multi-token prediction (MTP) and a separate fast drafter
- Draft depth and the llama.cpp parallel-slot crash
- Sparse attention with a fixed token budget
- Key/value cache quantization (Q8/Q4) and long-context slowdown
- Quantized model size versus VRAM/RAM/SSD paging
- Mixture-of-experts expert caching and n-gram lookup tables
- Inference engines (llama.cpp, Strata, Basalt, Splash) by GPU generation
- Reasoning effort and output length as accuracy/time tradeoffs

## Relevance to the book

This is a practical local-inference chapter companion: GPU/VRAM capacity alone predicts little about generation speed, because quantization changes both the weights resident on card and the cache format used at long context, while MoE expert caching, host RAM and SSD paging can move results more than a GPU upgrade. It also gives a concrete framework for comparing inference engines by GPU generation and for reading vendor benchmark tables by quant, context length, drafter settings and peak versus task average. The speculation/acceptance discussion connects to how draft-and-verify decoding is implemented, and the "fewer tokens beats faster tokens" argument supports framing throughput as a function of output length and reasoning settings rather than a fixed hardware ceiling.

## Transcript

The full transcript is
[`transcripts/transcript_3J3ExNrq1cg.md`](transcripts/transcript_3J3ExNrq1cg.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
