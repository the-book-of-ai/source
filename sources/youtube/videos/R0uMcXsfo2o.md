---
video_id: "R0uMcXsfo2o"
title: "The physics behind diffusion models"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2025-08-18
url: "https://www.youtube.com/watch?v=R0uMcXsfo2o"
duration: "PT20M27S"
topics:
  - diffusion models
  - stochastic differential equations
  - score functions
  - sampling
  - image generation
---

# The physics behind diffusion models

## One-sentence summary

Julia Turc explains diffusion models through non-equilibrium thermodynamics,
from forward noising and score estimation to reverse SDEs and faster ODE
samplers.

## Key claims

These are the speaker's claims, taken from the timed transcript. She says
she mostly covered Yang Song's work.
- **[00:00–02:53]** A 2015 connection between machine learning and
  non-equilibrium thermodynamics led to diffusion models. She frames data as
  a probability landscape where generation means navigating toward peaks,
  and argues that what is needed is a compass giving local direction rather
  than a complete map.
- **[02:53–05:47]** Following local nudges gradually reveals the landscape,
  which is a time-variant probability distribution. Physics supplies
  time-dependent fields through diffusion. Placing particles near real
  images and letting them diffuse spreads the hills, giving a far-away point
  a gradient to follow.
- **[05:47–08:03]** Forward diffusion paths from data to noise provide
  training instances; a single point from a path is chosen so the model
  learns general directions rather than memorizing paths. She recalls
  Brownian motion, Einstein's 1905 theory, and Wiener's 1923 mathematical
  model, in which a particle's position at time t is Gaussian with variance
  t.
- **[08:03–12:42]** She builds the forward stochastic differential equation
  from distance equals speed times time, adding a position- and
  time-dependent velocity and Brownian noise, giving a drift term and a
  diffusion term. DDPM's drift pulls particles toward the origin so training
  paths cover the space that inference starts from, and the noise schedule
  beta controls how fast noise is added.
- **[13:06–15:49]** The trained model acts as a local compass, outputting
  the gradient of the log probability landscape. Naive gradient ascent would
  seek the single best solution, but generation needs sampling proportional
  to probability. Anderson's 1982 reverse SDE provides a principled way to
  follow the compass backward.
- **[16:14–19:18]** Training needs only one randomly chosen point on a
  forward path, computed in closed form, while inference must simulate the
  whole reverse path with a numerical sampler. Stochastic paths are jittery,
  so large steps approximate them poorly. An ODE without the diffusion term
  transports probability the same way and can need only a few dozen steps
  instead of a thousand, which she calls a 20x speedup; Stable Diffusion 3
  leans on ODE samplers.
- **[19:18–20:27]** She notes diffusion perspectives are still converging
  and that the equations assume continuous space, leaving discrete language
  for later.

## Concepts

- Probability landscapes
- Forward diffusion and noising
- Wiener process and Brownian motion
- Forward SDE, drift, and diffusion terms
- Noise schedules
- Score functions
- Reverse SDE
- ODE samplers

## Relevance to the book

This source explains the mathematics behind image diffusion models and why
ODE samplers are faster, background for the model landscape in Chapter 02.

## Transcript

The full transcript is
[`transcripts/transcript_R0uMcXsfo2o.md`](transcripts/transcript_R0uMcXsfo2o.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
