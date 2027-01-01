---
video_id: "K6ffYKrlPdU"
title: "AI Model Debugging: Find the First Divergence Across AI Accelerators"
channel: "IBM Technology"
speaker: "Kaoutar El Maghraoui"
published: 2026-11-15
url: "https://www.youtube.com/watch?v=K6ffYKrlPdU"
duration: "PT14M29S"
topics:
  - AI debugging
  - AI accelerators
  - numerical tolerances
  - compiler stack
  - regression testing
  - floating point
---

# AI Model Debugging: Find the First Divergence Across AI Accelerators

## One-sentence summary

Kaoutar El Maghraoui describes a localization-first debugging method for models
that produce different results on a new accelerator: run a validated reference
and the target on the same inputs, compare intermediate tensors at chosen
boundaries with operation-appropriate tolerances, and narrow the search to the
region between the last matching checkpoint and the first failing one before
attempting diagnosis.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–02:34]** Moving a model to a new accelerator changes more than the
  hardware: it also changes the compiler, runtime, and accelerator backend that
  translate and execute the model. She lays out the stack as model (operations,
  shapes), compiler (lowering, fusion), runtime (scheduling, buffering), and
  accelerator (precision, layout), and argues the problem can appear at any of
  these levels.
- **[02:34–03:39]** A numerical difference is not automatically a bug, because
  some variation is expected when precision or the order of floating-point
  operations changes. The job is to distinguish expected variation from an
  actual correctness problem, and she models the network as a sequence of
  computations (embedding, attention, normalization, logits) to reason about
  where a difference can enter.
- **[03:39–04:50]** A wrong final output may have started much earlier, with a
  small difference propagating and growing through later computations. She also
  warns that a crash can point to the wrong place, because on an asynchronous
  device an error may only be reported when the host synchronizes after the
  operation that caused it — so the final result alone is not enough to locate
  the problem.
- **[05:52–06:50]** Her approach is to localize first and diagnose second. The
  reference implementation must be one that has been validated to behave as
  expected (on a CPU, GPU, or another trusted system) rather than assumed
  correct because it is the reference; then the same input is run and
  intermediate tensors are saved at chosen boundaries such as layers or
  operators.
- **[06:50–08:23]** Running the same model on the new accelerator and comparing
  the same boundaries yields the "first observed divergence": the region between
  the last matching checkpoint and the first failing one. Later outputs are
  treated as suspect because their inputs have already started changing, and she
  stresses this does not prove the failing operation itself is broken — the
  cause could be its inputs, the compiler, or another part of the execution.
- **[08:53–09:59]** Agreement between tensors is judged with tolerances
  appropriate to the operation and precision: first shape and dtype, then
  numerical measures such as maximum absolute difference, relative error, and
  cosine similarity. She illustrates with a reference tensor of 1.00, 2.00,
  3.00 versus a target of 1.00, 2.01, 3.00, and argues there is no single
  tolerance that works for every model and every operation.
- **[10:40–12:26]** Once the suspect region is found, she turns the boundaries
  into a diagnosis procedure: compare the inputs to the operation, isolate the
  operation where divergence began, build a minimal test, inspect precision,
  layout, and lowering, then rerun and compare shapes, types, and values. For a
  normalization mismatch she suggests checking accumulation precision, reduction
  behavior, broadcasting, tensor layout, and how the compiler translated the
  operation.
- **[12:26–13:52]** After isolating and fixing the cause, she reruns to check
  whether the divergence disappears or moves, keeps the small reproducing test
  as a regression test usable in CI/CD so a future compiler or runtime change is
  caught early, and reruns the full model to confirm the fix works in the
  original execution. Her closing summary: the first observed divergence does
  not give the root cause, it tells you where to start looking.

## Concepts

- Localize before diagnose
- First observed divergence
- Validated reference execution
- Intermediate tensor checkpoints and boundaries
- Numerical tolerances (shape, dtype, max absolute difference, relative error, cosine similarity)
- Compiler, runtime, and accelerator backend stack
- Minimal reproducing test
- Regression tests in CI/CD

## Relevance to the book

This source supports Chapter 03 (running models) and Chapter 05 (evaluation and
context engineering) by giving a concrete procedure for cross-backend
correctness work: define a validated reference, compare intermediate outputs at
boundaries, and apply tolerances suited to the operation rather than demanding
bit-identical results. It also reinforces the book's evaluation theme that
"the output is different" is a symptom, not a diagnosis, and that a minimal
reproducing case converted into a regression test is the durable artifact of a
debugging session.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_K6ffYKrlPdU.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
