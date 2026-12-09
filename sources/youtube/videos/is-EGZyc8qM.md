---
video_id: "is-EGZyc8qM"
title: "What it Costs to Run ChatGPT Intelligent UI Locally?"
channel: "Kai"
speaker: null
published: 2026-12-05
url: "https://www.youtube.com/watch?v=is-EGZyc8qM"
duration: "PT10M20S"
topics:
  - generative UI
  - local inference
  - Ollama
  - cost
  - prefill and decode
---

# What it Costs to Run ChatGPT Intelligent UI Locally?

## One-sentence summary

Kai rebuilds a ChatGPT-style intelligent UI locally with Thesys's OpenUI, Ollama, and Qwen 3.8 27B on an RTX 3090 and finds that each generated screen takes about 28 seconds, mostly decode time. He argues that a compact output format saves more time than faster hardware.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:27–01:44]** OpenUI has the model write a compact line-per-component language that streams into existing components; in Thesys's benchmark JSON output needed 2.4x as many tokens for the same screens.
- **[02:13–03:51]** An app launcher built on OpenUI failed with a very fast hosted model because of broken output and rate limits; model choice and setup matter more than raw speed.
- **[03:51–05:08]** The example's component prompt is about 8,000 tokens, so Ollama's old 4,096-token default context silently truncates it; the speaker sets the context length to 32,768.
- **[05:08–06:36]** On a 3090, prefill of the prompt takes about 6 seconds (cached while the model stays loaded) and decode of an average ~1,145-token screen takes about 28 seconds.
- **[06:36–07:24]** Custom React components are registered in library.ts, and the system prompt is regenerated from the library after schema changes.
- **[07:24–08:11]** Locally, output is not validated by the hosted gateway; Qwen 3.8 27B produced structurally valid screens 78.8% of the time. Image search and routing still call public services.
- **[08:11–09:26]** An RTX 5090 cuts a screen to about 15 seconds for about $4,800 more, while using the compact format instead of JSON saves about 40 seconds for free. API rental is still cheaper than owning hardware.
- **[09:26–10:05]** The case for local is control: prompts stay on your machine, and the model can be swapped through one environment variable.

## Concepts

- Generative UI
- Output format token efficiency
- Prefill vs decode
- Context window truncation in Ollama
- Rent vs own

## Relevance to the book

Fits the running-a-model material in Chapter 03 (Ollama context settings, prefill and decode) and the stack-building examples in Chapter 05. It also supports the general point that token count is latency on local hardware. The repository is <https://github.com/thesysdev/openui>.

## Transcript

The full transcript is
[`transcripts/transcript_is-EGZyc8qM.md`](transcripts/transcript_is-EGZyc8qM.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
