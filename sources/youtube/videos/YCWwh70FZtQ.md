---
video_id: "YCWwh70FZtQ"
title: "AI skills security, Open AI Deployment Company & zero days"
channel: "IBM Technology"
speaker: "Tim Hwang, Kush Varshney, Aaron Baughman, Dustin Haywood, and Briana Frank"
published: 2026-05-15
url: "https://www.youtube.com/watch?v=YCWwh70FZtQ"
duration: "PT39M31S"
topics:
  - agent skills security
  - AI-assisted vulnerability discovery
  - enterprise AI adoption
  - AI consulting
  - AI governance
---

# AI skills security, Open AI Deployment Company & zero days

## One-sentence summary

A Mixture of Experts panel discusses IBM Research's MELLEA skills compiler for hardening agent skills, OpenAI's consulting-style Deployment Company, AI-assisted zero-day discovery and patching, and Briana Frank's view that enterprise AI transformation is a culture problem first.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[02:33–03:23]** Kush Varshney describes MELLEA as a "generative computing" approach in which regular code handles deterministic control flow and LLMs are called only in targeted "generative slots" for context and composition.
- **[03:23–04:13]** Varshney says skills marketplaces contain "weirdness" and "badness," and that MELLEA's pipeline compiles a skills file into a structured Python program that calls small LMs where needed and adds safety, security, and guardian hooks.
- **[05:22–06:09]** Varshney frames MELLEA as a compiler: natural language is useful for authoring, but enterprise deployment should compile skills into a hardened, more robust and efficient program.
- **[06:47–07:35]** Aaron Baughman describes prompt-based agent workflows as chaotic and hard to version, with agent cards and critic patterns but no easy way to know whether a prompt change helps or hurts.
- **[08:24–09:14]** Baughman argues compiled, verifiable skills make multi-step behavior more predictable and help protect against prompt injection, instruction hacking, and tool over-permissioning.
- **[11:58–15:34]** Tim Hwang introduces OpenAI's Deployment Company as a consulting/services business for enterprise AI integration, while Baughman says only about one-third of companies are scaling AI across the enterprise, leaving a real integration gap despite some hype.
- **[22:31–24:12]** Dustin Haywood says AI-assisted zero-day discovery was already ramping up and that Mythos's step-change is chaining multiple exploit steps; he also cites a countdown clock estimating 228 days until other models catch up.
- **[33:32–34:20]** Briana Frank says enterprise AI transformation is a culture and behavior problem first—teams may need to document more and change how they work before agents can be applied to workflows.

## Concepts

- MELLEA skills compiler
- Generative computing
- Agent skills and prompt injection
- OpenAI Deployment Company
- Enterprise AI adoption gap
- AI-assisted zero-day discovery
- Patch apocalypse
- AI transformation as culture change
- Red Hat AI inference

## Relevance to the book

This source supports Chapter 04's treatment of agent skills, harnesses, and tool permissions; Chapter 06's security and governance discussion around AI-assisted vulnerability discovery and patching; and Chapter 05's enterprise adoption and change-management themes. Briana Frank's Red Hat AI inference segment also touches deployment options relevant to Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_YCWwh70FZtQ.md`](transcripts/transcript_YCWwh70FZtQ.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
