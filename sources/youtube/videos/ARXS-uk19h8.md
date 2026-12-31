---
video_id: "ARXS-uk19h8"
title: "AI year in review: Trends shaping 2026"
channel: "IBM Technology"
speaker: "Tim Hwang, Chris Hay, Gabe Goodhart, Kaoutar El Maghraoui, Aaron Baughman, and Abraham Daniels"
published: 2026-01-02
url: "https://www.youtube.com/watch?v=ARXS-uk19h8"
duration: "PT38M38S"
topics:
  - AI agents
  - open-source AI
  - AI hardware
  - multimodal AI
  - agent orchestration
  - AI predictions
---

# AI year in review: Trends shaping 2026

## One-sentence summary

A Mixture of Experts year-end panel reviews 2025 and forecasts 2026 around super-agent orchestrators, open-source packaging and standards, AI hardware scarcity and efficiency, and modular multimodal systems.

## Key claims

These are the speakers' claims and forecasts, taken from the timed transcript.

- **[00:51–03:19]** Chris Hay defends his 2025 "super agent" prediction, arguing that reasoning, longer test-time compute, and tool use let models plan and call multiple tools. He says specialized single-purpose agents are giving way to orchestrators that handle multi-step jobs.
- **[03:19–08:33]** Hay cites Manus, Claude Code, and ChatGPT/Claude connectors as examples of super-agent behavior, and argues users do not want to install a separate agent for every task. He says the battle is over who owns the "front door" orchestrator, with OpenAI, Google, Claude in enterprise/coding, and Amazon in shopping competing.
- **[08:33–12:05]** Hay points to agentic browsers, mobile assistants, and coding editors as front-door battlegrounds, and notes Google Antigravity's ability to run agents outside the editor via terminal and background workflows. He predicts a 2026 agent control plane or multi-agent dashboard for launching and monitoring agents centrally.
- **[12:53–21:52]** Gabe Goodhart argues open source has strong components but a packaging and UX gap: there is not yet a de facto standard way to assemble an agentic stack quickly. He expects developer patterns and interface/implementation standards to refine, predicts a high-quality open-source generalist agent next year, but says it will not match closed labs at scale; he expects open and closed systems to coexist like Linux and consumer operating systems.
- **[22:42–26:35]** Kaoutar El Maghraoui says 2025 demand outran supply and hardware scarcity became a structural constraint, with companies optimizing business strategy around compute availability. She describes a scale-up versus scale-out/edge divide and predicts 2026 will pit frontier models against efficient, hardware-aware, sparse, quantization-friendly models in roughly the 250M–20B parameter range; she says a ~10B model at 4-bit quantization is feasible locally, while a frontier model on a phone remains a fantasy.
- **[27:23–29:02]** El Maghraoui expects Nvidia GPUs to remain dominant in 2026 but face challenges from ASIC-based accelerators, chiplet designs, analog in-memory concepts, and quantum-assisted optimizers. She also predicts specialized "agent processors" for long-running, memory-persistent, multimodal agent workloads.
- **[29:48–34:07]** Aaron Baughman describes multimodal models enabling contextual and affective computing, neuromorphic-style reasoning, multimodal digital workers, and hybrid transformer/state-space topologies. Abraham Daniels says Granite is focusing on modular multimodal orchestration: chaining lightweight adapters and focused models rather than relying on one monolithic omni-model, with software handling certainty checks, prompt rewrites, and summaries.
- **[34:07–38:11]** Baughman argues human-in-the-loop control and plug-in adapters are needed because large video models can hallucinate and miss precise action cues, such as where a golf ball lands. Daniels says Granite's enterprise multimodal focus includes complex tables/charts, computer use, speech recognition, OCR/key-value extraction, and vision embeddings for RAG, while being less focused on text-to-image; he says 2026 will emphasize ecosystem building and orchestration recipes.

## Concepts

- Super agents and orchestrator front doors
- Agent control plane and multi-agent dashboards
- Agentic browsers and coding editors
- Open-source packaging and de facto standards
- AI hardware scarcity and scale-up/scale-out divide
- Efficient edge models and quantization
- Agent-specific processors
- Modular multimodal orchestration and adapters
- Human-in-the-loop multimodal workflows
- Enterprise document and RAG pipelines

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses, orchestration, and control planes, and Chapter 05's treatment of modular stacks, context, memory, and evaluation. It also connects to Chapter 03's local-first and edge-model themes through the hardware and quantization discussion. The multimodal and human-in-the-loop claims are useful for framing where orchestration and verification layers remain necessary.

## Transcript

The full transcript is
[`transcripts/transcript_ARXS-uk19h8.md`](transcripts/transcript_ARXS-uk19h8.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
