---
video_id: "zjkBMFhNj_g"
title: "[1hr Talk] Intro to Large Language Models"
channel: "Andrej Karpathy"
speaker: null
published: 2023-11-23
url: "https://www.youtube.com/watch?v=zjkBMFhNj_g"
duration: "PT59M48S"
topics:
  - large language models
  - pretraining and fine-tuning
  - tool use
  - llm security
---

# [1hr Talk] Intro to Large Language Models

## One-sentence summary

Karpathy's re-recorded general-audience talk presents a large language model
as two files, a parameter file and the code that runs it, explains how
pretraining and fine-tuning produce it, and then frames the LLM as the kernel
of an emerging operating system that brings new security problems.

## Key claims

These are the speaker's claims, taken from the timed automatic-caption
transcript. Model sizes, costs, and benchmark positions are as stated in the
talk, which was recorded in November 2023. They have not been checked against
the papers or leaderboards he shows.

- **[00:02–02:27]** Using Llama 2 70B as the example, he says a large language
  model is just two files: a parameters file of about 140 GB, because each of
  the 70 billion parameters is stored as two bytes in float16, and a run file
  that could be about 500 lines of C with no other dependencies.
- **[04:03–06:27]** Training is a lossy compression of a large chunk of the
  internet. He gives roughly 10 TB of text, about 6,000 GPUs for about 12
  days, and about $2 million for Llama 2 70B, and says frontier runs cost
  many tens or hundreds of millions of dollars.
- **[06:27–08:51]** The network's task is to predict the next word, and he
  ties prediction to compression. He argues that the task forces the network
  to learn a lot about the world.
- **[11:17–13:41]** The Transformer architecture is fully known, but what the
  billions of parameters do is not. He cites the reversal curse, where GPT-4
  knows Tom Cruise's mother but not that she has a son named Tom Cruise, and
  says models are mostly empirical artifacts that need sophisticated
  evaluations.
- **[13:41–20:58]** Fine-tuning swaps internet documents for a smaller set of
  high-quality question-and-answer conversations written by human labelers,
  turning a base model into an assistant. He says pretraining can take months
  while fine-tuning can take about a day, and that Llama 2 shipped both base
  and assistant models.
- **[20:58–23:23]** An optional third stage uses comparison labels, which he
  calls RLHF at OpenAI, because comparing candidate answers is often easier
  than writing one. He adds that models increasingly help produce the labels.
- **[25:02–27:24]** Scaling laws make next-word prediction accuracy a smooth,
  predictable function of parameter count and training data, with no sign of
  topping out, and he says this accuracy correlates with evaluations people
  care about.
- **[27:24–33:05]** In a worked ChatGPT example about Scale AI's funding, the
  model uses Bing search, a calculator, a Python interpreter with matplotlib,
  and DALL-E. He presents tool use as a major source of capability.
- **[34:42–40:18]** He says current LLMs have only "System 1" and cannot yet
  trade time for accuracy, and that self-improvement beyond imitating humans,
  as AlphaGo did, is hard in open-ended language because there is no simple
  reward function, though it may work in narrow domains.
- **[41:55–45:10]** He proposes thinking of the LLM as the kernel process of
  an "LLM OS", with the context window as RAM and browsing or retrieval as
  disk, and compares proprietary models with an open-source ecosystem built
  mostly on Llama, as Windows and macOS compare with Linux.
- **[45:59–50:49]** Jailbreaks he demonstrates include a grandmother roleplay,
  a base64-encoded request, an optimized universal suffix, and adversarial
  noise on an image.
- **[50:49–58:06]** Prompt injection hides instructions in an image or a web
  page. He describes a Bing response that carried a fraudulent gift-card link
  and a Bard attack that exfiltrated data, first through image URLs and then
  through Google Apps Script after a content security policy blocked those
  images. He also describes data poisoning with a "James Bond" trigger, which
  the cited paper showed for fine-tuning.

## Concepts

- LLM as parameters plus inference code
- Pretraining as lossy compression of internet text
- Base models versus assistant models
- RLHF and comparison labels
- Scaling laws
- Tool use and multimodality
- LLM OS analogy
- Jailbreaks, prompt injection, and data poisoning

## Relevance to the book

The talk is a compact map of how LLMs are trained and served, and of the
security problems that come with giving them tools and untrusted input. It
supports the model discussion in Chapter 02 and the security considerations
in Chapter 03, and its prompt-injection examples are background for agents
that read web pages and documents in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_zjkBMFhNj_g.md`](transcripts/transcript_zjkBMFhNj_g.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes are in
[`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
