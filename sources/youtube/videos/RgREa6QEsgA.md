---
video_id: "RgREa6QEsgA"
title: "China Drops LongCat, Anthropic Fires Sonnet 5, Google Omni Flash & Robots Learn to Vibe Code AI News"
channel: "Kai"
speaker: null
published: 2026-07-02
url: "https://www.youtube.com/watch?v=RgREa6QEsgA"
duration: "PT16M43S"
topics:
  - ai news
  - open-weight models
  - agentic models
  - image and video models
---

# China Drops LongCat, Anthropic Fires Sonnet 5, Google Omni Flash & Robots Learn to Vibe Code AI News

## One-sentence summary

This news roundup covers Meituan's LongCat 2.0, Anthropic's Claude Sonnet 5 and Claude Science, Comfy Cloud MCP, Google's Nano Banana 2 Light and Gemini Omni Flash, and Booster Studio for robot development. Kai presents the vendors' reported benchmarks and prices while flagging that LongCat's weights and independent evaluations were not yet available.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:16–03:50]** Meituan's LongCat 2.0 is a 1.6T-parameter open-source model (33–56B active, ~48B average) claimed to be trained and run entirely on a 50,000-card domestic compute cluster with no Nvidia GPUs, reportedly scoring 59.5 on SWE-Bench Pro versus GPT-5.5's 58.6, 77.3 on SWE-Bench Multilingual, and 70.8 on Terminal Bench.
- **[02:21–03:50]** LongCat 2.0 combines sparse attention for a native 1M-token context, zero-compute experts, and MOPD post-training split into agent, reasoning, and interaction clusters; it reportedly ran stealthily on OpenRouter as Owl Alpha for two months at an average 559 billion tokens/day.
- **[03:50–04:33]** The full weights were not yet public at recording and the headline benchmarks were Meituan's self-reported results; the model is MIT-licensed with code on GitHub, but realistically needs enterprise/cloud multi-GPU infrastructure.
- **[04:33–06:10]** Comfy Cloud MCP connects Claude Code and Claude Desktop to Comfy Cloud for image, video, audio, and 3D generation, node/model/workflow search, background removal, and upscaling from chat; it is in public beta.
- **[06:10–08:33]** Claude Sonnet 5 is positioned as Anthropic's most agentic Sonnet, close to Opus 4.8 on some BrowseComp and OSWorld Verified tasks at higher effort, priced at $2/$10 per million input/output tokens introductory through August 31 then $3/$15, versus Opus 4.8 at $5/$25; Anthropic also reports lower undesirable behavior and prompt-injection susceptibility than Sonnet 4.6.
- **[08:33–11:20]** Google's Nano Banana 2 Light generates an image in about 4 seconds at $0.034 per 1K image, while Gemini Omni Flash does conversational video editing at $0.10/second of output, capped at 10-second generations with some character-consistency rough edges; both are cloud-only via Gemini API/AI Studio.
- **[11:20–12:56]** Booster Studio is a desktop platform for vibe-coding physical robots in natural language, with a high-precision simulator sharing the same codebase as the real hardware for one-click sim-to-real deployment, plus unified point-cloud, 3D, camera, and ROS/MCAP views.
- **[12:56–15:56]** Claude Science is an AI research workbench with a coordinating agent, 60+ curated skills/connectors, specialist sub-agents, and a reviewer agent checking citations and calculations; early users cited include an Allen Institute literature-review system producing 100+ page checked reviews and a UCSF epidemiologist reporting ~10× faster genetic analysis workups.

## Concepts

- Mixture of experts: total vs active parameters
- Training on domestic (non-Nvidia) compute clusters
- Stealth model evaluation via router usage
- Agentic model pricing vs capability tiers
- MCP connectors for media generation
- Sim-to-real robot development
- Multi-agent scientific workbenches with reviewer agents

## Relevance to the book

Supports Chapter 02 (Models) with open-weight releases, MoE sizing, and benchmark caveats, Chapter 04 (Agents and Harnesses) with Sonnet 5's agentic positioning and Comfy Cloud MCP, and Chapter 06 (Miscellaneous Tools) with Booster Studio and Claude Science. All benchmarks and prices are vendor-reported as of 2026-07-02 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_RgREa6QEsgA.md`](transcripts/transcript_RgREa6QEsgA.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
