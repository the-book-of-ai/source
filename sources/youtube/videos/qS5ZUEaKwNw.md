---
video_id: "qS5ZUEaKwNw"
title: "Qwen 3.6 + Ollama is INSANE: Better than Claude Code (FREE + Local + open Source)"
channel: "Kai"
speaker: null
published: 2026-07-28
url: "https://www.youtube.com/watch?v=qS5ZUEaKwNw"
duration: "PT7M23S"
topics:
  - qwen
  - ollama
  - coding agents
  - local inference
  - claude code
---

# Qwen 3.6 + Ollama is INSANE: Better than Claude Code (FREE + Local + open Source)

## One-sentence summary

Kai tests Alibaba's Qwen 3.6 running locally through Ollama and wired into the open-source Qwen Code harness against his $200/month Claude Code on three build tasks, concluding the title's "better" is only half true: the local stack is genuinely usable and free for offline, private, and learning work, but slower and weaker on hard interactive and multi-file tasks.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–01:03]** The demo agent reads files, writes code, runs terminal commands, and fixes its own mistakes with Wi-Fi off, no API key, and no bill; the model is Alibaba's Qwen 3.6 and the harness is Qwen Code, an open-source Claude Code-style agent released alongside it.
- **[01:34–02:23]** On task one (a single-file Three.js 3D aquarium), Claude Code finished in 1 minute 28 seconds while local Qwen produced 494 lines of working HTML with rotatable camera and, in Kai's judgement, better fish.
- **[02:23–03:12]** On task two (a UI-designer portfolio page), Claude took about 2 minutes and Qwen closer to 10, with output Kai calls hard to tell apart despite his Claude setup carrying extra skills and plugins Qwen lacked; on task three (a macOS-style desktop), Qwen wrote almost 1,300 lines that looked better but whose icons did not open, while Claude's clickable apps worked in about 2.5 minutes.
- **[03:12–04:50]** Setup is: install Ollama, pull the model with one command, install Qwen Code, then point its `settings.json` at `localhost:11434` with the pulled model ID and the literal word "ollama" as the API key; the critical gotcha is raising the context window to 64K because Ollama's 4,096-token default silently truncates mid-task agent memory.
- **[05:17–05:57]** Kai, a paying Claude Code Max user, states plainly this does not replace it: Qwen ran about 10 minutes on jobs Claude did in two, failed the desktop task's interactivity, and on complex multi-file repository work "the Claude model still wins and it's not close."
- **[05:57–07:05]** The lane where free-and-local wins outright is code that legally cannot go to the cloud, unmetered prototyping and learning, quick scripts, and offline work; Qwen 3.6 sizes run from 2B to 122B parameters (the 9B fitting in 16 GB RAM, the 4B in 8 GB), at $0 against $200/month.

## Concepts

- Local coding agent: model + Ollama + Qwen Code harness
- Agent loop running entirely on user hardware
- Context-window default as a silent failure mode
- Local vs frontier-cloud coding agents: speed and wiring vs look
- Privacy/offline as the deciding advantage, not raw capability
- Model size tiers matched to available RAM

## Relevance to the book

Supports Chapter 03's local-inference setup path (Ollama model sizing and the 64K context fix), Chapter 04's agent-harness comparison, and Chapter 05's practical stack-building guidance on when a free local agent is the right tool. Task timings are the speaker's single-machine comparisons from July 2026 and should be treated as anecdotal.

## Transcript

The full transcript is
[`transcripts/transcript_qS5ZUEaKwNw.md`](transcripts/transcript_qS5ZUEaKwNw.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
