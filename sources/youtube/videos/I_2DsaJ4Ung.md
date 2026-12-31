---
video_id: "I_2DsaJ4Ung"
title: "Discover How LLMs Work by Dissecting Llama"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2025-01-28
url: "https://www.youtube.com/watch?v=I_2DsaJ4Ung"
duration: "PT9M53S"
topics:
  - LLM basics
  - Llama
  - tokenization
  - embeddings
  - logits
  - text generation
---

# Discover How LLMs Work by Dissecting Llama

## One-sentence summary

Julia Turc explains LLMs as functions with learned weights, then inspects
Llama 3.2 1B Instruct in a notebook and modifies its logits so it writes a
haiku without the letter e.

## Key claims

These are the speaker's claims, taken from the timed transcript.
- **[00:02–02:27]** She frames an AI model as a function f of input x and
  weights w producing output y, where f is the architecture and w are
  learned parameters, and notes the word model is used ambiguously. Models
  are stacks of layers, and the resulting graph resembles early drawings of
  neurons, hence neural networks.
- **[02:27–04:03]** LLMs operate on text and generate one word at a time,
  feeding each prediction back as input until an end token. Llama names
  encode the family, release, parameter count, and specialization such as
  instruct.
- **[04:03–05:40]** In Colab she loads Llama 3.2 1B Instruct with the
  Transformers pipeline. The model has an embedding layer, 16 decoder layers
  based on the Transformer, and a final linear layer.
- **[05:40–07:18]** The tokenizer splits text into tokens and maps them
  deterministically to vocabulary indices, and the embedder maps indices to
  vectors in which similar words cluster. The final layer produces logits
  that are normalized into probabilities, and sampling from that
  distribution is why LLMs rarely give the same answer twice.
- **[07:18–09:46]** Prompting the model to write a haiku without the letter
  e fails. She adds a custom logits processor that sets the logits of tokens
  containing e to minus infinity, which also blocked the end token and
  caused runaway generation until fixed, after which the model produced an
  e-free haiku.

## Concepts

- Models as functions with learned weights
- Autoregressive generation
- Tokenization and vocabularies
- Embeddings
- Logits and sampling
- Logits processors

## Relevance to the book

This source gives a hands-on introduction to how an open LLM turns text into
tokens and back, relevant to understanding and running models in Chapters 02
and 03.

## Transcript

The full transcript is
[`transcripts/transcript_I_2DsaJ4Ung.md`](transcripts/transcript_I_2DsaJ4Ung.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
