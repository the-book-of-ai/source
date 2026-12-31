---
video_id: "iXAgtR-DO3I"
title: "Inside Perplexity Computer’s agent platform"
channel: "IBM Technology"
speaker: "Tim Hwang, Gabe Goodhart, Chris Hay, and Aaron Baughman"
published: 2026-03-06
url: "https://www.youtube.com/watch?v=iXAgtR-DO3I"
duration: "PT45M26S"
topics:
  - agent orchestration
  - memory portability
  - edge agents
  - open vs. closed ecosystems
  - AI actors
---

# Inside Perplexity Computer’s agent platform

## One-sentence summary

The Mixture of Experts panel debates Perplexity Computer’s closed agent platform, Anthropic’s memory-import feature, NullClaw’s tiny agent framework, and Particle6’s AI actor Tilly Norwood, arguing that orchestration, memory ownership, local inference, and personification are more complicated than the headlines suggest.

## Key claims

These are the speakers' claims and opinions, taken from the timed transcript.

- **[03:40–05:17]** Gabe Goodhart argues that Perplexity Computer’s cloud-hosted, curated approach mitigates some OpenClaw risks, but the real issue is not open versus closed—it is building a chain of trust. He says the risky artifact is now a pile of text rather than downloaded software.
- **[05:17–06:52]** Goodhart says sandboxing, destructive permissions, and prompt injection remain unresolved. Curated integrations help with skill trust, but open ecosystems can also rate and inspect skills, and raw web content can still hide prompt injection.
- **[08:54–10:32]** Aaron Baughman says Perplexity Computer’s Max tier appeared to cost around $200 per month, calls some of the marketing inflated, and notes that the orchestration space is crowded with Claude Co-work, OpenClaw, LangGraph, and AutoGPT.
- **[11:53–13:13]** Tim Hwang frames memory as a presumed chatbot moat, while Chris Hay says full chat history matters more than stored memory and that users already switch between providers for different tasks.
- **[15:50–17:50]** Baughman raises memory poisoning: false or misleading information can be exported and amplified across models. Goodhart says Anthropic’s import feature is essentially prompt engineering, argues the memory moat is gone, and calls for vendor-neutral memory that users own and control.
- **[24:46–25:58]** Hwang describes NullClaw as a 678 KB agent framework that runs on 1 MB of RAM and boots in 2 milliseconds. Hay responds that it optimizes the wrapper or “for loop” rather than inference, since it still relies on existing model runtimes.
- **[29:20–31:45]** Goodhart says “local” is overloaded because NullClaw does not itself run inference locally. He sees value in tiny agent footprints for sensors, IoT, and microcontrollers, and describes a spectrum from frontier-model-backed agents to air-gapped local agents.
- **[35:32–37:58]** The panel discusses Particle6’s Tilly Norwood AI actor. Hay is bullish and compares virtual performers to animated bands and Muppets, while Goodhart and Baughman raise concerns about personification, Oscars, consent, authenticity, ownership, and SAG objections.

## Concepts

- Agent orchestration and long-running tasks
- Open versus closed agent ecosystems
- Chain of trust and curated integrations
- Prompt injection and destructive permissions
- Memory portability and memory poisoning
- Vendor-neutral, user-owned memory
- Edge agents and local inference
- AI actors and personification

## Relevance to the book

This source supports Chapter 04’s discussion of agent harnesses, orchestration, permissions, and trust boundaries, and Chapter 05’s treatment of memory, context ownership, and evaluation. It is also useful for Chapter 06’s security discussion because the panel connects prompt injection, skill trust, memory poisoning, and destructive tool permissions to agent-platform design.

## Transcript

The full transcript is
[`transcripts/transcript_iXAgtR-DO3I.md`](transcripts/transcript_iXAgtR-DO3I.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
