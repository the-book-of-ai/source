---
video_id: "JLs10oOX6NY"
title: "I Tested Local AI on My Mac Studio So You Don't Have To"
channel: "Kai"
speaker: null
published: 2026-11-08
url: "https://www.youtube.com/watch?v=JLs10oOX6NY"
duration: "PT27M55S"
topics:
  - local inference
  - batching
  - apple silicon
  - ollama
  - lm studio
---

# I Tested Local AI on My Mac Studio So You Don't Have To

## One-sentence summary

Kai argues that the usual Ollama-versus-LM Studio comparisons measure single-request speed, which misses what happens when an agent such as Claude Code fans out several parallel requests to one local model. On Apple Silicon he reports that Ollama's MLX path has been serving those requests one at a time, while LM Studio's continuous batching serves them together, so he recommends Ollama for one-person chat and LM Studio for agent work on larger Macs. He closes with setup checks (context length, parallelism, which engine loaded), because the defaults in both apps can quietly undercut either choice.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–00:46]** Four sub-agents from Claude Code hit a local model at once and the session stalled; the model was on Ollama, which answered the requests in a queue.
- **[01:57–03:19]** A widely cited Ollama-versus-LM Studio race (Dark Factory: four apps, three runs each, middle run reported) found Ollama reading a 16,000-token document at 1,442 tok/s against 1,372 for LM Studio's MLX build, and writing at about 90 tok/s against 42–48 for the others. Kai argues these tests measure one person and one prompt at a time.
- **[04:16–06:03]** Each generated token re-reads the whole model from memory: about 18 GB for a 4-bit Qwen 3.8 27B. Queuing repeats that trip per request; batching shares one trip across requests. Kai's example: four 30-second requests take 120 s queued and about 45 s batched (the speaker cites roughly 2.7x combined output).
- **[06:03–08:29]** Ollama 0.4.0 (September 25) sends any MLX-supported architecture to MLX automatically. Kai cites GitHub issue 17280 (July), where MLX-served models ran requests strictly one at a time regardless of the parallel setting. The common "set num parallel to 4" tip does nothing on that path; the GGUF workaround gives up MLX's single-stream speed.
- **[09:18–10:06]** LM Studio added continuous batching for MLX in February, with four concurrent predictions by default, and extended it to vision-language models in June.
- **[10:06–11:18]** Vendor and competitor numbers: LM Studio's own before-and-after on an M3 Max with 36 GB (four short chats 37.6 s → 16.18 s); a competitor's table on an M5 Max with 36 GB (Qwen 3.8 27B, one stream 26.0 tok/s, four streams 69.7 tok/s combined). Kai treats both as vendor data.
- **[11:18–12:56]** One user's real translation job (16 concurrent requests): on a 96 GB M5 Ultra, LM Studio produced 557.5 tok/s against Ollama's 103.8 at default settings (5.4x). On 256 GB, Ollama at parallel 2 reached 170.3 tok/s against LM Studio's 519.9; plain llama.cpp reached 680.4. Kai notes this is a single post with under 100 views at first.
- **[13:26–16:23]** Ollama's strongest case: speculative decoding with DFlash 2 draft models on MLX (Ollama 0.40, late October) roughly doubles single-stream writing speed by default. LM Studio 0.4 added an experimental Splash backend (Inco AI) combining a draft model with batching; Inco's own numbers on a 48 GB M5 Pro are 74 tok/s single and 170 tok/s across four streams. Splash needs an M3 or newer, macOS 26.4+, and 36 GB or more; the Ollama figure Inco compared against predates Ollama 0.40.
- **[17:04–19:16]** Context length is a hidden failure point. Claude Code's first request alone can reach about 33,000 tokens; Ollama's automatic defaults are 4,000 under 24 GB and 32,000 for 24–48 GB, and its own docs say coding tools want at least 64,000. An August LM Studio report says auto-fit silently cut a user-set 24,576 to 4,096. Kai's check: `ollama ps` and `lms ps` after loading.
- **[20:00–21:58]** Kai's tiers: 16–24 GB, use Ollama; 32 GB, test both; 48–64 GB and up, LM Studio (with Splash if eligible); 96 GB and up, LM Studio, where the queue wastes the most memory.
- **[24:50–26:19]** Verdict: Ollama for one chat window; LM Studio when four or more requests come from agents. Kai flags that Ollama issue 17280 is still open and that release notes may change the picture.

## Concepts

- Memory-bandwidth-bound decoding: the weights are read once per generated token
- Request queuing versus continuous batching
- Speculative decoding with draft models
- MLX versus GGUF/llama.cpp backends on Apple Silicon
- Context length defaults and KV cache memory
- Parallel-request settings (Ollama num parallel, LM Studio max concurrent predictions)

## Relevance to the book

This source sits mainly in Chapter 03 (Running a Model): it covers runtime choice, unified-memory tiers, and context and parallelism settings that change behavior silently. It also supports Chapter 04's point that sub-agent fan-out changes the serving problem. Chapter 05 can reuse its checks (`ollama ps`, `lms ps`, prompt-eval counts) as a setup routine. Most throughput figures are single-author or vendor-published and should be cited as such.

## Transcript

The full transcript is
[`transcripts/transcript_JLs10oOX6NY.md`](transcripts/transcript_JLs10oOX6NY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
