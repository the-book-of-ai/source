---
video_id: "EAUsj_9fHiw"
title: "Your Local AI Is Only a Year Behind ChatGPT and Claude"
channel: "Kai"
speaker: null
published: 2026-12-12
url: "https://www.youtube.com/watch?v=EAUsj_9fHiw"
duration: "PT27M59S"
topics:
  - local-inference
  - benchmarks
  - model-capability
  - cost
  - agents
  - context-window
---

# Your Local AI Is Only a Year Behind ChatGPT and Claude

## One-sentence summary

Kai argues that the "local AI is a year behind" headline measures a free download against the most expensive effort setting on a $100/month plan, and that once you compare against the tiers and effort defaults people actually use, the gap is a priced menu rather than a cliff—except on long agentic work, where it is real.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:29–02:16]** On Epoch AI's capabilities index, the 16 GB Qwen 3.8 27B scores 152.6 against Claude Opus 4.5's 151.7—inside the error bars. But Opus 4.5 shipped November 24 of the previous year and is 381 days old at recording, so the comparison shows a local model matching last year's frontier, which is where the "one year" figure comes from.
- **[02:16–03:46]** The gap is not one chart's artifact. Artificial Analysis rebuilt its index on October 27 so that 60% runs on private tests, and the closed–open gap widened from 3 to 12 points overnight with unchanged weights (Qwen 3.8 27B fell 34→20, DeepSeek V4.1 Flash 45→32). Epoch puts the open-weight frontier six to seven months behind closed, and Theo's T3 Code usage data shows open models at about 0.5% of turns, with installs that ever tried an open model falling from 16% to 6%.
- **[04:18–05:26]** A second, independent ruler agrees, and harder-to-game tests widen rather than close the gap. Epoch's own limitation section notes open models score worse on private benchmarks; on MaxBench (89 public DeepSWE tasks with slightly altered requirements), Opus 5.5 did not drop, GLM 5.3 fell about 12 points, and DeepSeek V4.1 Flash almost 30.
- **[06:16–07:28]** The comparison target is popular, not niche: Unsloth's 4-bit Qwen 3.8 27B is a 16.56 GB file with 9.1 million downloads in a month. The current Epoch leader, Claude Fable 5.2 at 172.9, sits 20.3 points above it—the number quoted in thumbnails—but only at maximum effort.
- **[07:28–08:58]** Free ChatGPT means GPT-6 Luna (the other GPT-6 variants are paid tiers). Luna scores 156.4, so the local 27B trails by 3.8 points rather than 20.3, which Kai converts to roughly three months of frontier progress (November 2025 versus February 2026) instead of a year.
- **[08:58–10:14]** Reasoning effort is a larger variable than model choice within one product. Luna scores 28 at max, 21 at high, 10 at low, and 9 with reasoning off, and OpenAI's pricing page does not say which setting free chat uses. Qwen 4 35B A3B (Apache 2.0, December 4) scores 25 at extra-high: above Luna at every setting except max, and equal to Claude Haiku 5.5 at its default medium setting.
- **[10:40–12:10]** Claude's plans and defaults hide capability the same way: free has no Opus, Pro is $20/month, Fable sits behind separate credits, Max is $100 and Ultra $200. Opus 5.5 scores 59 at max but 48 at its default medium; Sonnet 5.5 scores 41 at its default high and 55 at max. Against Qwen 4's 25, the gaps are +3 (free ChatGPT at max), +16 (Claude free at default), +23 (Claude Pro at default), and +40 (Fable at max).
- **[12:47–15:20]** Kai prices the top step at roughly $960/year more than Pro, and explains why no plan defaults to max: Fable 5.2 at max costs $26.54 and about 41 minutes per benchmark task, Opus 5.5 at max $10.04 and 24 minutes with a 312-second time to first token, versus about $0.55 for Qwen 4 and $0.15 for Luna. A local model always runs at its best setting because only the electricity meter is running.
- **[15:20–16:53]** A week of community use matches the numbers: the top Reddit response calls Qwen 4 the first model at its scale that feels frontier, the top reply from a full-time frontier user calls it incremental, and a third test put Haiku 5.5 ahead of Qwen 4 even at 8-bit with thinking on—roughly "as good as free ChatGPT."
- **[16:53–18:40]** Long agentic work is where the gap is real. On Terminal Bench 4.1 (198 tasks in a real terminal), Qwen 4 finishes 42, Opus 5.5 finishes 117 (2.8×), and Luna at max 25. A reported Flutter bug—one extra closing bracket—looped Qwen 4 for nearly an hour while Opus fixed it in ten seconds; Theo's read is that this year's frontier gain is coherence across long, multi-step, sub-agent work rather than raw IQ.
- **[18:40–21:09]** The constraint is memory, not intelligence. Kimi K3.1 Pro beats Opus 5.5 on that terminal bench (68.2% versus 59.1%) with public weights, but at 2.78 trillion parameters and a 1,561 GB download; DeepSeek V4.1 Flash ties Luna on Epoch yet needs 334.79 GB at 2-bit or 500.71 GB at 4-bit. His reframe: the open models that fit on a normal desk are a year behind. Rising memory prices (a cited RTX 5090 going €3,283→€7,500 in a year) tighten that wall; Unsloth's guidance is the 4-bit IQ4 build on 24 GB, with part of the lookup table offloadable to SSD.
- **[21:09–22:50]** Local wins outright on context: Qwen 4 lists a 1,048,576-token native window (Artificial Analysis lists 984K) against free ChatGPT's 27K. He does not treat the position as safe—Qwen 4 Max went API-only, the Qwen 4 27B is not on Hugging Face, DeepSeek's December 3 risk policy allows withholding future weights, and losing distillation access is estimated to stretch a six-month lag to nine—though Raschka counted only 93 days between Fable 5.1 and an open model matching it.
- **[23:28–27:47]** His practical split: a downloaded file never gets worse, while subscriptions change defaults, credits, and context limits. Pay for the frontier on long multi-step agent jobs and hard science or deep research; for chat, summaries, private documents, and pattern-following scripts the year barely matters. If you already subscribe, the cheapest upgrade is the effort dial (Opus 5.5's 48 at medium versus 59 at max on the same bill), and one reported setup delegates easy steps to a local model under Codex/Claude, saving about a quarter of the weekly quota.

## Concepts

- Benchmark validity: private test sets and requirement perturbation
- Reasoning-effort settings as a hidden capability and cost variable
- Subscription tiers, defaults, and usage credits versus uncapped API pricing
- Cost and latency per completed agent task
- Long-horizon agent coherence versus short-task benchmark averages
- Memory capacity as the binding constraint on local model quality
- Context-window size as a local advantage
- Model permanence and delegation of easy steps to a local model

## Relevance to the book

Chapter 03 (Running a Model) is the primary fit: the memory-wall analysis, quantization sizes, and context-window comparison give concrete numbers for what actually fits on a desk and why. Chapter 04 (Agents and Harnesses) can use the Terminal Bench results and the delegation pattern to show why long-horizon coherence—not chat quality—should drive the local-versus-hosted routing decision, and why per-task cost and time to first token belong in that calculation.

## Transcript

The full transcript is
[`transcripts/transcript_EAUsj_9fHiw.md`](transcripts/transcript_EAUsj_9fHiw.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
