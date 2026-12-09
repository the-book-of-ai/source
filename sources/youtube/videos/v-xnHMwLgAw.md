---
video_id: "v-xnHMwLgAw"
title: "I Tested Meta Muse Glimmer 30B For 48 Hours: Here’s What Happened"
channel: "Kai"
speaker: null
published: 2026-08-17
url: "https://www.youtube.com/watch?v=v-xnHMwLgAw"
duration: "PT12M22S"
topics:
  - model evaluation
  - local inference
  - agents
  - instruction following
  - quantization
---

# I Tested Meta Muse Glimmer 30B For 48 Hours: Here’s What Happened

## One-sentence summary

After 48 hours running Meta's Muse Glimmer 30B (Q8 GGUF) on dual RTX 3090s in his own agent framework, Kai finds it fast and smooth but unreliable at instruction following, context handling, and synthesis compared with Qwen 3.6 27B and DeepSeek V4 Flash — concluding benchmarks are advertisements and your own workload is the real test.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:14–03:02]** The test setup aimed for the best consumer experience: Unsloth Q8 GGUF weights, a BF16 vision projection file, a speculative-decoding draft model, and the latest llama.cpp built from source on dual 3090s (48GB VRAM), loading cleanly.
- **[03:02–03:50]** Speed was genuinely strong: 50–60 tok/s generation, about 1,500 tok/s cold prefill, and about 1,200 tok/s prefill even at 50,000 tokens of context, with minimal speculative-decoding overhead.
- **[03:50–05:10]** The test bed is a fully custom agent framework no model was trained on, where DeepSeek V4 Flash and Qwen already follow instructions reliably — so, the speaker argues, Glimmer's failures are the model's, not the harness's.
- **[05:10–07:00]** Three failures: it ignored an explicit tmux detached-session instruction and blocked the session; it interpreted "move a file" as copy and left the source, doing so only when told to delete explicitly; and its ComfyUI Python did not run at all, needing DeepSeek V4 Flash to fix it.
- **[07:00–08:15]** Its 131K context window (vs Qwen 3.6 27B's 262K and DeepSeek V4's 1M) triggers the framework's 50% auto-compaction at about 65K tokens, leaving too little runway for state-heavy research workflows.
- **[08:15–09:53]** It dropped all required source citations and produced accurate but shallow summaries with no synthesis — leading the speaker to rate it closer to the previous-generation Qwen 3.5 35B MoE than to the Qwen 3.6 27B Meta claimed to beat on agentic benchmarks.
- **[09:53–11:29]** His three-question evaluation framework: can it follow unusual but explicit system-prompt instructions, handle context-accumulating tasks, and actually synthesize rather than repeat? Glimmer, he says, passes only on speed.
- **[11:29–12:22]** Recommendation: run it for fast generation and light agentic tasks on a dual-3090 setup, but compare it against Qwen 3.6 27B or DeepSeek V4 Flash on your own tasks, not Meta's benchmark page.

## Concepts

- Q8 quantization and BF16 vision components in GGUF
- Speculative decoding with a draft model
- Prefill vs generation speed on consumer GPUs
- Instruction following as an agent reliability criterion
- Context window size and auto-compaction triggers
- Benchmarks vs own-workload evaluation

## Relevance to the book

Supports the model-selection and benchmark-skepticism discussion in Chapter 02, the llama.cpp/quantization and VRAM sizing material in Chapter 03, and the agent reliability criteria in Chapter 04. All measurements are the speaker's own on his hardware and framework and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_v-xnHMwLgAw.md`](transcripts/transcript_v-xnHMwLgAw.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
