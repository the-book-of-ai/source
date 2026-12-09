---
video_id: "SIVmsGkLCDU"
title: "Why AI Loves Em Dashes"
channel: "Kai"
speaker: null
published: 2026-08-15
url: "https://www.youtube.com/watch?v=SIVmsGkLCDU"
duration: "PT13M28S"
topics:
  - training data
  - rlhf
  - model behavior
  - writing
  - tokenization
---

# Why AI Loves Em Dashes

## One-sentence summary

Kai argues AI's em-dash habit is best explained not by token efficiency or rater demographics but by a 2022–2024 shift toward older print books whose punctuation was far heavier, after which RLHF's preference for polished prose, single-pass generation without self-editing, synthetic-data feedback, and human imitation keep reinforcing it.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–01:15]** The speaker says he absorbed the habit himself from working with AI tools, writing three em dashes in 25 words until a colleague asked whether AI had written the sentence.
- **[01:15–02:36]** A measurement he cites puts the modern human baseline at about 0.25–0.275% of words, Moby Dick at 1,712 em dashes or 0.79%, GPT-4o below the human baseline, Gemini at roughly twice it, and Claude Opus at nearly 12 per 1,000 words, about 4.5 times the modern human rate.
- **[02:36–03:42]** The wide scatter across models is presented as the key clue: a shared training corpus alone would make model rates cluster, so lab-specific post-training must also be pulling them apart.
- **[03:42–05:05]** Tokenizer checks undercut the efficiency theory: an em dash saves at most one token against the wordiest alternative and zero against a comma in real sentences, which cannot explain a roughly 10x jump from GPT-3.5 to GPT-4o, though a tiny efficiency reward may help the habit persist.
- **[05:05–06:57]** Three other theories are rejected: merely mirroring English would yield the human baseline; Nigerian English data reportedly showed em dashes at 0.0022% of words, below the global baseline; and Medium auto-converting hyphens would teach hyphen-like use, not parenthetical clause connectors.
- **[06:57–08:34]** The favored explanation is timing: GPT-3.5 in late 2022 did not overuse em dashes, GPT-4o in 2024 used roughly 10 times more, and other labs developed the habit in the same window as they expanded into physical print books, with Anthropic's process dated by court filings to early 2024 and em-dash use in English peaking around 1860.
- **[08:34–09:41]** Once baked into pre-training as a marker of polished, authoritative prose, the habit is amplified because RLHF raters reward text that reads as carefully edited.
- **[09:41–10:29]** Models generate in a single pass with no revision stage to notice accumulation, and newer models trained partly on older models' output inherit and amplify the quirk, an early form of what researchers call model collapse.
- **[10:29–11:42]** Humans are also catching it: a study he cites found em-dash use in scientific abstracts more than doubled between 2021 and 2025, even as writers begin avoiding the mark to escape AI-detection suspicion.
- **[11:42–13:03]** Sam Altman's late-2025 announcement that ChatGPT would respect instructions to avoid em dashes, followed by screenshots of ChatGPT using one while apologizing, illustrates how deep the pattern runs; the speaker concludes he will keep his em dashes.

## Concepts

- Em-dash frequency as a measurable model trait
- Token efficiency versus tokenizer evidence
- Pre-training data shifts toward print books
- RLHF reward for polished-sounding prose
- Single-pass generation without self-editing
- Synthetic-data feedback and model collapse
- Style transfer from AI output to human writing

## Relevance to the book

Supports Chapter 02 on how pre-training data and post-training shape model behavior in ways benchmarks rarely surface, and Chapter 05 on evaluating and working around persistent stylistic defaults when building a writing stack. It is a concrete case study in not accepting a plausible tokenization explanation without checking the tokenizer.

## Transcript

The full transcript is
[`transcripts/transcript_SIVmsGkLCDU.md`](transcripts/transcript_SIVmsGkLCDU.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
