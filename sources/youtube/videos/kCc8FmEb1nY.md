---
video_id: "kCc8FmEb1nY"
title: "Let's build GPT: from scratch, in code, spelled out."
channel: "Andrej Karpathy"
speaker: null
published: 2023-01-17
url: "https://www.youtube.com/watch?v=kCc8FmEb1nY"
duration: "PT1H56M20S"
topics:
  - transformers
  - self-attention
  - GPT
  - language models
---

# Let's build GPT: from scratch, in code, spelled out.

## One-sentence summary

Karpathy builds a character-level, decoder-only transformer language model
from scratch on the tiny Shakespeare dataset, starting from a bigram model and
adding self-attention, multi-head attention, feed-forward layers, residual
connections, layer normalization, and dropout, then relates the result to how
ChatGPT is pretrained and fine-tuned.

## Key claims

These are the speaker's claims, taken from the timed automatic-caption
transcript, using the original English speech-recognition track. Loss values
are as stated in the video. They have not been checked by rerunning the code.

- **[05:52–06:47]** nanoGPT is a simple transformer training codebase of two
  files of about 300 lines each. He says it reproduces GPT-2 performance on
  OpenWebText for the smallest 124M model. The lecture writes this kind of
  code from scratch and trains it on tiny Shakespeare.
- **[16:44–17:36]** Each chunk of text contains training examples with
  contexts from one character up to the block size, which also prepares the
  model to generate from short contexts.
- **[22:19–28:47]** He starts with a bigram language model. Its initial loss
  is 4.87, above the roughly 4.17 expected for uniform predictions over the 65
  characters, so the initial predictions are not fully diffuse.
- **[39:00–42:08]** He moves training to the GPU when one is available and
  estimates train and validation loss by averaging over several batches, then
  packages the bigram model as a script.
- **[44:37–55:54]** He builds a causal average of previous tokens, first with
  loops, then with matrix multiplication by a triangular matrix, and then with
  softmax over masked affinities, which gives the same result.
- **[1:02:06–1:06:56]** In self-attention, each token emits a query, a key,
  and a value. Queries and keys are compared to produce data-dependent
  affinities, and future positions are masked so tokens cannot see ahead.
- **[1:16:48–1:17:42]** Attention is scaled by dividing by the square root of
  the head size, which keeps the variance of the affinities near 1 so the
  softmax is not too sharp at initialization.
- **[1:21:39–1:26:48]** A single attention head lowers the validation loss
  from about 2.5 to about 2.4. Multi-head attention runs several heads in
  parallel and concatenates them, and a per-token feed-forward layer brings
  the validation loss to 2.24.
- **[1:27:38–1:37:16]** Stacking blocks makes the network deep and harder to
  optimize. Residual connections and layer normalization help, and he uses the
  pre-norm arrangement, with layer norm applied before each sub-layer.
  Residual connections bring the validation loss to 2.08.
- **[1:38:09–1:41:42]** He adds dropout as regularization before scaling up,
  then trains a larger model with a block size of 256, an embedding size of
  384, six heads, and six layers. The validation loss falls from about 2.07 to
  1.48 after about 15 minutes on an A100, and the samples look like
  Shakespeare in form but are nonsensical.
- **[1:43:28–1:44:21]** The triangular mask makes this a decoder, which suits
  language modeling. The original Transformer paper used an encoder-decoder
  design because it was built for translation.
- **[1:48:56–1:52:57]** ChatGPT is trained in two stages. Pretraining on
  internet text produces a document completer, which he contrasts with his
  roughly 10M-parameter model and GPT-3's 175B parameters trained on 300B
  tokens. Fine-tuning then aligns the model to act as an assistant, starting
  with examples of questions and answers.
- **[1:55:26–1:55:54]** He notes that fine-tuning can be simple supervised
  fine-tuning or involve a reward model and PPO, as with ChatGPT.

## Concepts

- Decoder-only transformers
- Bigram language models
- Self-attention, queries, keys, and values
- Causal masking
- Scaled dot-product attention
- Multi-head attention and feed-forward layers
- Residual connections and pre-norm layer normalization
- Dropout
- Pretraining and fine-tuning

## Relevance to the book

The lecture builds the transformer architecture behind modern language models
and explains pretraining and fine-tuning, which is background for Chapter 02.
It is a teaching source rather than guidance on current agent tooling.

## Transcript

The full transcript is
[`transcripts/transcript_kCc8FmEb1nY.md`](transcripts/transcript_kCc8FmEb1nY.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes are in
[`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
