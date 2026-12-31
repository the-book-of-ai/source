---
video_id: "-W2JdSl1v48"
title: "Is Fine-Tuning Still Needed? LLMs, RAG, & LoRA"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-07-21
url: "https://www.youtube.com/watch?v=-W2JdSl1v48"
duration: "PT10M52S"
topics:
  - fine-tuning
  - RAG
  - LoRA
  - context engineering
  - agent skills
  - model customization
---

# Is Fine-Tuning Still Needed? LLMs, RAG, & LoRA

## One-sentence summary

Martin Keen argues that fine-tuning is no longer the default path to
customization — general-purpose models have closed much of the gap through
larger context windows, reasoning, and cheaper inference — so teams should
exhaust prompt and context engineering, RAG, and agent skills first and reserve
fine-tuning (often via LoRA) for narrow bottlenecks like latency, distillation,
and programmatically gradable reinforcement fine-tuning.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:54]** Keen cites a well-known legal AI company that in 2023
  fine-tuned its own model in partnership with a frontier lab; in blind tests
  attorneys preferred the fine-tuned model over GPT-4 97% of the time. He
  frames this as the classic case for fine-tuning when a general-purpose model
  is not right for a specific domain.
- **[00:54–02:24]** He defines fine-tuning as continuing the training of a base
  model — which already carries broad internet-scraped knowledge in its weights
  — on a much more focused dataset such as legal contracts or internal support
  tickets, producing a new model whose weights are adjusted with that additional
  data and which should get better at narrow tasks.
- **[02:24–03:49]** He reports that when the same legal AI company built its own
  legal benchmark in 2025, seven general-purpose frontier models had surpassed
  its custom model without any custom legal fine-tuning. He adds that Bloomberg
  trained BloombergGPT from scratch and later evaluations found GPT-4 and
  ChatGPT outperforming it on many financial benchmarks.
- **[03:49–05:43]** Keen attributes the catch-up to three factors: much larger
  context windows (GPT-3 used a 2k token window, while frontier models today
  routinely handle 1 million tokens plus of input), reasoning models that do
  extended thinking at inference time, and cheaper, more efficient inference —
  making custom training a moving target that a new frontier release may
  leapfrog.
- **[05:43–07:11]** He describes a stack of customization techniques that never
  touch model weights: RAG, which retrieves documents at query time and feeds
  them into the prompt; context engineering, which assembles the system prompt,
  relevant data, and format guidelines into a bundle; and agent skills, folders
  of files packaging procedural knowledge and tools that the model loads on
  demand — for example a SQL skill that teaches any general-purpose model to
  query a specific schema.
- **[07:11–08:38]** He argues fine-tuning is not free: beyond the training run
  there are costs in collecting examples, evaluating results, avoiding
  regressions, and maintaining custom models as frontier models move on. He
  then introduces LoRA (low-rank adaptation), which trains a small adapter that
  sits on top of an existing base model while most original weights stay
  locked, and notes that much of what is labeled fine-tuning in production today
  is some flavor of LoRA or a related parameter-efficient method.
- **[08:38–09:43]** Keen identifies remaining cases for fine-tuning: reduced
  latency, where real-time responsiveness such as a voice agent answering a
  phone call makes frontier reasoning models too slow and small fine-tuned
  models preferable; distillation, generating high-quality outputs and reasoning
  traces from a large teacher model to fine-tune a smaller one; and
  reinforcement fine-tuning (RFT), which uses a prompt dataset plus a grader to
  score sampled candidate answers and update the model toward high-scoring ones
  — though RFT only works when output can be programmatically graded.
- **[09:43–10:24]** His practical decision framework is ordered: start with a
  base model, apply prompt and context engineering, add RAG when knowledge is
  fresh or proprietary, add agent skills when procedural know-how is missing,
  and only reach for fine-tuning if a specific bottleneck remains that the rest
  of the stack cannot solve.

## Concepts

- Fine-tuning versus base models
- Retrieval augmented generation (RAG)
- Context engineering
- Agent skills as packaged procedural knowledge
- LoRA (low-rank adaptation) and parameter-efficient fine-tuning
- Distillation from a teacher model
- Reinforcement fine-tuning (RFT) with a grader
- Customization decision framework

## Relevance to the book

This source directly supports Chapter 02 (Models) and Chapter 03 (Running
Models) by explaining what fine-tuning changes in the weights and why
parameter-efficient adapters like LoRA keep base weights locked. It is most
useful for Chapter 04 (Agents & Harnesses) and Chapter 05 (Building a Stack /
Context Engineering / Evaluation), where Keen's ordering — prompt and context
engineering, then RAG, then agent skills, then fine-tuning — maps onto the
book's stack-building guidance, and his cost list (example collection,
evaluation, regression avoidance, maintenance) reinforces the evaluation and
maintenance arguments.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_-W2JdSl1v48.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
