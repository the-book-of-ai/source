---
video_id: "Zk3FX8ZXa-s"
title: "Granite 4.1, IBM Bob & building a quantum ecosystem"
channel: "IBM Technology"
speaker: "Tim Hwang, Marina Danilevsky, Gabe Goodhart, Kaoutar El Maghraoui, and Jamie Garcia"
published: 2026-05-01
url: "https://www.youtube.com/watch?v=Zk3FX8ZXa-s"
duration: "PT47M58S"
topics:
  - IBM Granite 4.1
  - agentic coding
  - distributed training
  - DeepSeek V4
  - inference economics
  - quantum computing
---

# Granite 4.1, IBM Bob & building a quantum ecosystem

## One-sentence summary

A Mixture of Experts panel discusses IBM's Granite 4.1 and Bob launches, DeepMind's DiLoCo distributed-training work, DeepSeek V4's inference economics, and IBM's quantum ecosystem, with recurring emphasis on cost-efficient, composable enterprise AI.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[01:21–02:18]** Gabe Goodhart describes Granite 4.1 as a family spanning language, vision, speech, and embedding models, with vision targeting table and chart understanding, speech targeting transcription and translation, and language models ranging from 3 billion to 30 billion parameters for instruction following and tool calling.
- **[04:40–05:36]** Kaoutar El Maghraoui argues enterprise AI is pluralistic rather than monolithic, and that IBM is positioning a composable system architecture of specialized models instead of relying on one general model for every task.
- **[07:59–08:53]** Goodhart says Granite models are designed to offload specific tasks without putting all of their noise into the main agent context, while Bob is intended to decide when to invoke side models to control token costs.
- **[16:08–17:04]** El Maghraoui says DeepMind's DiLoCo work challenges the gigawatt-scale single-site cluster assumption and acts as a hedge against power, permitting, and supply-chain constraints, while inference may remain concentrated because of KV-cache co-location and low latency.
- **[17:59–18:54]** El Maghraoui cites the paper's goodput comparison of 88% versus 27% for classical data centers and argues that production training cost is driven by waste from failures, making this a next step after FSDP and 4D parallelism.
- **[27:26–28:25]** Goodhart describes DeepSeek V4 as a 1.6 trillion parameter model with 49 billion active parameters and says its compressed sparse attention and ability to run on less-than-latest hardware point to cheaper enterprise inference.
- **[35:03–35:57]** El Maghraoui says DeepSeek's roughly 3% activation rate differentiates its inference economics from closed labs, and that a 1-million-token context reopening the RAG-versus-full-context choice forces enterprises to rethink inference-stack assumptions.
- **[42:39–43:36]** Jamie Garcia defines quantum advantage as a workflow with a quantum component that is cheaper, more accurate, or faster than classical computing alone, and describes orchestrating QPUs with GPUs and CPUs in heterogeneous workflows.

## Concepts

- Granite 4.1 multimodal model family
- IBM Bob agentic development partner
- Composable enterprise AI architecture
- Token-cost optimization and model offloading
- DeepMind DiLoCo distributed training
- Goodput and failure waste in training
- DeepSeek V4 sparse attention and activation rate
- Long-context versus RAG trade-offs
- Quantum advantage and heterogeneous quantum-classical workflows

## Relevance to the book

This source supports Chapters 02 and 03 on model families and local or specialized deployment, Chapter 04 on agent harnesses and orchestration, and Chapter 05 on context, memory, and evaluation trade-offs. Its discussion of token costs, model offloading, long-context retrieval choices, and distributed training also informs Chapter 06's production and infrastructure concerns.

## Transcript

The full transcript is
[`transcripts/transcript_Zk3FX8ZXa-s.md`](transcripts/transcript_Zk3FX8ZXa-s.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
