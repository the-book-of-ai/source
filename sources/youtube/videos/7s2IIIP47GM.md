---
video_id: "7s2IIIP47GM"
title: "AI passed every benchmark… then failed at real work"
channel: "Kai"
speaker: null
published: 2026-06-26
url: "https://www.youtube.com/watch?v=7s2IIIP47GM"
duration: "PT5M3S"
topics:
  - benchmarks
  - enterprise ai roi
  - coding agents
  - evaluation
---

# AI passed every benchmark… then failed at real work

## One-sentence summary

Kai argues that high benchmark scores do not predict real engineering work, citing a reported MIT study of 300-plus enterprises that spent over $30 billion for 95% zero measurable return, and advises judging AI tools by shipped, working outcomes with humans kept in the loop where errors are expensive.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–00:29]** Kai opens that vendors claim near-perfect benchmark scores and senior-engineer-level coding, developers bought subscriptions and handed over the work, and the promised returns have not arrived.
- **[00:29–01:43]** A 2025 MIT report, as cited, analyzed over 300 enterprises that collectively spent more than $30 billion on AI, and 95% delivered zero measurable revenue impact or ROI despite dedicated transformation teams, consultants and roadmaps.
- **[01:43–02:32]** The gap is structural: benchmarks are closed problems with a clear spec, clean codebase and known correct answer, while real work is open-ended — half-documented legacy code, requirements from people who have left, conflicting Slack threads and already-missed deadlines.
- **[02:32–03:30]** The pattern repeats across tools as Kai describes them: Claude Code is strong given a perfect spec and falters on gaps, Copilot autocompletes confidently and incorrectly in equal measure, and Gemini CLI builds apps that work until they must integrate with existing systems.
- **[03:30–04:11]** AI failures are quiet rather than loud: output looks correct, compiles and passes the linter while subtly doing the wrong thing at a scale normal PR review cannot catch, so companies discover failure late, in production.
- **[04:11–04:59]** Kai's three prescriptions: measure tools by whether the thing shipped and worked, not by demos; keep humans in the loop wherever being wrong is expensive (co-pilot, not captain); and stop using leaderboard scores as purchasing criteria, since they describe controlled tests, not your codebase.

## Concepts

- Benchmark (closed) vs real-world (open) problems
- Enterprise AI ROI and the MIT study as cited
- Silent failure: plausible, compiling, wrong output
- Human-in-the-loop for high-cost errors
- Outcome-based tool evaluation (shipped and worked)
- Leaderboard scores as purchasing criteria

## Relevance to the book

Supports Chapter 05 on evaluation and building a working stack — how to judge tools by outcomes in your own codebase — and Chapter 04 on keeping agent autonomy bounded where errors are costly. The MIT figures are the speaker's summary of a 2025 report and should be verified against the source before citing.

## Transcript

The full transcript is
[`transcripts/transcript_7s2IIIP47GM.md`](transcripts/transcript_7s2IIIP47GM.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
