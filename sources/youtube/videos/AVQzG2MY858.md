---
video_id: "AVQzG2MY858"
title: "LLM vs. SLM vs. FM: Choosing the Right AI Model"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-01-24
url: "https://www.youtube.com/watch?v=AVQzG2MY858"
duration: "PT14M9S"
topics:
  - large language models
  - small language models
  - frontier models
  - model selection
  - on-prem deployment
  - agentic AI
---

# LLM vs. SLM vs. FM: Choosing the Right AI Model

## One-sentence summary

Martin Keen argues that LLMs, SLMs, and frontier models are not three separate categories but language models labeled by how they are used, and that model choice should match capability to the task rather than defaulting to the most capable model.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:56]** Keen says LLM is the umbrella term, while SLMs can be thought of as efficient specialists and frontier models as the cutting edge. They are all language models, but the labels reflect different uses.
- **[00:56–02:37]** Keen describes LLMs as generalists with tens of billions of parameters, broad knowledge, and sophisticated conversational ability, often run in cloud or SaaS environments because they need large amounts of GPU memory and processing power. He describes SLMs as models with fewer than 10 billion parameters that can match or beat larger models on focused tasks such as document classification, code routing, or summarization, citing IBM Granite 4.0 and smaller Mistral models as examples.
- **[02:37–04:23]** Keen describes frontier models as often having hundreds of billions of parameters or more, with deep tool integration and the strongest reasoning and complex-task performance, citing Claude Sonnet and Opus, GPT5, and Gemini Pro as examples. He argues that model choice is use-case specific rather than a reason to use frontier models for everything.
- **[04:23–06:37]** In a document classification and routing scenario, Keen argues that an SLM is a good fit because fewer parameters mean less computation per inference, lower cost, and the ability to run on-premises so sensitive documents never leave the environment and no external API calls are needed. He gives the example of a 3-billion-parameter SLM versus a 70-billion-parameter model.
- **[06:37–09:56]** In a customer support scenario, Keen says an LLM can pull from a billing database, technical configuration data, and ticket history, synthesize the information, understand relationships between the pieces, and generate a solution. He attributes this fit to broader pre-training across domains and the ability to generalize across variable queries and edge cases with nuanced reasoning.
- **[09:56–12:35]** In an autonomous incident response scenario, Keen says a frontier model could query monitoring systems and logs, identify a root cause, determine fixes, and execute them through APIs such as restarting services or rolling back a deployment. He adds that most teams today are not running fully autonomous agents but frontier models as co-pilots with guardrails and human signoff.
- **[12:35–13:05]** Keen claims frontier models have strong agentic capabilities: they can plan multi-step workflows, break complex tasks into steps, call APIs, evaluate results, and adjust their approach. He also claims they can maintain coherent reasoning across extended chains while tracking what they have learned and what to investigate next.
- **[13:05]** Keen concludes that the choice comes down to matching capability to need: SLMs for speed, low cost, or on-prem control; LLMs for broad knowledge and nuanced reasoning; and frontier models for the most complex reasoning problems.

## Concepts

- Large language models
- Small language models
- Frontier models
- Parameter count and inference cost
- Use-case-specific model selection
- On-premises deployment and data governance
- Agentic capabilities and multi-step workflows
- Human-in-the-loop co-pilots

## Relevance to the book

This source supports Chapters 01–03 by framing model classes as deployment and use-case choices rather than a single capability hierarchy, and by connecting smaller models to local or on-premises execution. It also supports Chapter 04's discussion of agentic systems: Keen presents frontier-model planning, tool calls, result evaluation, and extended reasoning chains as the capabilities behind incident-response agents, while noting that current deployments often keep humans in the loop.

## Transcript

The full transcript is
[`transcripts/transcript_AVQzG2MY858.md`](transcripts/transcript_AVQzG2MY858.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
