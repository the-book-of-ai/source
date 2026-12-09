---
video_id: "BGDd26FiOm4"
title: "Meet Jev: The Schema-Safe AI Built to Make Decisions"
channel: "Kai"
speaker: null
published: 2026-09-19
url: "https://www.youtube.com/watch?v=BGDd26FiOm4"
duration: "PT14M33S"
topics:
  - decision models
  - agents and tool calling
  - inference cost
  - evaluation
---

# Meet Jev: The Schema-Safe AI Built to Make Decisions

## One-sentence summary

Kai argues that Typesafe's Jev — a frontier model that returns typed decisions and probabilities instead of generating text — is genuinely fast and cheap for routing, ranking and tool-choice decisions, but its headline speed compares it with the wrong opponent, its accuracy is only frontier-comparable, and a guaranteed-valid schema still cannot guarantee a correct answer.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:50–01:40]** Typesafe AI left two years of stealth on September 15 with Jev, a model that structurally produces zero output tokens; it comes from Diego Almeida (co-creator of ChatGPT, RLHF work at OpenAI) and the company raised $40 million in seed funding.
- **[01:40–02:28]** Pricing is $42 per billion input tokens with output free (there is none); calls return a decision and probability in 70–500 ms, mostly near 100 ms, via three question types: choice (one of up to 255 options, full distribution), score (2–10 ordered levels) and Bernoulli (probability a statement is true).
- **[03:11–04:06]** Reported early uses include a production security pipeline over 5x cheaper than the small model it replaced, a Claude Code plug-in that cut one session from ~1 million to 86,000 tokens, 777 judgments over 37 documents in under 0.7 seconds for about a quarter of a cent, and a chatbot with no language model where Jev picks the tool and argument in ~300 ms.
- **[04:06–05:43]** The widely quoted 193.6x speed figure compares Jev with non-reasoning frontier models run from a US West Coast laptop on Typesafe's own workflows, with possible bias acknowledged; on accuracy Jev agrees with the reference 67.8% of the time vs 67.9% (GPT-5.6 Terra) and 74.1% (GPT-5.6 Soul), and on invoice processing 61.8% vs Soul's 79.1% — against reference answers that are themselves averages of two other frontier models, not ground truth.
- **[05:43–06:57]** The speed comes from evaluating all questions in parallel against the context and returning the softmax distribution an LLM normally discards, trained with reinforcement learning for calibrated decisions (RLCD); the speaker relays Almeida's argument that schema-constrained LLM output merely masks invalid tokens rather than fixing the underlying confusion.
- **[06:57–08:02]** A weekend clone wrapping Qwen 3.5 4B on a used RTX 3090 and reading logits directly answered in 1.023 s vs 5.332 s for writing JSON (5.21x), showing the trick is reproducible — but on MMLU-Pro the clone (Qwen 3.6 35B) scored 58.8% vs Jev's 82.9%, so the paid product is the two years of calibration training, not the architecture.
- **[08:02–09:50]** Typesafe's own "jaggedness" page lists nine weaknesses: unreliable counting, dates read as text, hex/RGB/binary degradation, distractors in large state, double negatives, and negated statements whose probabilities do not sum to one; confidence is a distribution-concentration statistic, not a probability of being right.
- **[09:50–11:26]** A reviewer offered only billing/technical/sales categories for cafeteria closing times and Jev validly but nonsensically picked "sales" at 0.31 confidence; a buried fake system override in a ticket did not move its classification, while in solver-checked poker spots it matched the top action 63% of the time and shoved where the solver checks 100%.
- **[11:58–13:31]** Where it wins — routing, ranking, guardrails, tool choice — the arithmetic is $42 total for a million calls at 1,000 input tokens each, invoking the Jevons effect (cheaper decisions create more decisions); it is a poor fit for a single fixed offline decision, where a locally trained classifier keeps data in-house and works without internet.

## Concepts

- Decision models vs text generation
- Typed outputs: choice, score, Bernoulli questions
- Softmax/logit distributions as the product
- Calibrated probability vs confidence
- Schema validity vs answer correctness
- Jevons paradox for cheap decisions

## Relevance to the book

Supports Chapter 04's treatment of tool selection, routing and guardrails in agent harnesses, and Chapter 02's evaluation discussion — reference answers built from other models, and speed claims measured against the wrong baseline. Pricing, rate limits and scores are the speaker's as of 2026-09-19 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_BGDd26FiOm4.md`](transcripts/transcript_BGDd26FiOm4.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
