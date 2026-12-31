---
video_id: "YGgNBcIgI4s"
title: "What Is Jev? The AI Model That Doesn't Generate Text"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-10-01
url: "https://www.youtube.com/watch?v=YGgNBcIgI4s"
duration: "PT15M3S"
topics:
  - system 1 AI
  - calibrated probabilities
  - classification and routing
  - AI guardrails
  - reinforcement learning
  - model orchestration
---

# What Is Jev? The AI Model That Doesn't Generate Text

## One-sentence summary

Martin Keen explains Jev, a TypeSafe model that generates no text and instead
returns calibrated probabilities for a supplied list of options, arguing that
such "System 1" models are suited to fast, cheap judgment calls like routing,
classification, and guardrails that can be composed with slower LLMs in a
workflow.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:46]** Jev is a new AI model from a startup called TypeSafe that
  does not write text; it answers questions by picking from a list and giving a
  probability for each option. Keen describes it as a "System 1" model, a term
  borrowed from Daniel Kahneman's *Thinking Fast and Slow*, where System 1
  thinking is fast and automatic and System 2 thinking is slow and deliberate.
- **[01:10–02:09]** Chatbots produce answers one token at a time in a forward
  pass, and reasoning models go further by writing out a chain of thought,
  which Keen calls about as close to a System 2 model as AI gets. He argues that
  many decisions inside software are not System 2 at all but quick judgment
  calls.
- **[02:09–03:29]** Using a customer support email as an example, Keen frames
  the work as three question types: whether it is a refund request (yes/no),
  which team should process it (pick one from a list), and how urgent it is (a
  score on a scale). He says a person skimming the email would answer these
  instantly, and that this is the kind of work Jev is built for.
- **[03:29–04:25]** Sending the email to an LLM and asking for structured JSON
  output mostly works, but Keen claims it does not come back with a reliable
  sense of how sure the model is, and that asking the model for its confidence
  would not necessarily match the real probabilities it used.
- **[04:25–05:55]** Jev takes two inputs — "state" (the data the decision is
  about, such as the email and recent customer charges) and the questions
  themselves — and returns all answers at once as probabilities rather than
  generating text token by token. Keen claims this is a big part of why it is
  much faster and cheaper than an LLM on these types of questions.
- **[06:51–09:23]** Keen contrasts training approaches: pre-training to predict
  the next token, post-training with reinforcement learning, RLHF where human
  raters pick preferred responses (which he says can teach a model to sound
  confident even when wrong), and RLVR with verifiable rewards such as math
  answers or passing unit tests. He says Jev is trained with RLCD,
  reinforcement learning for calibrated decisions, and notes TypeSafe has not
  published much about Jev's architecture.
- **[09:23–10:45]** Calibration means that when the model says there is an 80%
  probability, that is correct about 80% of the time; Keen illustrates this as a
  diagonal line on a probability-versus-correctness plot.
- **[10:45–12:41]** Probabilities can drive code through thresholds: above a
  high threshold the email goes straight to the refund queue, in a middle band
  a human is brought in, and below a low threshold nothing is done. Keen claims
  calibrated thresholds also tell you roughly how often the automatic path will
  be wrong, so higher-cost mistakes warrant higher thresholds. He adds that Jev
  can act as a guardrail, for example checking chatbot messages for jailbreak
  attempts, but notes limits: it only takes text in today, is not good at math
  or counting, and can be tricked by instructions hidden in the data it reads.
- **[13:05–14:22]** Keen argues System 1 and System 2 models work together
  rather than replacing each other: Jev makes the quick routing call, an LLM
  does the slower work of replying to the customer, and Jev classifies the
  response that comes back. He explains the name comes from William Stanley
  Jevons, whose 1865 observation that efficiency gains in steam engines led
  Britain to use more coal is known as Jevons paradox, and speculates that
  cheap judgment calls could spread to places like every row of a database or
  every line of a log file.

## Concepts

- System 1 versus System 2 thinking (Kahneman)
- Non-generative models that return probabilities over a supplied option list
- Structured output and the limits of LLM self-reported confidence
- RLHF, RLVR, and RLCD (reinforcement learning for calibrated decisions)
- Calibration: predicted probability versus observed frequency
- Probability thresholds and human-in-the-loop escalation bands
- AI guardrails and prompt injection via hidden instructions in data
- Composing fast classifiers with slower LLMs in a workflow

## Relevance to the book

This source is a useful counterweight to text-generation-centric framing in
Chapters 02 and 04: it describes a model class whose output is a probability
distribution over caller-supplied options rather than tokens, which is directly
relevant to routing, classification, and guardrail components inside an agentic
harness. The threshold discussion in Chapter 05 connects to evaluation and
context engineering, since calibrated probabilities let a harness decide when to
escalate to a human or to a slower model. Keen's RLCD/RLVR/RLHF comparison also
supports Chapter 02's treatment of post-training and the problem of models
sounding confident when wrong.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_YGgNBcIgI4s.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
