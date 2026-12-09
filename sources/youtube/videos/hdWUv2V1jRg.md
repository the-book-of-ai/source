---
video_id: "hdWUv2V1jRg"
title: "Grok 4.5 Was Trained on YOUR Cursor Sessions (What SpaceX Isn't Telling You)"
channel: "Kai"
speaker: null
published: 2026-07-12
url: "https://www.youtube.com/watch?v=hdWUv2V1jRg"
duration: "PT6M58S"
topics:
  - training data
  - privacy
  - coding agents
  - grok 4.5
---

# Grok 4.5 Was Trained on YOUR Cursor Sessions (What SpaceX Isn't Telling You)

## One-sentence summary

Kai argues that Grok 4.5, trained on trillions of tokens of Cursor interaction data collected under a privacy-mode-off default, shows that the valuable asset in the $60 billion Cursor deal was developers' behavioral data — how they actually work, not finished code — and that this data-exhaust loop will be copied by other platform companies.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–01:15]** The timeline the speaker lays out: SpaceX completed its merger with xAI in February 2026, secured an option in April to buy Cursor for $60 billion (or pay a $10 billion breakup fee), announced the acquisition on June 16th, and launched Grok 4.5 on July 8th on a 1.5-trillion-parameter foundation with, in Cursor's words, trillions of tokens of Cursor data.
- **[01:15–02:49]** With privacy mode off — the default for free and pro users, while business accounts had it on by default — Cursor's policy already allowed using codebase data, prompts, editor actions, and code snippets to train models; roughly half of users had privacy mode enabled, the data was anonymized and filtered, and the toggle was free, so the speaker calls it legally clean but operationally surprising.
- **[02:49–03:46]** What is new is the target: production codebase logic, monorepo structure, and abandoned half-formed work carry IP, architectural, and security-posture signals even without personal identifiers; Cursor's own launch post also disclosed that an earlier snapshot of the Cursor codebase was accidentally included in training for a benchmark the model is evaluated on.
- **[03:46–05:01]** On the speaker's reading of the benchmark sheet, Grok 4.5 scores 29% on SWE Marathon (Fable 24, Opus 4.8 26), 64.7% on SWE Bench Pro (behind Fable at 80.4 and Opus 4.8 at 69.2), and 83.3 on Terminal Bench 2.1, essentially tied with GPT-5.5 at 83.4; at $2 per million input tokens it undercuts Opus 4.8 and GPT-5.5 by 60% on raw cost.
- **[05:01–06:04]** The structural point: session data shows wrong turns, pivots, and decision sequences that finished repositories never show, so the $60 billion acquisition was a behavioral-data acquisition covering the daily working patterns of roughly 4 million developers.
- **[06:04–06:48]** The loop — developers produce behavior, companies buy it, models are trained on it and sold back — will accelerate into other tools such as legal research and financial modeling, so the signal to watch is the next coding-environment deal sold on proprietary behavioral training data.

## Concepts

- Behavioral data vs static code as training signal
- Privacy-mode defaults and consent by configuration
- Benchmark contamination from accidental training inclusion
- Data exhaust as an acquisition asset
- Anonymization vs competitive/IP sensitivity

## Relevance to the book

Supports the agent tooling and data-governance discussion in Chapter 04 (Agents and Harnesses), particularly what coding tools collect by default, and the practical stack choices in Chapter 05 (Building a Working Stack). The deal timeline, prices, and benchmark figures are the speaker's as of 2026-07-12 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_hdWUv2V1jRg.md`](transcripts/transcript_hdWUv2V1jRg.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
