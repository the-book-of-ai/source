---
video_id: "hl6VOfzky5E"
title: "Software Costs Millions to Make but Claude Cracked It in Seconds. (Pt - 1)"
channel: "Kai"
speaker: null
published: 2026-10-09
url: "https://www.youtube.com/watch?v=hl6VOfzky5E"
duration: "PT10M28S"
topics:
  - reverse engineering
  - decompilation
  - agents
  - benchmarks
  - software security
---

# Software Costs Millions to Make but Claude Cracked It in Seconds. (Pt - 1)

## One-sentence summary

Kai argues that AI reverse engineering works dramatically well when a cheap, automatic grader can tell the agent whether each attempt is right — byte-exact compiler matching for decompilation, a crash for security research — and stalls without that answer key, so the durable moat is the verification setup, not raw guessing ability.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[02:04–02:53]** Viral examples include Star Fox Adventures decompiled, a Rust Photoshop rebuild ("Photocraft," 28,000 GitHub stars), and OpenAI's GPT Astra announced with a 99.2% reverse-engineering score, prompting calls to sell software stocks.
- **[02:53–03:44]** That 99.2% is on SBench (Columbia's lab): 19 researcher-written programs of ~17,000 lines each, wrapped in 44 anti-analysis techniques and split into ~1,572 automatically graded tasks; Astra solved 88% on the first attempt and 99.2% within four tries.
- **[03:44–04:31]** The same predecessor model scored 31.5% fully solved in the researchers' testing, ~30.5% (independent tester Val) and ~33.6% for Claude Opus, versus 55.9% in OpenAI's own table — a ~25-point spread the speaker attributes to different budgets, harnesses, and grading rules, noting every task shipped with an automated grader.
- **[04:31–06:06]** Compilers strip names, structure, and intent; tools like Ghidra recover only a mechanical skeleton. In the AI loop the agent rewrites a function, recompiles with the original compiler, and byte-compares via object diff for up to ~12 attempts; one developer matched 74% of 60 functions from Sonic Advance 3 and Animal Forest with Claude Sonnet.
- **[06:34–07:21]** Super Smash Bros. Melee worked because the community spent six years (from 2020) reconstructing the exact compiler, flags, and build system — building the answer key before AI arrived, so a wrong function simply cannot byte-match.
- **[07:21–08:56]** By contrast, four Claude agents on Modern Warfare 2 (retargeted to 64-bit/Linux/macOS, which destroys byte matching) made ~7,000 commits and decompiled 34% of functions in four weeks, yet almost nothing ran; the developer then switched to byte-exact decompilation, and Activision reportedly had the project taken down in October.
- **[08:56–09:31]** That project burned 235 billion tokens (89% cache reads); at API prices this dwarfs the $200/month Claude Max plan actually used — roughly a 426x gap — so the speaker argues part of the "capability breakthrough" is flat-rate subscription pricing.
- **[09:31–10:10]** In security, a crash is itself a grader: in June, a company called Depth First pointed agents at FFmpeg (~1.5M lines of C) and found 21 previously unknown vulnerabilities for about $1,000 of compute (~$48 per bug), the oldest dating to 2003.

## Concepts

- Byte-exact decompilation as a perfect oracle
- Graders / answer keys as the real enabler of agent loops
- Pass-attempt framing: first-try vs within-four-tries benchmark scores
- Harness, budget, and grading-rule effects on reported scores
- Crash-as-oracle in vulnerability discovery
- Subscription vs API token pricing

## Relevance to the book

Directly supports Chapter 04's treatment of agent loops, harnesses, and verification, and Chapter 05's evaluation guidance: headline scores depend on graders and budgets. The decompilation workflow is also a concrete build example for Chapter 05. Figures are the speaker's reading of papers and project write-ups as of 2026-10-09.

## Transcript

The full transcript is
[`transcripts/transcript_hl6VOfzky5E.md`](transcripts/transcript_hl6VOfzky5E.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
