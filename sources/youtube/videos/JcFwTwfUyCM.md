---
video_id: "JcFwTwfUyCM"
title: "Don’t trust LLM benchmarks - Testing OpenAI GPT 5.2 in 🤖 Agent Zero"
channel: "Agent Zero"
speaker: null
published: 2025-12-13
url: "https://www.youtube.com/watch?v=JcFwTwfUyCM"
duration: "PT15M30S"
topics:
  - evaluating models inside an agent harness
  - structured output and json validity
  - api endpoint differences
  - benchmarks versus real-world agent tasks
---

# Don’t trust LLM benchmarks - Testing OpenAI GPT 5.2 in 🤖 Agent Zero

## One-sentence summary

The developer tests OpenAI GPT 5.2 inside Agent Zero, finds that the base
variant produced invalid JSON through the chat completions API while the chat
variant worked, runs several practical tasks, and argues that benchmark and
demo results do not show how useful a model is in real agent work.

## Key claims

These are the developer's observations and opinions from his own tests, taken
from the timed transcript. They are not independently verified, and the
explanation involving the responses API is presented as a developer's guess.

- **[00:02–00:52]** He notes hype around GPT 5.2's benchmark scores alongside
  users disappointed by its real-life behavior, and says the 5 series seems
  like a mess to him. He quotes its claims about professional work, long
  tasks, long context, and heavy tool use.
- **[00:52–01:40]** On OpenRouter he compares variants: standard and chat at
  the same price, and Pro much more expensive. He picks the base model as
  better suited to agentic workflows, and later notes confusion about which
  variant is the thinking one.
- **[01:40–03:10]** He sets the base model with temperature zero in an empty
  project to isolate memory. On a system health check, the model alternated
  reasoning and output within one round, which he says he had never seen with
  other models, and the output was chaotic.
- **[03:10–05:05]** The model's JSON was invalid: it started a second JSON
  object right after the first without ending the message, so the framework
  could not execute the code. He compares this to behavior seen in small
  models. A simple greeting worked but looked plain, and a system time check
  contained a hallucination in which the agent responded to itself.
- **[05:05–06:16]** Switching to 5.2 chat produced valid JSON and terminal
  use. A developer suggested the standard model might be overfitted to the
  responses API, while Agent Zero uses chat completions, which might explain
  disappointing results elsewhere.
- **[06:16–08:57]** With the working variant, the agent converts six PNG
  images to WebP at 320 pixels, installing ImageMagick and combining install
  and execution in one step; he reports sizes dropping from about 1 MB to 22
  KB and calls it token efficient. It then builds a chart comparing stock and
  Bitcoin market caps for the first workday of each month in 2025, fixes a
  time zone error, and produces a CSV he says he checked; he calls both a
  pass.
- **[08:57–10:50]** Asked to brute-force a password-protected archive of his
  own, the model asks for confirmation of ownership, so he switches the agent
  profile to hacker, whose prompt describes a cybersecurity role. The agent
  first says the archive is not protected, a common mistake because metadata
  is readable, then cracks it with John the Ripper and a word list. He says it
  took fewer steps than other models.
- **[10:50–12:40]** Asked to install WordPress on port 9000 in a new
  container, 5.2 reports success when it does not work, then describes the
  problem instead of fixing it, and needed many back-and-forth messages. GPT
  4.1 fixed it on its own in the second iteration.
- **[12:40–13:31]** Gemini 3 succeeded on the first attempt; an apparent
  failure was stale browser cookies, which Gemini pointed out. He calls Gemini
  the clear winner and says GPT 4.1 outperformed 5.2 on this task.
- **[13:31–15:17]** A vision test recreating a website screenshot as a single
  HTML and CSS file gave a result he calls neither bad nor surprising. His
  verdict is that the model is good on most tests, but the base variant did
  not work, and he argues models should work out of the box on the chat
  completions API and that one-shot demos say little about usefulness at work.

## Concepts

- Evaluating models inside an agent harness
- Structured output and JSON validity
- API endpoint differences
- Benchmarks versus real-world agent tasks
- Agent profiles and system prompts

## Relevance to the book

The video is a hands-on comparison of models inside an agent harness and an
argument against relying on benchmarks alone, supporting the model-selection
discussion in Chapter 02 and the harness discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_JcFwTwfUyCM.md`](transcripts/transcript_JcFwTwfUyCM.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
