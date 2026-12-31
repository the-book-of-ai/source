---
video_id: "O4n1jtWzt30"
title: "New frontier AI models, TypeSafe’s Jev AI, & NASA’s IBM collab"
channel: "IBM Technology"
speaker: "Tim Hwang, David Zax, Kaoutar El Maghraoui, Gabe Goodhart, Martin Keen"
published: 2026-09-25
url: "https://www.youtube.com/watch?v=O4n1jtWzt30"
duration: "PT39M24S"
topics:
  - model efficiency
  - inference cost
  - structured prediction
  - calibration
  - foundation models
  - scientific ML
---

# New frontier AI models, TypeSafe’s Jev AI, & NASA’s IBM collab

## One-sentence summary

The Mixture of Experts panel argues that this wave of frontier model releases is
defined less by raw intelligence than by efficiency — cheaper tokens, tighter
hardware-software co-design, and purpose-built models like TypeSafe's Jev that
emit calibrated structured decisions instead of prose — while noting that
compute economics and calibration claims remain largely unverified.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:39–02:48]** Martin Keen argues the week's releases (including Claude
  Opus 5.5 and GPT-6 Sol) share an efficiency theme: smaller models that do
  nearly as much as the largest frontier models at much lower token cost, with
  Opus 5.5 described as comparable to the larger Fable 5.1.
- **[03:49–04:35]** Kaoutar El Maghraoui says model names matter less now and
  that competition is shifting "from model intelligence to system intelligence,"
  where the model is one component inside an agent with memory, tools, a
  browser, code execution, and enterprise system access.
- **[06:48–08:38]** Gabe Goodhart distinguishes token efficiency from compute
  efficiency, noting that model size and inference compute requirements are not
  disclosed, and raises the concern that low prices may reflect venture
  subsidization that could reverse once firms go public.
- **[09:53–10:50]** El Maghraoui argues model architecture, inference software,
  and accelerator design are converging around efficiency — quantization, KV
  cache management, speculative decoding, better batching, and specialized data
  flow accelerators — and that these now determine whether a product is
  deployable at all.
- **[12:27–13:45]** David Zax describes TypeSafe's Jev as a "fit for purpose"
  model that outputs typed values directly rather than generating prose that
  must be parsed into decisions, claiming frontier-level judgment at far lower
  cost; the company's "System One" framing is attributed to Kahneman's
  fast/slow thinking.
- **[14:18–15:43]** El Maghraoui argues Jev's efficiency comes from changing
  the workload — replacing the sequential token-by-token decode loop with
  parallel structured decisions and probabilities, which suits GPUs — but she
  cautions that correctness and calibration claims need scrutiny, especially
  under changing data.
- **[25:21–27:10]** Keen says Jev is trained with "reinforcement learning for
  calibrated decisions" rather than RLHF or RLVR, and notes that its benchmarks
  show agreement with top frontier models rather than validation against
  real-world sources of truth, since the model returns only a number with no
  supporting reasoning.
- **[29:48–31:03]** Tim Hwang and Zax discuss the IBM–NASA lunar foundation
  model as computer vision applied to lunar surface imagery, with Zax noting
  that crater counts act as a clock for the solar system and can inform
  estimates about the age of Mars and other bodies.

## Concepts

- Token efficiency versus compute efficiency
- System intelligence and agentic composition
- Hardware-software co-design for inference
- Structured/typed prediction versus free-form generation
- Calibration and confidence scores versus probabilities
- Reinforcement learning for calibrated decisions
- Zero-shot classification with LLMs
- Domain foundation models and multimodal vector representations

## Relevance to the book

This episode supplies framing for Chapter 02 and Chapter 03 on how model
economics and inference hardware shape what is deployable, and for Chapter 04
and Chapter 05 on agents as systems rather than single models. The Jev
discussion is a concrete case study in output-format design — typed decisions
instead of prose — and in the evaluation problem of trusting confidence scores
without ground-truth validation. The IBM–NASA lunar model illustrates
fine-tuning a foundation model for a non-chat domain and the data-engineering
work that precedes it.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_O4n1jtWzt30.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
