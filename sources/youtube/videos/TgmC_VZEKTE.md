---
video_id: "TgmC_VZEKTE"
title: "Your PS5 Can Now Run Open Models (And It's Surprisingly Fast)"
channel: "Kai"
speaker: null
published: 2026-10-26
url: "https://www.youtube.com/watch?v=TgmC_VZEKTE"
duration: "PT23M59S"
topics:
  - local inference
  - memory bandwidth
  - prefill vs decode
  - coding agents
  - consumer hardware
---

# Your PS5 Can Now Run Open Models (And It's Surprisingly Fast)

## One-sentence summary

Kai argues that a jailbroken PS5 can generate about 20 tokens/s with a 27B open model because its 448 GB/s memory bandwidth suits token generation, but that the PS5 app reads prompts so slowly (about 35–50 tokens/s) that a coding agent's setup prompt takes around 10 minutes. The same console booted into Linux reads about five times faster, yet the speaker concludes the PS5 is a sensible private AI box only for someone who already owns one on old firmware, not a reason to buy hardware for AI work.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:20–02:08]** A developer's October 13 demo of a jailbroken PS5 running a 27B Qwen model at about 20 tokens/s spread quickly online, and some coverage pitched it as a backend for AI coding agents.
- **[02:08–03:44]** The same project's own documentation reports 613 seconds for one simple Claude Code task (adding one function to a two-line Python file). The console has an 8-core Zen 2 CPU, a 36-CU RDNA 2 GPU and 16 GB of shared GDDR6 at 448 GB/s, and the speaker treats both the 20 tokens/s and the 613 seconds as true.
- **[03:44–05:05]** The model is a dense 27B model under Apache 2.0, run as a heavily compressed 2-bit build of about 6.8 GB through a llama.cpp port called PS5LM. The jailbreak needed covers firmware 7.00 to 13.60.
- **[05:05–06:55]** Decode is memory-bound, so tokens/s is roughly bandwidth divided by model size: 448 GB/s over 6.8 GB gives a ceiling near 61 tokens/s, and the app measures 20.7. A 9B model at 4-bit reached 55 tokens/s, about 70% of its ceiling. The speaker compares this with an RTX 4060 (272 GB/s) and Nvidia's DGX Spark (273 GB/s).
- **[06:55–09:21]** Prefill, the prompt-reading phase, is the weak point at about 35–50 tokens/s. The developer's stated causes are a driver port that lacks cooperative-matrix and fast integer paths, so math falls back to 16-bit shader code, and a GPU watchdog that kills jobs running longer than about 10 seconds, which forces 64-token chunks. A 3,000-token paste means roughly 75 seconds before the first word. The speaker calls this a driver and software limit rather than a silicon limit.
- **[09:21–11:35]** Coding agents send large system prompts with tool definitions. The project measured 10,000–20,000 tokens of setup per tool for Claude Code. The PS5's first prompt was 18,000 tokens, about 600 seconds at 30 tokens/s, close to the measured 613. The developers' own docs advise a 4B or 9B model for agent work.
- **[11:35–12:46]** An RTX 5060 Ti 16 GB has the same 448 GB/s bandwidth. Running a 3-bit 27B model, it wrote 29 tokens/s (64 with MTP) and read 618 tokens/s on a 96,000-token prompt, about 15× the PS5 app. The 18,000-token opener would take about 29 seconds instead of 10 minutes. Launch price was $429; the cheapest late-October US listing was about $789.
- **[13:11–15:10]** The same jailbreak can boot Linux, removing the watchdog and payload restrictions and giving the GPU about 14 GB instead of 11.44 GB. A developer's stock llama.cpp with Vulkan wrote about 16 tokens/s and read about 200 tokens/s, cutting the 18,000-token opener to about 90 seconds. Two PS5s linked over Ethernet reportedly ran the 27B model at 16–25 tokens/s.
- **[15:10–17:34]** Costs: the jailbreak covers firmware 7.00–13.60, Sony's 14.00 (September 16) closed it, and community reports say PSN now refuses consoles below 14.10, which Sony has not confirmed. Downgrading is not possible, the jailbreak does not survive a reboot (the model takes 82 seconds to load), and one early user reported 105 W at the wall and a shutdown. GTA 6 (November 19) needs current firmware.
- **[17:34–18:31]** A new PS5 at $649.99 ships on firmware above 13.60, and used units on old firmware sold for about $335–390. The BC250, a cut-down PS5 chip board with the same 16 GB and 448 GB/s, runs native Linux with no watchdog and reached 55 tokens/s on a small model. It costs about $200, draws up to 220 W and has no matrix hardware.
- **[19:20–22:39]** The speaker's best case is an already-owned PS5 on firmware 13.60 or lower as a household AI server, using small models (a 4B Gemma model at 61 tokens/s with image input, a 3B Llama at 124 tokens/s) through OpenAI- and Anthropic-compatible APIs, and saving the 27B for harder work. The bottom line is to check reading speed before trusting a writing-speed headline.

## Concepts

- Decode (writing) vs prefill (reading)
- Memory bandwidth ceiling for token generation
- Matrix hardware (tensor cores) and cooperative matrix operations
- GPU watchdog and chunked prefill
- Agent system prompts re-read on every turn
- Firmware gating and jailbreak risk

## Relevance to the book

This source supports Chapter 03 (Running a Model) on hardware sizing, where memory bandwidth sets generation speed, prefill sets prompt latency, and driver maturity can matter as much as the chip. It also helps Chapter 04 (Agents and Harnesses), since agents re-read large system prompts and reading speed decides usability. The benchmark figures are community reports, not controlled tests, so cite them with that caveat.

## Transcript

The full transcript is
[`transcripts/transcript_TgmC_VZEKTE.md`](transcripts/transcript_TgmC_VZEKTE.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
