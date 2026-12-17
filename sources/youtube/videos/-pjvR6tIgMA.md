---
video_id: "-pjvR6tIgMA"
title: "OpenAI’s Skydive Just Obsolete So Many Startups"
channel: "Kai"
speaker: null
published: 2026-12-16
url: "https://www.youtube.com/watch?v=-pjvR6tIgMA"
duration: "PT27M02S"
topics:
  - computer-use
  - pricing
  - agents
  - economics
---

# OpenAI’s Skydive Just Obsolete So Many Startups

## One-sentence summary

Kai argues the December 14 launch of OpenAI's Skydive doesn't kill the AI assistant startups that make "Skydive kills X" videos, because only the model owner can price a streamed screen-and-voice hour at $4.62 (vs the $120 metered list rate), and Skydive's Mac-only, Pro-only, outside-Europe footprint leaves most of those startups selling to customers Skydive cannot reach.

## Key claims

These are the creator's claims, summarized from the transcript; they have not been
independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–03:51]** Skydive (launched December 14 in the ChatGPT desktop app, Mac-only, macOS 26+, also in the Codex app) streams the desktop as live video plus voice tokens, moving mouse and keyboard while the user is still speaking, and can draw on screen. OpenAI claims 17× faster than old computer use on default and 26× on "fastest" (over 300 clicks/min); on OSWorld 2.1 the same model went from ~11 minutes per task to ~2. OpenAI bought its team (Software Applications, the "Sky" Mac assistant) in October 2025. Kai reads the most-watched "this kills X" reaction as mostly wrong.
- **[04:15–06:32]** The speed comes from streaming, not a smarter model: the old turn-based loop cost one round trip per click; Skydive keeps a live feed open. The pricing consequence is that the meter runs whenever the window is open: "Background listening counts even when you're not speaking." Usage bills by the second: 50 credits/min on default, 500 credits/min on fastest.
- **[06:58–10:36]** Using OpenAI's rate card (25 credits = $1), default Skydive lists at $2/min = $120/hour, $1,200/hour on fastest; ChatGPT voice on the same card is 1.25 credits/min, 40× cheaper. Inside plans it is far cheaper and flat: Pro 100 gets 5 hours a week (≈22 h/month ≈ $4.62/h), Pro 200 10 h, Pro 500 25 h—all $4.62/h. Fastest is Pro 500 only and uses the week about 9× faster (2.7 h/week ≈ $42.74/h). Allowance is shared with Codex. He flags a common mistake: dividing $100 by 5 hours mixes monthly and weekly.
- **[11:01–12:44]** The 26× plan-vs-meter discount exists only for whoever owns the model, voice and app. A startup renting a frontier model pays list price ($120/h) and resells under $5, which narrows the race to streamed always-on desktop agents—not to dictation or usage-metered tools.
- **[12:44–16:08]** HeyClicky ($20 Pro / $100 Max, usage-backed, Mac and Windows) still fits usage-metered customers because Skydive bills time while silent. WhisperFlow ($15/month unlimited dictation, $280M raised in August at $2B, owning its speech model) is worst served by Skydive: one hour of Skydive listening equals eight months of Flow Pro on the meter; an 8-hour workday exceeds even Pro 500's 25 h/week allowance; on the meter that week is $4,800. The nearer threat to WhisperFlow is its own roadmap toward voice-to-finish tasks, not Skydive's price.
- **[16:31–17:35]** Skydive today needs three things: macOS 26+, a Pro plan or Business Premium seat (not Plus or Business Standard), and on Pro an address outside the EEA, UK and Switzerland. Windows/Europe is "soon" with no date. HeyClicky runs on Windows, VoiceOS keeps transcripts on-device, WhisperFlow runs on Mac/Windows/iPhone, Alter is free with your own keys or local models. Each sells somewhere Skydive does not reach.
- **[17:35–20:01]** Safety costs are a hidden part of Skydive's price that startups don't pay for: GPT-6.1 Terra is rated critical for cybersecurity; Skydive uses a probe classifier on internal activations (≈90% catch for cyber, 82.1% for misaligned actions), then a second reasoning model for flagged items—so ~18% of misaligned actions miss the second look. For biological misuse the probe catches 90.3% vs 94.6% for the old system. OpenAI ran ~130,000 A100 GPU-hours of automated attackers producing 4,598 candidate jailbreaks and ~400 hours of human red teaming; after fixes 6 of 24 retested findings still worked, two partly. Privacy: no screen video or mic audio retained by default and no training on Skydive data, but safety flags may retain transcripts, screen summaries and action logs.
- **[20:32–22:09]** Skydive breaks in public first tests (told to win at GeoGuessr, it opened Google; asked to flag one host's filler words, it started on the wrong person) and still has to wait for slow apps and pages. "Set it and forget it" work you don't watch is a separate product already sold by OpenAI: Dots, cloud agents launched at Dev Day in September and included with Pro and Business Premium seats. So inside OpenAI's own lineup the watched hour and the unwatched hour are two products on two meters.
- **[22:09–24:08]** Whether $4.62 is a launch price with an unprinted end date is unknown; rollout changes this autumn (a delayed Pro 200 cut) show the allowance can move. His practical answer: cancel a second screen-aware assistant only if you're on a Mac on macOS 26, on Pro, outside Europe, and mostly use it in short bursts. For people who cannot use a mouse or keyboard, 25 h/week at $4.62/h is the cheapest real-time computer control yet, independent of the meter argument.
- **[25:19–26:39]** Three questions: can you run it; how many hours a week do you actually need; does it fit inside the Codex you use? The real kill is narrower than the thumbnails: it kills the idea that anyone without their own frontier model can sell an always-on streamed hour at plan pricing. Watch the gap between meter and plan price.

## Concepts

- Streamed versus turn-based computer-use pipelines
- Per-second metering of an open window versus per-use metering
- Plan-vs-meter discount for model owners
- Plan allowances versus metered credits, and shared Codex allowances
- Platform and geographic walls (macOS 26, Pro tier, outside EEA/UK/Switzerland)
- Activation-probe classifiers and two-stage safety review
- Accessibility use of computer control

## Relevance to the book

Chapter 02 (Models) and Chapter 04 (Agents and Harnesses) benefit from the turn-based vs streamed agent loop explanation and the safety pipeline. The bulk is market economics: it fits Chapter 06 (Miscellaneous Tools) as a case study in API-versus-plan pricing, platform constraints and hidden safety costs rather than a technical how-to.

## Transcript

The full transcript is
[`transcripts/transcript_-pjvR6tIgMA.md`](transcripts/transcript_-pjvR6tIgMA.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
