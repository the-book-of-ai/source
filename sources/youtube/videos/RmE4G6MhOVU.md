---
video_id: "RmE4G6MhOVU"
title: "Is Flint the Killer of Qwen 3.8 27B? (First RSI Model)"
channel: "Kai"
speaker: null
published: 2026-10-25
url: "https://www.youtube.com/watch?v=RmE4G6MhOVU"
duration: "PT22M35S"
topics:
  - coding agents
  - local inference
  - benchmarks
  - mixture of experts
---

# Is Flint the Killer of Qwen 3.8 27B? (First RSI Model)

## One-sentence summary

Kai argues that Recursive's Flint, a 39.8B-total mixture-of-experts model with about 2.5B active parameters and an Apache 2.0 license, is much faster per token than Qwen 3.8 27B, especially on Macs running Recursive's own engine. But its always-on reasoning makes total time per task worse on many coding jobs, so he recommends testing it on short, scoped tasks and timing task completion rather than tokens per second.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:00–02:41]** The headline is 131 tok/s for Flint on a MacBook Pro, against about 13 tok/s for Qwen 3.8 27B on the same machine, roughly 10 times faster. Flint shipped October 21 from Recursive, a lab led by Richard Socher that the speaker says raised $650M at a $4.65B valuation. Recursive says an automated research system, the "Eureka machine", helped build most of Flint in under four months; no paper has been published on that system.
- **[02:41–05:47]** Architecture and speed math: 39.8B total parameters, 256 experts per layer with six routed plus one shared expert (about 2.5B active per token), 49 layers, a 262,144-token context, text only. On an M4 Pro with 273 GB/s of bandwidth, the speaker estimates a dense 27B at 4-bit tops out near 20 tok/s (13–17 observed) and Flint near 218 tok/s. Recursive's 131 tok/s is below that ceiling, so the speaker treats the speed as real.
- **[05:47–08:08]** On published benchmarks, Flint beats Qwen's 35B MoE model (Terminal Bench 2.1: 54.9 vs 44.9; SWE-Bench Pro v2: 89.7 vs 73.8). Against the dense 27B it loses four of six published benchmarks and averages 80.6 against 84.6. Reasoning is always on and cannot be disabled; Recursive recommends at least 32,768 output tokens for reasoning and 65,536 for coding agents. The speaker's point is that users feel how long a task takes, not how fast the model types.
- **[08:08–09:07]** A third-party test (a channel the speaker names Dol Mario Local AI) ran both models through 14 everyday tasks on an AMD Strix Halo machine with llama.cpp on Vulkan. Flint was faster per token (68 vs 61 tok/s) and more accurate (12 of 14 vs 10 of 14), but it used 45,082 tokens against Qwen's 2,732, about 16 times as many, and finished roughly eight times later overall.
- **[09:07–11:41]** On agentic coding tasks run in OpenCode, both models solved seven of ten, but Flint's median task took 3.9 minutes against 30 seconds for Qwen. Capping answers at 2,048 tokens dropped Flint from 12 correct to nine. One simple checking task used 16,384 reasoning tokens over almost five minutes without writing code. Qwen offers reasoning settings (its top setting scores 34 on the index at 200M tokens; medium scores 28 at 110M), while Flint has no dial and Recursive advises against setting a thinking budget.
- **[11:41–13:16]** Speed falls with context. Recursive's chart uses 1,000 input tokens; at 128K average speed drops to 68.89 tok/s, and on llama.cpp from 87.98 to 47.58. Coding agents start large (Pi about 17K tokens, OpenCode about 26K). On an M4 Max, the speaker reports 110 tok/s at short context, 52 at 8K and 32 at 32K, and about 9 tok/s in one 115K-token run. Prefill at about 300 tok/s means a 26K-token opening prompt takes about 90 seconds, and OpenCode's default five-minute silence timeout needs disabling.
- **[13:45–14:29]** The "twice as fast" claim depends on the engine. On the same engine (llama.cpp), Flint does 87.98 tok/s against Qwen's 65.55, about 1.34 times faster (1.33 on an Nvidia RTX Spark). The rest comes from Recursive's Mac-only engine, "Rec", which needs an M4 Pro, M5 Pro or M5 Max with at least 48 GB and refused to run on an M4 Max in one tester's setup. The speaker also notes that a 220 tok/s RTX Spark figure in press coverage differs from the 155.82 on Recursive's own chart.
- **[15:16–16:53]** Where Flint wins: in a six-task agent harness run three times each on an RTX 5090, Flint passed 12 of 18 runs in 375 seconds, while a comparable model passed 14 of 18 in 1,749 seconds. Where it struggles: a bug fix took 7.5 minutes (seven tests passed), a link-shortener API 9 minutes (14 tests), and a landing page about an hour and roughly 35,000 tokens. A top Reddit reply says it "falls over on agentic work", one commenter reports an 18-hour run that produced non-working code, and Recursive's troubleshooting page lists repeated and drifting actions with a fix of shorter tasks in fresh conversations.
- **[17:18–21:45]** Who it fits: owners of 48 GB M4 or M5 Pro Macs with Recursive's engine; people whose employers bar Chinese-origin models; anyone who wants to try it free on OpenRouter or in OpenCode's free tier. On 16 GB GPUs, experts spill into RAM: one RTX 3060 (12 GB) with 16 GB of RAM ran it at 46 tok/s at 256K context, and a 16 GB RX 7800 XT with 32 GB of RAM at 49 tok/s. On AMD, use the Vulkan build (ROCm fell back to CPU on Windows). The NVFP4 weights are reported within 0.7 points of full precision, and one independent 50-task SWE-bench Verified run scored 80. Flint is text only and cannot check screenshots. The speaker's advice: time task completion from prompt to passing tests on short, previously solved tasks, use a fresh conversation for each, consider a heavier model for planning, and expect version two to change the loop and context behaviour.

## Concepts

- Mixture of experts: total vs active parameters
- Memory-bandwidth ceiling on decode speed
- Reasoning tokens as the latency budget, and the lack of a thinking dial
- Prefill (time to first token) vs decode
- Context-length slowdown in agent sessions
- Task completion time vs tokens per second
- Quantization formats (NVFP4, GGUF)

## Relevance to the book

Chapter 03 (Running a Model) is the main fit: bandwidth arithmetic for local decoding, prefill and context slowdown, engine differences, and the Vulkan and ROCm pitfalls on AMD. Chapter 02 (Models) gets the reasoning-model trade-off, the lack of a thinking budget, text-only limits, and benchmark selection. Chapter 04 (Agents and Harnesses) gets the loop, repetition and drift failure modes. Chapter 05 (Building a Working Stack) gets the task-completion-time method. Figures come from Recursive's launch materials and third-party tests as the speaker reads them. The transcript garbles the names of the agent harness and of one comparison model, so this summary does not name them.

## Transcript

The full transcript is
[`transcripts/transcript_RmE4G6MhOVU.md`](transcripts/transcript_RmE4G6MhOVU.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
