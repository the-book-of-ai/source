---
video_id: "3mFNpeJQjmw"
title: "The physics behind Flow Matching models"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2026-04-12
url: "https://www.youtube.com/watch?v=3mFNpeJQjmw"
duration: "PT24M2S"
topics:
  - flow matching
  - diffusion models
  - generative models
  - optimal transport
  - image generation
---

# The physics behind Flow Matching models

## One-sentence summary

Julia Turc explains Flow Matching as learning a velocity field that
transports noise into data, and unpacks why its seemingly arbitrary training
choices, such as straight paths and constant velocity labels, work.

## Key claims

These are the speaker's claims, taken from the timed transcript. Statements
about which models use Flow Matching are hers.
- **[00:00–00:56]** She says Flow Matching is used by most open-source image
  and video models, including FLUX and Stable Diffusion 3, and can turn
  noise into an image in two or three steps instead of 10 to 20. It has been
  proven mathematically equivalent to diffusion.
- **[00:56–03:06]** Generative modeling aims to learn the data density.
  Because it is too complex to learn in one go, Flow Matching and diffusion
  start from a simple source density and evolve it over a fictitious time
  from 0 to 1 toward the data.
- **[03:06–06:46]** Probability mass is conserved like charge or water, so
  the continuity equation ties the change in density to a time-variant
  velocity field. If a model learns that field, samples can be pushed from
  noise to data along it.
- **[06:46–08:59]** Earlier flow methods such as Continuous Normalizing Flow
  trained by simulating a full reverse journey per step to maximize
  likelihood, which was expensive. Flow Matching instead supplies supervised
  velocity labels and trains with mean squared error using one model call
  per step.
- **[09:26–13:09]** Each training step pairs a data point with an
  independent noise sample and teaches transport toward a Gaussian around
  that point. The key result is that learning these conditional velocity
  fields induces the unconditional, marginal field needed at inference.
- **[13:09–16:12]** Optimal transport between Gaussians is an affine map,
  and a 1997 result gives linear interpolation between endpoints as the
  optimal path, which with sigma set to zero is the straight line used in
  practice.
- **[16:12–18:27]** The constant label x1 minus x0 comes from the optimal
  paths. The full conditional field is time-dependent, but along those paths
  a particle's velocity stays constant.
- **[18:27–20:48]** Intersecting training paths give conflicting labels at
  the same point. The MSE loss makes the model learn their weighted average,
  which is the marginal field, and this averaging produces curved paths.
- **[20:48–23:59]** Sampling integrates the learned field, usually with
  Euler steps, and fewer steps suffice when paths are straighter. Rectified
  Flow retrains on pairs matched by the trained model, a step called reflow,
  to straighten paths, potentially down to a single step.

## Concepts

- Probability density transport
- Continuity equation
- Velocity fields
- Conditional versus marginal velocity fields
- Optimal transport
- Mean squared error and conflicting labels
- ODE sampling and Euler steps
- Rectified Flow and reflow

## Relevance to the book

This source explains the generative method behind many image and video
models and the speed gains from straighter sampling paths, background for
the model landscape in Chapter 02.

## Transcript

The full transcript is
[`transcripts/transcript_3mFNpeJQjmw.md`](transcripts/transcript_3mFNpeJQjmw.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
