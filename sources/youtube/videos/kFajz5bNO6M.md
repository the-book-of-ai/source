---
video_id: "kFajz5bNO6M"
title: "Ox Alpha is Lying to You!"
channel: "Kai"
speaker: null
published: 2026-08-25
url: "https://www.youtube.com/watch?v=kFajz5bNO6M"
duration: "PT14M35S"
topics:
  - anonymous models
  - model fingerprinting
  - openrouter
  - data retention
---

# Ox Alpha is Lying to You!

## One-sentence summary

Kai investigates the free, anonymous Ox Alpha model on OpenRouter and concludes its identity is deliberately hidden and its fingerprints point toward Zhipu's GLM family, but that attribution is not proven and conflicts with the hyperscale compute needed to serve it free. He recommends it only for throwaway, non-sensitive work because its provider is unnamed and the published retention policies contradict each other.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:58–02:08]** The stealth listing gives about 1,048,000 tokens in and 131,000 out, text/image/video input, mandatory reasoning defaulted to maximum, tool calling and structured output at zero price, but no developer, model card, weights, or tokenizer name; the speaker stresses its 99.996% uptime as evidence of serious infrastructure.
- **[02:08–03:26]** OpenCode says 26 trillion tokens were pushed through the model in four days (about 6.5 trillion a day) with claimed capacity of 100 trillion a day, while its biggest traffic sources include Hermes Agent, Claude Code, and DeepSeek Harness.
- **[03:26–04:04]** OpenCode's launch post claims zero data retention, whereas OpenRouter's page says prompts and completions are retained by the provider and not used for training; with no named provider, the speaker says there is nobody to ask or hold responsible.
- **[04:53–06:18]** A tokenizer test across English, German, Chinese, code, and emoji found a locked offset of exactly 75 versus GLM 5.3 (controls against Gemini 2.5 Pro and GPT-4o drifted), and it stayed at 75 for Hindi, Arabic, C++ templates, base64, math symbols, and 200 spaces; an invalid reasoning setting also returned wording matching GLM 5.3.
- **[06:18–07:15]** At temperature zero, Ox Alpha and GLM 5.3 reportedly answered near word-for-word with the same markdown habits and German-style decimals in LaTeX (0,375); one tester's video token counts matched GLM's vision model, but a second tester got different results and found Ox Alpha reading an image where text-only GLM 5.3 returned a 404 — the speaker flags this as a genuine contradiction.
- **[07:15–08:48]** The constant 75 is interpreted as a hidden prepended instruction, extracted 23 hours after launch, telling the model to identify only as Ox Alpha from an undisclosed organization; the model nevertheless leaked a GLM/ZAI identity, narrated the instruction in its reasoning, and gave a mid-2025 cutoff despite the listing's null.
- **[08:48–10:55]** The GLM theory is reinforced by four prior anonymous animal-named models all claimed by Chinese labs (Pony Alpha was Zhipu's GLM-5), but the objection is that Zhipu lacks hyperscale hardware for this free volume; alternative theories name Google's Gemini and Microsoft's MAI family.
- **[10:55–12:27]** The viral benchmark was 8 of 10 tasks on a small software-engineering subset (an honest interval of roughly 49–94%); a fuller run near 63 placed it around Grok and DeepSeek, it scored 0% on MazeBench (as did GLM 5.3), and in one finance-dashboard test it was free but took 45 minutes at about 25 tok/s versus Claude Fable's 3 minutes 42 seconds for $2.60.
- **[12:27–13:39]** The speaker's sorting is: confirmed — free, capable on long-context coding, 26 trillion tokens in four days at four-nines uptime; strongly suggested — GLM-family fingerprints and deliberate concealment; not proven — who built it, who pays for compute, or that it beats frontier models.

## Concepts

- Tokenizer-offset fingerprinting with controls
- Backend error strings and determinism as fingerprints
- Hidden system prompts measured by token offset
- Conflicting data-retention policies for anonymous providers
- Small-sample benchmark intervals
- Free-tier compute economics and attribution limits

## Relevance to the book

Supports Chapter 02's discussion of evaluating unnamed or stealth models, benchmark sample sizes, and not treating provider claims as verified identity. It also supports Chapter 04 and Chapter 05 guidance on sending proprietary code, keys, or passwords only to accountable providers with clear retention terms.

## Transcript

The full transcript is
[`transcripts/transcript_kFajz5bNO6M.md`](transcripts/transcript_kFajz5bNO6M.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
