---
video_id: "TDVSP1ragTA"
title: "What Drives AI Costs? From Model Size to AI Agents"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-12-24
url: "https://www.youtube.com/watch?v=TDVSP1ragTA"
duration: "PT10M29S"
topics:
  - AI cost drivers
  - inference economics
  - AI agents
  - workload types
  - total cost of ownership
  - unit economics
---

# What Drives AI Costs? From Model Size to AI Agents

## One-sentence summary

Martin Keen argues that model size is only one of several AI cost drivers — build versus run, inference, latency, traffic, data, infrastructure, and costs outside the model — and that because those drivers shift with workload type, cost per completed task is a better measure than price per token.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–01:31]** Keen opens with the common answer that cost is driven by model size, since larger models have more parameters and cost more to train and run, but argues model size is only one input among many and that two teams running the same model can end up with very different costs. He splits AI cost into build and run: the dominant build cost driver is model training, including the work done up front and repeated on every fine-tune or retrain, while run means serving answers once the system is live.
- **[01:31–02:30]** For run, he identifies inference as the obvious recurring cost that grows with usage, but adds latency and traffic as separate drivers: faster answers require capacity held in a ready state that costs money whether used or not, and demand that is variable forces capacity sized for a peak that may sit largely unused overnight.
- **[02:30–03:00]** He adds two cost drivers that apply to both build and run — data (preparing, storing, and moving the data the model depends on) and infrastructure (where and how the system runs, cloud or on-premise) — and notes that model size touches many of these drivers but is not the full story.
- **[03:27–04:32]** He organizes the drivers by workload type. Real-time chat depends heavily on inference, latency, and traffic: a large frontier model costs much more per call than a small open-weights model, a smaller model typically responds faster, and adding hardware to absorb traffic spikes also costs money. Batch workloads such as overnight support-ticket tagging care less about latency but still care about total inference volume, and because they can wait for spare capacity they can run on cheaper infrastructure.
- **[05:29–06:06]** Agents have their own cost profile: where a batch job makes one call per ticket, an agent working on a single refund might plan, look up an order, check policy, draft a reply, and verify it — producing inference cost for each step plus heavy data access. Keen cites a model provider's report that agents use roughly four times the tokens of a chat interaction and multi-agent systems about fifteen times.
- **[06:38–07:08]** Because models are typically priced per token, Keen warns that a cheaper-per-token model can still cost more per task — a reasoning model may write many times more tokens to reach the same answer, and an agent multiplies calls per task — so he recommends looking beyond dollars per token to the cost of reaching a completed task state.
- **[07:08–08:04]** He argues some of the biggest costs sit outside the model: people (engineers building the system, people evaluating output, people handling governance) and tools and tool calling (everything from vector databases to monitoring). Added together, these produce total AI spend.
- **[08:56–09:53]** Total spend is split across teams — engineering and infrastructure see GPU usage, latency, and traffic; the AI team sees which models are called and how many tokens they use; finance sees cloud, model, and tool-subscription invoices. Keen proposes tracing a single task, such as a refund, back through its inference, data, and infrastructure costs to get "AI unit economics," which lets chat, batch, and agent workloads be compared on the same basis.

## Concepts

- Build cost versus run cost
- Model size and parameter count as a cost input
- Inference, latency, and traffic as run cost drivers
- Data preparation, storage, and movement costs
- Infrastructure choice (cloud versus on-premise)
- Workload types: real-time chat, batch, and agents
- Cost per token versus cost per completed task
- AI unit economics and total AI spend across teams

## Relevance to the book

This source supports the cost and evaluation arguments in Chapter 05 (Building a Stack / Context Engineering / Evaluation) and the agent-loop discussion in Chapter 04: an agent's multi-step plan-act-verify loop multiplies inference and data calls per task, so token pricing alone misrepresents the cost of a completed unit of work. Keen's framing of build versus run, plus the costs that sit outside the model (people, evaluation, governance, tooling), is a useful checklist for reasoning about total cost of ownership when choosing between hosted frontier models and locally run open-weight models in Chapter 03.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_TDVSP1ragTA.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
