---
video_id: "DAlC8mL5ZlI"
title: "Why AI Models Pause to Think: Test Time Compute Explained"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-06-01
url: "https://www.youtube.com/watch?v=DAlC8mL5ZlI"
duration: "PT10M31S"
topics:
  - test time compute
  - chain of thought
  - reasoning models
  - inference scaling
  - inference cost
  - model routing
---

# Why AI Models Pause to Think: Test Time Compute Explained

## One-sentence summary

Martin Keen explains test time compute as a second scaling axis alongside
training-time model size, describing the mechanisms it enables — chain of
thought, search, and self-consistency — along with the latency, cost, and
overthinking trade-offs that make adaptive routing the practical approach.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:27–01:16]** Keen describes the long-standing playbook of scaling up
  training: more parameters, more training data, and more FLOPs during
  pre-training, which he says the scaling laws have shown to hold. He calls this
  train time compute a fixed cost — months of compute and potentially millions
  of dollars — after which the weights are frozen and every request, whether
  summarizing an email or solving a graduate-level physics problem, gets the
  same single forward pass.
- **[01:45–02:21]** Because each emitted token is a commitment to the
  statistically most likely next token with no going back to reconsider, Keen
  argues that an early wrong turn sends the response down the wrong path, which
  he cites as one reason LLMs can hallucinate so convincingly.
- **[02:21–03:16]** Test time compute gives the model a compute budget spent at
  inference time rather than training time, and the model decides how to spend
  it. Keen says research over the last couple of years suggests this may be just
  as important a scaling axis as model size, and notes that chain of thought can
  be invoked by prompting while reasoning models have it baked in through
  reinforcement learning, where producing intermediate reasoning tokens tends to
  earn higher reward.
- **[03:46–04:52]** Thinking tokens are generated before the actual response.
  Keen says they are still real output tokens that cost real compute, but they
  change what the forward pass is used for: early commitments become a scratchpad
  where the model can explore an approach, realize it is not working, and try a
  different angle before committing to a single word of the returned answer.
- **[05:30–06:31]** Keen describes two further mechanisms: tree search, where
  the model branches off a reasoning chain and uses a verifier to score which
  branch is most promising before continuing, and self-consistency, where the
  same problem is run n times at high temperature and a majority vote is taken
  on the final answer — needing no verifier model because it uses the statistical
  distribution of the model's own outputs as the signal. He summarizes all three
  mechanisms as trading compute for accuracy: more FLOPs per query in exchange
  for a higher probability of a good response.
- **[06:54–07:25]** Keen cites a 2024 paper out of Google DeepMind on scaling
  test time compute that found test time compute follows its own scaling law,
  with performance on reasoning benchmarks rising slowly, smoothly, and
  predictably as inference compute increases. He says the researchers showed a
  three-billion-parameter model using test time search strategies would
  outperform a seventy-billion-parameter model on hard math problems — a model
  over twenty times smaller beating the bigger one by thinking longer.
- **[08:06–09:15]** Keen lists the trade-offs: more latency (a chatbot query
  taking 45 seconds while the model works through a search tree), thinking
  tokens billed as regular output tokens (a response burning 10,000 of them is
  more expensive), and overthinking, where forcing a reasoning model to
  deliberate on simple questions can degrade performance as it second-guesses
  itself into the wrong answer. He frames training compute as CAPEX paid once
  regardless of query volume, versus test time compute as OPEX paid per query
  with a per-query amount you can choose.
- **[09:15–10:12]** Keen argues the best approach is adaptive, changing based on
  the incoming request: routing easy queries to fast single-pass inference and
  harder queries through the full reasoning pipeline, which he says is how many
  chatbots work today, citing ChatGPT's use of a picker to route between
  reasoning and non-reasoning models. He closes by framing test time compute as
  the second axis of scaling, letting models spend more compute on the problems
  that need it.

## Concepts

- Train time compute versus test time compute
- Chain of thought and thinking tokens
- Reasoning models trained via reinforcement learning
- Tree search with a verifier model
- Self-consistency and majority voting over sampled reasoning paths
- Test time compute scaling laws
- Latency, token cost, and overthinking trade-offs
- CAPEX versus OPEX framing of training and inference
- Adaptive query routing between reasoning and non-reasoning models

## Relevance to the book

This source supports Chapter 02's treatment of reasoning models and Chapter 03's
discussion of inference-time behavior and cost: it separates the fixed cost of
training from the per-query cost of deliberation, and names the mechanisms
(chain of thought, search, self-consistency) that a harness can invoke or
budget. The adaptive routing discussion is directly relevant to Chapter 04 and
Chapter 05, where model selection and orchestration decide how much compute a
given request deserves, and the latency and token-billing trade-offs inform the
evaluation and cost considerations in Chapter 05.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_DAlC8mL5ZlI.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
