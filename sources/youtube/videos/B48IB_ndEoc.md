---
video_id: "B48IB_ndEoc"
title: "AI voices sound entirely human. What's next? | Inworld TTS-2"
channel: "Julia Turc"
speaker: "Julia Turc; Igor Poletaev"
published: 2026-09-02
url: "https://www.youtube.com/watch?v=B48IB_ndEoc"
duration: "PT25M37S"
topics:
  - text-to-speech
  - voice AI
  - evaluation
  - expressiveness
  - preference optimization
---

# AI voices sound entirely human. What's next? | Inworld TTS-2

## One-sentence summary

Julia Turc, with clips from Inworld's chief science officer Igor Poletaev,
explains how voice models are evaluated once naturalness is saturated, how
expressiveness is defined and measured, and why optimizing automated metrics
can flatten speech.

## Key claims

These are the speaker's claims, taken from the timed transcript, including
interview clips with Igor Poletaev. Inworld sponsors the video. Benchmark
results and preference figures are as reported in the video.
- **[00:02–00:59]** She plays two 2021 Blizzard Challenge clips, one human
  and one synthetic, from the year human judges could no longer reliably
  tell them apart, and introduces Poletaev and Inworld's TTS-2 model.
- **[00:59–02:03]** Poletaev says evaluation is perhaps the most important
  part of building speech synthesis and that defining "natural" is hard.
  Objective metrics such as latency and word error rate exist, but the video
  focuses on subjective ones such as naturalness and expressiveness.
- **[02:03–04:59]** The Blizzard Challenge scored submissions with human
  mean opinion scores from 1 to 5, and listeners found "natural" ambiguous.
  The best submission scored 85% of the hidden human-recording ceiling in
  2008 and 99% in 2021, which she treats as saturation of traditional
  benchmarks.
- **[04:59–06:40]** Expressiveness is the next target, defined differently
  by each lab. Inworld measures variation across prosodic features, while
  Hume's voice emotional-intelligence benchmark breaks it into aspects such
  as affect, pragmatics, sarcasm, and emotional transitions.
- **[06:40–10:33]** MOS is still the core human metric but depends on rater
  selection, environment, and instructions, so scores from different labs
  may not be comparable. Pairwise arenas such as Artificial Analysis rank
  models by Elo, but Poletaev notes that crowd preferences favor warm or
  happy voices that may not suit uses such as customer support.
- **[10:33–14:58]** AI judges such as UTMOS, from the VoiceMOS challenge,
  and DNSMOS predict human ratings and are also used to filter training
  data. In a Hume experiment comparing human and AI rankings of about 20 TTS
  models, AI judges correlated well with humans on language stability but
  below 0.2 on acting. Poletaev says they do not trust speech language
  models as judges and that human ears remain the best instrument.
- **[14:58–16:09]** Inworld derived a deterministic expressiveness proxy
  from human ratings: the average of pitch range, pitch variation, and
  loudness variation, computed with standard signal processing.
- **[16:09–19:03]** Pretraining on over a million hours of audio absorbs a
  range of voices and emotions. Emotion labels and tags in supervised
  fine-tuning worked poorly because emotions are often blended, so TTS-2
  instead borrows the subtitle-style bracketed descriptions that LLMs
  already produce.
- **[19:03–21:24]** Alignment can use DPO on preference pairs. Emo-DPO
  paired neutral and emotional readings of the same text, and human raters
  preferred the aligned model about 89% of the time. Later work automated
  pairs by sampling several outputs and ranking them with word error rate,
  speaker similarity, and UTMOS.
- **[21:24–24:42]** She invokes Goodhart's law: a paper that optimized
  automated metrics with GRPO saw pitch variability collapse into flat
  speech, and adding speaker similarity led to reward hacking through
  endlessly long outputs. With only 200 human preference examples, DPO kept
  pitch variability and came first in blind testing. She closes with Stephen
  Hawking keeping his flat "Perfect Paul" voice, noting expressiveness is
  not always the goal.

## Concepts

- Blizzard Challenge and mean opinion score
- Naturalness versus expressiveness and prosody
- Speech arenas and Elo rankings
- UTMOS and DNSMOS as learned judges
- Deterministic prosody proxies
- DPO and GRPO for voice alignment
- Goodhart's law and reward hacking

## Relevance to the book

This source shows how subjective qualities are evaluated and optimized, a
useful parallel for evaluating agent behavior, and covers preference-based
post-training methods discussed alongside Chapter 02.

## Transcript

The full transcript is
[`transcripts/transcript_B48IB_ndEoc.md`](transcripts/transcript_B48IB_ndEoc.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
