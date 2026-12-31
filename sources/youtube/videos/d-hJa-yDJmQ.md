---
video_id: "d-hJa-yDJmQ"
title: "New AI models, token minimization and IBM’s new sub-1nm chip"
channel: "IBM Technology"
speaker: "Tim Hwang, Sascha Brodsky, Huiming Bu, Abraham Daniels, Martin Keen, Gabe Goodhart"
published: 2026-06-26
url: "https://www.youtube.com/watch?v=d-hJa-yDJmQ"
duration: "PT51M2S"
topics:
  - semiconductor scaling
  - nanostack transistors
  - model orchestration
  - open-weight models
  - token economics
  - AI in film production
---

# New AI models, token minimization and IBM’s new sub-1nm chip

## One-sentence summary

A Mixture of Experts episode in which Huiming Bu describes IBM's vertically
stacked nanostack transistor as the industry's first move from 2D to 3D device
scaling, while the panel debates whether Sakana Fugu is really a model or an
orchestration layer, what GLM-5.2's open weights mean for practitioners, why
Google DeepMind is paying A24 to learn filmmaking, and why "tokenminning"
replaces raw token consumption as a productivity metric.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[07:30–09:17]** Huiming Bu describes the nanostack as two nanosheets that
  are vertically stacked and staggered rather than placed on the same plane,
  bonded with a thin dielectric instead of a monolithic litho-etch process. He
  argues this lets the top and bottom devices be optimized independently and
  allows front-side and back-side contact to both signal and power lines.
- **[11:02–12:38]** Bu claims that compared with the 2nm technology announced
  in 2021, the Angstrom-era transistor provides 50% better performance or saves
  70% more power, and that nanostack delivers 40% extra area scaling — which he
  says also benefits embedded SRAM density for AI computing.
- **[14:39–16:19]** Tim Hwang and Martin Keen discuss Sakana's Fugu, which
  Hwang says reports numbers above Claude's Mythos on coding benchmarks such as
  LiveCodeBench. Keen notes the platform is a multi-model orchestration system
  where the underlying models can change at any point.
- **[17:11–19:42]** Gabe Goodhart argues that calling Fugu a "model" does a
  disservice to the innovation, since only the router is novel and the rest is
  existing frontier models behind one API. He says he believes the benchmark
  numbers at perfectly routed settings but not that this is the floor of
  quality, and warns that routing adds a second layer of non-determinism on top
  of the model's own.
- **[23:54–26:00]** Goodhart says GLM-5.2 is an open-weights model whose size
  is a usability gate for practitioners who cannot run it locally or send
  professional work to it. He notes its architecture is highly inspired by
  DeepSeek and that it brings speed and quality at extremely long context
  length, and hopes the architecture appears in a roughly 100B-parameter
  footprint.
- **[36:04–37:04]** Keen points out that Google DeepMind is paying A24 $75
  million rather than the studio paying for tools, and argues the labs need to
  learn how films are actually made — storyboarding, production, animation —
  the way they already know coding.
- **[38:55–40:56]** Hwang introduces "tokenminning" as the shift away from
  measuring AI adoption by tokens consumed. Abraham Daniels says enterprises
  have restricted API or cloud model access after exhausting annual budgets in
  three or four months, and frames the change as moving from "more tokens means
  more productivity" to unit economics per token.
- **[44:02–45:59]** Goodhart argues the right metaphor is efficiency, not
  mining, because not all tokens are equal: local tokens are effectively free,
  cheap-model tokens cost less money and environment, and he says almost half
  the tokens he spends daily are on local models. He claims 30–100B parameter
  models handle research, basic code implementation, repository exploration,
  and summarization, reserving frontier models for harder problems.

## Concepts

- Nanostack transistors and vertical (Z-direction) device scaling
- High-k metal gate, FinFET, and gate leakage as historical scaling fixes
- Technology node names versus physical dimensions and the 0.7 scaling ratio
- Virtual model endpoints and multi-model orchestration
- Open-weight models and local deployment constraints
- AI tooling for film production (storyboarding as project planning)
- Tokenmaxxing versus tokenminning and unit economics per token
- Local offloading and heterogeneous token cost

## Relevance to the book

This source supports Chapter 02 and Chapter 03 on model landscape and running
models: the panel's discussion of GLM-5.2's size, open weights, hosting, and
governance constraints is a concrete example of why local execution and
deployment choices are separate questions from benchmark quality. It supports
Chapter 04 on agents and harnesses, since Goodhart's argument that Fugu is a
router rather than a model is a direct illustration of orchestration as the
product, along with his warning about added non-determinism. It also supports
Chapter 05 on evaluation and cost: the tokenminning segment argues that token
count is an easy but poor proxy for value, and that measurement must account
for which model, where it runs, and what outcome was produced.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_d-hJa-yDJmQ.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
