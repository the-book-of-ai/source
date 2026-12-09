---
video_id: "wpla6WXxUbY"
title: "Uncensored AI Just Got Archived. Save These Tonight (Heretic AI)"
channel: "Kai"
speaker: null
published: 2026-11-29
url: "https://www.youtube.com/watch?v=wpla6WXxUbY"
duration: "PT28M17S"
topics:
  - model provenance
  - refusal removal
  - supply-chain security
  - model archives
---

# Uncensored AI Just Got Archived. Save These Tonight (Heretic AI)

## One-sentence summary

Kai argues that archiving the Heretic repository freezes its development without deleting the models already on Hugging Face, and that the widely shared "download everything" advice covers only a small slice of what people actually use (the recipe collection skips GGUF builds). His practical advice is to hash and pin the files you rely on, store chat templates separately, and vet unfamiliar uploads, which he calls the bigger risk.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–03:54]** The Heretic repository, which the speaker says underlies 9,827 Hugging Face models and about 24 million downloads in the last month (43,765 GitHub stars), became read-only the weekend before the video. The maintainer's farewell deliberately names no successor, and he had warned on July 5 that development could stop, 146 days before it did. Per the speaker, archived means frozen, not deleted: existing Hugging Face files stay up, and PyPI version 2.1 (November 8) can still be installed.
- **[03:54–06:51]** The speaker's account of the method: refusal behavior corresponds to a direction in the model's internal activations. Subtracting the average activations of refused and answered prompts isolates that direction, and weight edits make the model unable to move along it. A 2024 paper first showed this; Heretic automates it with 200 trials that trade refusals against drift from the original model, taking roughly 30–40 minutes for a 4B model on an RTX 3090.
- **[06:51–09:55]** Each new architecture needs a hand-written list of editable modules, and an unrecognized layout stops with "no modifiable modules found." The speaker counts six architecture fixes in 2026 from five contributors, all merged by the same maintainer, arriving roughly every six or seven weeks.
- **[09:55–12:14]** A Qwen model labeled "Qwen 4 EXP" in its config (released August 24) was not supported until a fix merged on October 28, 65 days later. On November 27 Heretic 2.1 crashed on Qwen 3.635b; a fix was opened the next morning, the day of the archive, and was never merged. At archive time 33 pull requests and 40 issues were open, including an NVIDIA Nemotron-H pull request waiting since February 16.
- **[12:14–13:34]** The "heretic collect reproducibles" command stores a roughly 9 KB recipe (reproduce.json) with each model: settings, seed, winning trial, and weight fingerprints. The collector skips GGUF repositories. The speaker says 464 of the 500 most-downloaded Heretic repositories are GGUF, accounting for 92.5% of their downloads.
- **[13:34–16:51]** The speaker's counts: 717 repositories are tagged both Heretic and reproducible; 333 remain after removing GGUFs (3.4% of the 9,827 models), and they drew about 55,000 downloads in 30 days versus about 24 million for all Heretic models (about 0.23%). A recipe also depends on the exact base-model commit (the example's base model alone is 55.56 GB) and two prompt datasets (about 1.2 MB total) uploaded in May 2024 by one person.
- **[16:51–18:23]** Of 256 recipes that could be read, 143 were made with Heretic 1.x, 94 with 2.x, and 19 with forks; only 31 used 2.1, the one version still installable. Heretic treats a different Heretic version as a critical mismatch, and PyTorch is deliberately left unpinned, so saving the installer does not preserve a working environment.
- **[18:23–20:25]** A scan by researchers the speaker names (Mouse Spark) found five malicious GGUF models among 3,273,389 public Hugging Face repositories, downloaded 2,428 times before detection. One new account created 14 repositories, 12 of them empty placeholders named after unreleased models, and uploaded a model with a Windows executable appended after the weights. On November 26 it rewrote that model's chat template to run the program when the model loads.
- **[20:25–24:09]** User checklist: hash the exact file (SHA-256, via Get-FileHash on Windows or sha256sum elsewhere), save the chat template as its own text file, and point Ollama or llama.cpp at it instead of the template embedded in the GGUF. Builder checklist: clone the repository (archived repos still clone), keep separate environments for Heretic 2.1 and 1.4 with pip freeze records, pin the base-model commit (a 62.55 GB original vs. an 18.69 GB 4-bit GGUF of the edited model), and keep prompt datasets, configs, and trial logs. The grimoire command is a bonus backup.
- **[24:09–27:51]** The speaker cites community builds with recorded hardware: a Qwen model on two 16 GB RTX 5060 Ti cards, a 3B model on a GTX 1650 with 4 GB, nine recipes on Tesla T4s, 14 on Macs, and 30 on Windows. Forks: Obliteratus (AGPL, 9,760 stars) and Abliterix (304 stars), while six forks of Heretic itself had no stars yet. His verdict: don't mass-download; the scarce resource is people willing to review patches.

## Concepts

- Repository archival vs. deletion of published artifacts
- Refusal direction and weight editing ("abliteration")
- Reproducibility recipes and their external dependencies
- GGUF vs. original-weight distribution
- File hashing and chat-template injection
- Architecture-specific module maps and the single-maintainer bottleneck

## Relevance to the book

This source supports Chapter 02 (model families, open-weight licensing, and provenance) and Chapter 03 (GGUF files in Ollama, LM Studio, and llama.cpp, plus runner-side settings such as chat templates). Its material on malicious uploads and template injection belongs in Chapter 04 (security of untrusted artifacts in agent and tool stacks). The hashing, version-pinning, and environment-freezing checklist fits Chapter 05's setup and reproducibility practice. The counts are the speaker's figures from Hugging Face and GitHub as of the video's date and were not independently checked.

## Transcript

The full transcript is
[`transcripts/transcript_wpla6WXxUbY.md`](transcripts/transcript_wpla6WXxUbY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
