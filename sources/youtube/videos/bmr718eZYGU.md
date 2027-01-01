---
video_id: "bmr718eZYGU"
title: "Text diffusion: A new paradigm for LLMs"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2025-10-06
url: "https://www.youtube.com/watch?v=bmr718eZYGU"
duration: "PT24M16S"
topics:
  - text diffusion
  - diffusion LLMs
  - Markov chains
  - masked language modeling
  - LLaDA
---

# Text diffusion: A new paradigm for LLMs

## One-sentence summary

Julia Turc explains how diffusion, a continuous physical process, is adapted
to discrete language tokens, comparing latent-space approaches with the
discrete token diffusion used by masked models such as LLaDA.

## Key claims

These are the speaker's claims, taken from the timed transcript. Speed and
benchmark figures are as she reports them.
- **[00:00–02:04]** Unlike autoregressive models that generate left to right
  one token at a time, diffusion models draft a whole response and revise it
  over several steps. She names Gemini Diffusion, Mercury Coder, and Seed
  Diffusion as examples and notes that diffusion models also generate
  sequentially, differing mainly in output granularity.
- **[02:04–06:30]** She says the jury is still out on text diffusion but
  lists promises: faster inference, since fewer refinement steps are needed
  if tokens are generated in parallel; higher quality, by revising the whole
  response and avoiding exposure bias; and flexible prompting for tasks such
  as filling missing spans or refactoring code. She cites Inception Labs'
  claim of building its own inference engine for parallel generation.
- **[06:30–09:40]** Data can be seen as a probability landscape. Image
  diffusion generates training data by letting particles diffuse away from
  real images, then reverses the process at inference to climb back toward
  real data.
- **[09:40–12:18]** One option diffuses a compressed latent of the whole
  sequence and decodes it autoregressively, a hybrid of diffusion and
  autoregression. Diffusing individual token embeddings avoids that decoder,
  but rounding denoised embeddings back to tokens is unreliable, which she
  says is why that approach never took off.
- **[12:18–14:36]** State-of-the-art models diffuse tokens directly, with
  vocabulary items on the data axes. Neighboring texts differ in one token,
  so the discrete landscape still has locality, and Markov chains replace
  differential equations.
- **[14:36–18:19]** A Markov chain's next state depends only on the previous
  one, described by a time-dependent transition matrix. A matrix over all
  possible texts is intractable, and even per-token transitions are large;
  D3PM's character-level models were limited in quality. Practical choices
  replace a token with a random token or, more commonly, with a mask.
- **[18:19–21:29]** Conditioning on the original text gives a closed-form
  reverse transition that serves as a training label, turning the reverse
  process into supervised learning. In LLaDA, pre-training masks part of a
  text at a randomly chosen noise level; she cites a paper finding diffusion
  models need 16 times the training compute for the same validation loss,
  and notes BERT resembles a single-step diffusion model with a fixed 15%
  mask rate.
- **[21:29–24:12]** The prompt is never masked. Sampling starts fully masked
  and reveals tokens over iterations, remasking a subset between steps
  because the model cannot swap one regular token for another. She says
  Mercury Coder performs on par with GPT-4o-mini at almost 10 times the
  speed and does well on fill-in-the-middle tasks, while Seed Diffusion
  comes close to Qwen 2.5. Image diffusion learns a local gradient, while
  discrete text diffusion must learn the landscape directly.

## Concepts

- Autoregressive versus diffusion generation
- Probability landscapes and forward/reverse diffusion
- Latent-space text diffusion and rounding
- Discrete diffusion over tokens
- Markov chains and transition matrices
- D3PM
- Masking and remasking in LLaDA

## Relevance to the book

This source explains an alternative to left-to-right generation and its
speed and training-cost trade-offs, relevant to the model landscape in
Chapter 02.

## Transcript

The full transcript is
[`transcripts/transcript_bmr718eZYGU.md`](transcripts/transcript_bmr718eZYGU.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
