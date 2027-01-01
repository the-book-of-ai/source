---
video_id: "MqjvfJTCuqw"
title: "But what exactly are world models?"
channel: "Julia Turc"
speaker: "Julia Turc; TJ Galda"
published: 2026-05-23
url: "https://www.youtube.com/watch?v=MqjvfJTCuqw"
duration: "PT28M50S"
topics:
  - world models
  - video generation
  - JEPA
  - autonomous vehicles
  - model-based reinforcement learning
  - planning
---

# But what exactly are world models?

## One-sentence summary

Julia Turc defines a world model as a system that predicts how an action
changes the state of the world, contrasts generative models such as NVIDIA
Cosmos with predictive ones such as V-JEPA, and surveys uses from synthetic
data to planning.

## Key claims

These are the speaker's claims, taken from the timed transcript, including
clips from TJ Galda of NVIDIA. Product details, prices, and benchmark
figures are as stated in the video.
- **[00:14–01:12]** She contrasts glitches in Google's Veo 3 video
  generation with Google's Genie world model and asks what world models are,
  how they are built, and what they are used for.
- **[01:12–03:15]** The idea goes back to Kenneth Craik in 1943, who
  suggested the mind holds a small-scale model of reality, and a 2018 paper
  titled World Models applied it to a Doom-like game. In the strict sense a
  world model takes the current state and a hypothetical action and predicts
  the resulting future state.
- **[03:15–05:10]** Inputs are widely agreed, such as a dashcam view plus an
  action like turning left, but outputs split into generative models that
  produce human-readable video and predictive, non-generative models. She
  notes that only Cosmos Predict, among NVIDIA's Cosmos Predict, Transfer,
  and Reason, meets the strict definition.
- **[05:10–07:48]** Cosmos Predict is mostly a standard video diffusion
  model: a stack of Diffusion Transformers, the Wan 2.1 VAE encoder and
  decoder, and a flow-matching objective, refining noisy future-frame
  latents.
- **[07:48–09:43]** The main difference from general video generators is
  data. Galda says Cosmos was pretrained on over 20 million hours of
  curated, physics-first data. Cosmos Predict also uses Cosmos Reason as its
  text encoder, which she says distinguishes order-sensitive descriptions
  such as an egg cracking after being dropped.
- **[09:43–13:49]** Yann LeCun argues world models should capture high-level
  patterns rather than pixels. V-JEPA is a self-supervised video encoder
  trained to recover masked regions in embedding space, avoiding collapse
  with a slow-moving target encoder, and V-JEPA 2AC adds an
  action-conditioned predictor. She contrasts this embedding-space loss with
  diffusion models, whose loss is ultimately defined at the pixel level.
- **[13:49–17:35]** Galda says companies adopt world models mainly because
  real data is hard to collect, especially for new robots. Wayve's GAIA
  models augment dashcam footage with changes such as time of day or new
  obstacles, and Waymo uses a fine-tuned Genie and also generates lidar
  data. Synthetic data generation is offline and decoupled from deployment.
- **[17:35–21:26]** Genie creates interactive worlds from a text prompt that
  stay mostly consistent for about a minute. She notes it requires the
  $250-a-month Google AI Ultra plan and that Google describes consistency as
  emergent rather than based on 3D outputs. World Labs' Marble instead
  outputs Gaussian splats, separating geometry from appearance.
- **[21:26–25:04]** In model-based reinforcement learning an agent trains
  inside a world model. The 2018 World Models agent learned VizDoom while
  its policy trained only inside the learned model; Dreamer reached a
  diamond in Minecraft, and World Gymnast trained a manipulation robot
  entirely inside a world model.
- **[25:04–27:30]** At inference time, planning methods such as model
  predictive control use a world model to simulate candidate actions,
  execute only the first action, and replan, as in MuZero. V-JEPA AC follows
  this principle and judges branches against sub-goal images rather than
  rewards.
- **[27:30–28:25]** World models need not be visual. Meta's Code World Model
  treats a repository or terminal as the world and actions such as pull
  requests as inputs, predicting resulting state, which could be faster than
  running a full test suite.

## Concepts

- World models: state, action, next state
- Generative versus predictive world models
- NVIDIA Cosmos
- V-JEPA and embedding-space prediction
- Synthetic data for autonomous driving and robotics
- Interactive world generation and Gaussian splats
- Model-based reinforcement learning
- Model predictive control

## Relevance to the book

This source clarifies a widely used term and shows how simulated
environments can train and guide agents, relevant to agent training and
evaluation in Chapters 04 and 05.

## Transcript

The full transcript is
[`transcripts/transcript_MqjvfJTCuqw.md`](transcripts/transcript_MqjvfJTCuqw.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
