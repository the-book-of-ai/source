---
video_id: "zduSFxRajkE"
title: "Let's build the GPT Tokenizer"
channel: "Andrej Karpathy"
speaker: null
published: 2024-02-20
url: "https://www.youtube.com/watch?v=zduSFxRajkE"
duration: "PT2H13M34S"
topics:
  - tokenization
  - byte pair encoding
  - large language models
---

# Let's build the GPT Tokenizer

## One-sentence summary

Karpathy builds a byte pair encoding tokenizer from scratch, compares it with
GPT-2, GPT-4, tiktoken, and SentencePiece, and traces several odd LLM
behaviors, such as weak spelling, trailing-whitespace warnings, and
"SolidGoldMagikarp", back to tokenization.

## Key claims

These are the speaker's claims, taken from the timed automatic-caption
transcript. Vocabulary sizes and token counts are as stated in the video.
They have not been checked against the papers or libraries he shows.

- **[00:02–04:03]** The earlier "Let's build GPT" video used a character-level
  tokenizer with 65 characters, while production models use chunk-level
  tokens, often from byte pair encoding. He cites the GPT-2 paper's
  vocabulary of 50,257 tokens and says much LLM oddness traces back to
  tokenization.
- **[05:39–14:35]** In tiktokenizer, the same word can split differently
  depending on a leading space or capitalization, numbers split arbitrarily,
  and Korean text uses more tokens than English. GPT-2 made each indentation
  space in Python its own token, while the GPT-4 tokenizer groups runs of
  spaces, and the same sample fell from 300 tokens to 185.
- **[14:35–22:39]** Python strings are sequences of Unicode code points, about
  150,000 characters at the time. He rejects using code points directly
  because the vocabulary is large and the standard keeps changing, and
  rejects raw UTF-8 bytes because a 256-symbol vocabulary makes sequences
  very long. He mentions a paper on tokenization-free models but says it has
  not been proven out widely.
- **[23:27–38:46]** Byte pair encoding repeatedly finds the most frequent
  adjacent pair and replaces it with a new token, trading a larger vocabulary
  for shorter sequences. He implements it on the UTF-8 bytes of a blog
  paragraph, and 20 merges on a larger text gave a compression ratio of about
  1.27. He stresses that the tokenizer is a separate preprocessing stage with
  its own training set.
- **[42:00–57:19]** He implements decoding from tokens to strings and encoding
  from strings to tokens, and checks that encoding then decoding returns the
  original text on training and unseen text.
- **[57:19–1:11:13]** GPT-2 does not apply BPE naively. A regex splits text so
  that merges do not cross categories such as letters, numbers, and
  punctuation. He notes that GPT-2's spaces stayed unmerged, that its
  tokenizer training code was never released, and that released code is
  inference only.
- **[1:11:13–1:18:32]** The GPT-4 regex in tiktoken matches contractions
  case-insensitively and limits number merges to at most three digits, and
  the vocabulary grew from about 50K to about 100K. He walks through GPT-2's
  encoder.py and says it is algorithmically the same as his implementation.
- **[1:18:32–1:25:01]** GPT-2's 50,257 tokens are 256 bytes, 50,000 merges,
  and one special token, endoftext, which separates documents. Adding special
  tokens requires resizing the embedding table and the final output layer.
- **[1:25:01–1:28:14]** He points to his minbpe repository and its exercise
  progression for writing a GPT-4 tokenizer, and compares GPT-4's merges with
  merges trained on a Wikipedia page.
- **[1:28:14–1:42:49]** SentencePiece, used by Llama and Mistral, runs BPE on
  Unicode code points and falls back to bytes for rare ones, and Llama 2 adds
  a dummy prefix space. He finds tiktoken cleaner and SentencePiece poorly
  documented and easy to misconfigure.
- **[1:42:49–1:49:59]** Vocabulary size affects the embedding table and the
  output layer, and very large vocabularies can leave tokens undertrained or
  pack too much into one token. He says production sizes are usually in the
  high tens of thousands or around 100,000. He also describes adding tokens
  when fine-tuning, gist tokens for prompt compression, and tokenizing
  images, video, and audio.
- **[1:51:35–2:10:11]** Returning to the opening list, he links poor spelling
  to long tokens, weaker non-English performance to token bloat, arithmetic
  trouble to arbitrary number splits, and GPT-2's weak Python handling to
  spaces. He also shows GPT-4 failing to print the literal endoftext string,
  explains the trailing-whitespace warning as a partial token, and attributes
  "SolidGoldMagikarp" behavior to tokens learned by the tokenizer but
  apparently never seen in model training. He notes YAML used 99 tokens
  where the same data in JSON used 116.
- **[2:10:11–2:12:35]** He recommends reusing the GPT-4 vocabulary with
  tiktoken when possible. If a vocabulary must be trained, he suggests
  SentencePiece BPE with care, or waiting for minbpe to become efficient.

## Concepts

- Character-level versus chunk-level tokenization
- Unicode code points and UTF-8
- Byte pair encoding and merge order
- Regex pre-splitting in GPT-2 and GPT-4
- Special tokens
- tiktoken, minbpe, and SentencePiece
- Vocabulary size trade-offs
- Partial and untrained tokens

## Relevance to the book

Tokenization determines how much text fits in a context window and how token
counts translate into cost, which connects to the context-window and token
economics discussion in Chapter 02. The video also explains failure modes,
such as spelling and counting errors, that matter when evaluating model
output.

## Transcript

The full transcript is
[`transcripts/transcript_zduSFxRajkE.md`](transcripts/transcript_zduSFxRajkE.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes are in
[`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
