---
video_id: "SFi9KsnidNc"
title: "Transformers & Diffusion LLMs: What's the connection?"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2025-11-06
url: "https://www.youtube.com/watch?v=SFi9KsnidNc"
duration: "PT24M55S"
topics:
  - Transformers
  - diffusion LLMs
  - BERT
  - masked language modeling
  - autoregressive models
---

# Transformers & Diffusion LLMs: What's the connection?

## One-sentence summary

Julia Turc argues that asking how diffusion LLMs differ from Transformers is
a false dichotomy, and traces how the Transformer encoder and decoder gave
rise to GPT-style autoregressive models, BERT, and masked diffusion LLMs
such as LLaDA.

## Key claims

These are the speaker's claims, taken from the timed transcript.
- **[00:31–01:27]** Diffusion LLMs start from gibberish and refine a whole
  response, unlike autoregressive models such as GPT that emit one token at
  a time. She says Transformers actually power diffusion LLMs, so the
  contrast is a false dichotomy.
- **[01:27–03:17]** A model architecture prunes the intractable set of all
  neuron connections to balance cost and expressivity. The Transformer,
  introduced by Google researchers in 2017, was originally built for machine
  translation rather than general language modeling.
- **[03:17–06:04]** Translation is a general sequence-to-sequence task whose
  core challenge is alignment, since words do not line up one-to-one across
  languages. Attention, which weights source words, predates the Transformer
  by three years; the Transformer made it the main building block.
- **[06:50–10:04]** The encoder uses full self-attention to turn independent
  token embeddings into contextual ones. The decoder generates one word at a
  time within a fixed context window, using causal attention over its own
  history and cross-attention to the source.
- **[10:34–12:47]** The encoder and decoder are similar enough that one can
  be dropped. In 2018 OpenAI's first GPT kept the decoder and split training
  into pre-training and fine-tuning, using next-token prediction as an
  artificial but useful task on free-form text.
- **[13:12–15:59]** During GPT training every next-token prediction can be
  computed in parallel, but the history always comes from the training data
  rather than the model's own predictions. At inference the model must
  ingest its own outputs, so one bad token can derail a response.
  Fine-tuning on prompt-response pairs induces conversational behavior.
- **[15:59–18:50]** Text classification uses the encoder, where next-word
  prediction fails because tokens can see the future. BERT, published by
  Google in 2018, pre-trains the encoder by predicting masked tokens, then
  discards the prediction layers and fine-tunes on labeled pairs using a
  classification token.
- **[18:50–21:49]** She focuses on masked diffusion, which she says is
  easier to understand and implement, and walks through LLaDA. At inference
  the response starts fully masked and is revealed over several steps
  according to a noise schedule, with tens or low hundreds of steps in
  practice.
- **[21:49–24:32]** LLaDA trains by picking a random noise level and masking
  that share of tokens, so each step predicts only some tokens, whereas GPT
  predicts every next token in one pass. Fine-tuning is similar but never
  masks the prompt. She concludes that diffusion LLMs extend BERT's masking
  with random noise levels to create a new text-generation paradigm.

## Concepts

- Transformer encoder and decoder
- Self-attention and cross-attention
- Decoder-only GPT models
- Teacher forcing and exposure mismatch
- BERT masked token prediction
- Masked diffusion and LLaDA
- Noise schedules

## Relevance to the book

This source connects the Transformer lineage to diffusion-based text
generation, background for the model landscape in Chapter 02.

## Transcript

The full transcript is
[`transcripts/transcript_SFi9KsnidNc.md`](transcripts/transcript_SFi9KsnidNc.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
