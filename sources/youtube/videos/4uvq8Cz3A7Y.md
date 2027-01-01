---
video_id: "4uvq8Cz3A7Y"
title: "What Is Model Distillation? How Smaller AI Models Learn"
channel: "IBM Technology"
speaker: "Aadam Mulla"
published: 2026-11-10
url: "https://www.youtube.com/watch?v=4uvq8Cz3A7Y"
duration: "PT13M32S"
topics:
  - model distillation
  - small language models
  - knowledge transfer
  - soft labels
  - model efficiency
  - deployment
---

# What Is Model Distillation? How Smaller AI Models Learn

## One-sentence summary

Aadam Mulla explains model distillation as transferring knowledge from a large
teacher model to a smaller student model by training the student on the
teacher's soft-label probability distributions rather than hard ground-truth
labels, trading some capability for speed, cost, and deployability.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:36]** Model distillation is the process of transferring knowledge
  from a larger model to a smaller model, and it is often the answer to how
  models become small enough to run on phones and laptops without completely
  losing their capabilities.
- **[01:10–02:14]** "Smaller" usually refers to the number of parameters — the
  internal numbers learned during training. Mulla's illustrative comparison is
  a large model with something like 70 billion parameters versus a smaller one
  with something like 7 billion, and he argues fewer parameters can mean less
  memory, less computation, lower latency, lower cost, and the ability to run
  where a very large model would not fit.
- **[02:14–02:42]** The larger model is called the teacher and the smaller one
  the student; rather than learning everything on its own, the student learns
  from the behavior of a model that is already more capable.
- **[03:16–04:53]** An LLM generates text one token at a time and assigns a
  likelihood to every possible next token in the vocabulary, not just the one
  it eventually chooses. Mulla stresses that the exact numbers in his example
  are not important — what matters is that the model holds information about
  all the alternatives.
- **[05:20–06:54]** The teacher is trained the normal way against hard labels:
  given "The cat sat on the..." with a known answer of "mat," the teacher's
  output distribution is compared to a ground truth where "mat" is 100% and
  everything else is 0%.
- **[07:28–09:11]** In distillation, the student is not trained on hard labels
  but on the teacher's soft labels — the teacher's own probability
  distribution — and adjusts its parameters to match that distribution.
- **[09:40–10:11]** Hard labels only say what is right, while soft labels say
  what is right, what is close, and what is completely off target. That extra
  information about relationships between possible answers is what Mulla calls
  "dark knowledge," so named because it is invisible if you only look at the
  teacher's final top prediction.
- **[11:12–12:10]** In his breakfast example, a student trained only on the
  hard label would learn that "cereal" is correct but never that "coffee" is
  also reasonable, whereas a student trained on soft labels learns that cereal
  and coffee are close in context while "shoe" is way off. He adds that
  distillation is not magic: the student is smaller, faster, and cheaper but
  usually not quite as capable as the teacher, and the goal is to shrink that
  gap and balance capability against efficiency.

## Concepts

- Model distillation
- Teacher and student models
- Parameters and model size
- Next-token prediction and token probability distributions
- Hard labels versus soft labels
- Dark knowledge
- Capability versus efficiency trade-off
- On-device and limited-hardware deployment

## Relevance to the book

This source gives plain-language vocabulary for Chapter 02's discussion of model
size and capability, and for Chapter 03's treatment of running smaller models
locally on constrained hardware. It also frames the capability-versus-efficiency
trade-off that Chapter 05's evaluation and stack-building material has to
measure rather than assume: Mulla explicitly notes that a distilled student is
usually not quite as capable as its teacher, so any claim about a smaller model
needs evidence for the specific workload.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_4uvq8Cz3A7Y.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
