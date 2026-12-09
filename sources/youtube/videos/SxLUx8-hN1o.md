---
video_id: "SxLUx8-hN1o"
title: "Do Claude Get Quietly Nerfed After Launch..(We Have Proof)"
channel: "Kai"
speaker: null
published: 2026-10-08
url: "https://www.youtube.com/watch?v=SxLUx8-hN1o"
duration: "PT17M39S"
topics:
  - model nerfing
  - effort settings
  - claude code
  - benchmarks
  - token costs
---

# Do Claude Get Quietly Nerfed After Launch..(We Have Proof)

## One-sentence summary

Kai argues that most perceived post-launch "nerfs" are not changed model weights but changed defaults — especially lower effort settings — plus harness bugs, silent fallback models, sampling variance, and messier real-world context. The feeling of degradation can be real even when the weights never changed.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:40–02:28]** Viral side-by-side screenshots and trackers such as Nerfbench, which showed Opus 5.5 at 94.2% of launch-day performance after 10 days, drive most nerf claims, but they compare single samples against launch day.
- **[02:28–03:17]** The Live Nerf tracker used 2,336 hard questions filtered to 78 borderline ones, a pinned Claude Code version, exact-match grading, and Opus 5 as a control; its smallest detectable real drop in a 10-day window was 6.6 points.
- **[03:17–03:58]** In Live Nerf's sensitivity test, dropping effort from high to medium moved the score only 4.2 points — below detection — while output tokens fell 26%, so less work per answer can look like a dumber model.
- **[04:40–05:28]** Anthropic's benchmarks for Opus 5.5 used adaptive thinking at max effort, while the API and Claude Code default is medium, two notches lower; Opus 5 defaulted to high, and an old per-model effort setting does not carry over to the new model.
- **[05:28–06:02]** On Cursor Bench the headline score was 57.8% versus 52.5% at the medium default — a 5.3-point gap on the same model on launch day, printed on the launch page itself.
- **[06:47–07:35]** Of Anthropic's claimed 40% cost saving for Opus 5.5, the speaker attributes about 20% to a lower per-token price ($5/$25 to $4/$20 per million input/output) and the rest to roughly 25% fewer output tokens, matching the high-to-medium effort drop; restoring high effort costs about 35% more per task on the API.
- **[08:26–10:01]** Of roughly 10 documented degradation incidents across four lab write-ups, the speaker says none touched model weights: an August 2025 routing bug hit up to 16% of Sonnet 4 requests at its worst hour, Claude Code's default effort change ran 34 days, and a one-line system-prompt cap cost 3% on benchmarks for four days.
- **[10:01–10:49]** Anthropic reserves the right to change routers, safety classifiers, and sampling parameters; safety classifiers can silently rerun a session on Opus 4.8 (cybersecurity) or Opus 5 (biology) and keep it there, though a setting can make Claude pause and ask instead.
- **[10:49–12:27]** Margin Lab's daily SWE-bench Pro runs fell from about 65% to 50–54% for five days in May with a Claude Code app-shell bug (versions 2.1.150–2.1.152), recovering to 66% in 2.1.153; tool calls jumped about 60% while input tokens stayed flat.
- **[13:10–14:34]** Nerfbench's own normal variance band is ±10%, so its 94.2% and later 96.5% readings are both unremarkable; a Microsoft/Salesforce study cited found models perform about 39% worse when a task arrives over multiple turns instead of one clear message.

## Concepts

- Effort / adaptive thinking settings versus model weights
- Benchmark conditions versus shipped defaults
- Harness and app-shell bugs as degradation sources
- Silent fallback to older models via safety classifiers
- Sampling variance and single-sample comparisons
- Output tokens, tool-call counts, and app version as diagnostic signals
- Multi-turn context degradation

## Relevance to the book

Supports Chapter 02's discussion of benchmarks versus real-world model behavior, Chapter 04's treatment of agent harnesses and how scaffolding changes outcomes, and Chapter 05's evaluation practice — in particular setting effort explicitly and logging tokens, tool calls, and tool versions before claiming a regression. Prices and model versions are as of 2026-10-08 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_SxLUx8-hN1o.md`](transcripts/transcript_SxLUx8-hN1o.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
