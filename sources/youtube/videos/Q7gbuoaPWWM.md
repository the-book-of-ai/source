---
video_id: "Q7gbuoaPWWM"
title: "ChatGPT Ada Made Everyone Shocked but..."
channel: "Kai"
speaker: null
published: 2026-12-22
url: "https://www.youtube.com/watch?v=Q7gbuoaPWWM"
duration: "PT30M40S"
topics:
  - frontier models
  - ai news
  - kernels
  - local inference

# ChatGPT Ada Made Everyone Shocked but...

## One-sentence summary

Kai examines OpenAI's restricted Voyager program and its first model, GPT Ada (rendered "GPT-8a" in the captions), and argues that public models already match it on an outside expert exam overall and in several fields, so most users need not change subscriptions or hardware.

## Key claims

These are the creator's claims, summarized from the transcript; they have not been
independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript. Auto-captions render the model name as "GPT-8a"/"GPT-8"/"GPT Ada" and garble others ("Lama CPP", "Quen 4"); the summary uses "GPT Ada" as the title does.

- **[00:01–03:29]** On December 21st OpenAI announced Voyager, an application-based program giving selected companies and labs access to unreleased models, starting with GPT Ada. OpenAI claims a processor core with about five times the reference throughput, a JavaScript engine built in two days, and kernel work cutting a $100 million hardware bill to as little as $28 million. GPT-6.3 Astra is the best publicly available OpenAI model.
- **[03:29–07:42]** On SemiAnalysis's GDPX exam (206 expert tasks), GPT Ada scored 33.6% and the public Claude Opus 5.6 scored 33.7%; the two ran in different harnesses and modes. GPT Ada led in quant trading (76.1 vs 45.6), materials (64 vs 49.6) and hardware design (56.1 vs 44.4), while Astra was within five points on quant trading and materials. Claude Sonnet 5.6 led software engineering at 66.7.
- **[07:42–12:48]** GPT Ada's agents rewrote kernels; OpenAI says SemiAnalysis checked the results, and that its code raised throughput of Astra and Codex by more than 30%. Kai could not find the kernels publicly. With the new code, older GB200 systems beat the best public Vera Rubin setup on cost above 300 tokens per second per user, and AMD's MI355X beat the best public GB200 setup per dollar by up to 2.09×. The optimized model was Moonshot's open Kimi K3.1 Pro, about 1.56 TB to download.
- **[12:48–16:28]** On an RTX 5060 Ti 16 GB, Weights and Wonders measured Qwen 4 35B at 47 tok/s with llama.cpp defaults and 189 with Basalt; tuned llama.cpp reached 82. Kai summarizes 162 user-submitted Basalt results. OpenAI's kernel test scored GPT Ada 95.2% and Astra 90%; DeepSeek V4.1-1214 is downloadable.
- **[16:28–20:16]** Some demos are credited to a "candidate model for Voyager" rather than GPT Ada. The RISC-V core result is an estimate with no physical chip, and the two-day JavaScript engine involved about 70 agents, around 270 processors and over a terabyte of memory. Kai recommends giving local agents runnable checks and a few hard rules.
- **[20:16–25:21]** GPT Ada and Astra share the same safety ratings; OpenAI cites chips, kernels and robotics as reasons for restriction. Epoch AI gives GPT Ada a provisional 178 versus 172 for GPT-6.2 Astra. Reports describe possible paid access to unreleased models. Anthropic's Opus 5.6 filters pre-training research requests.
- **[25:21–30:10]** Open models trail on GDPX: DeepSeek V4.1 Flash 1214 scored 6.5% and Kimi K3.1 Pro 6.3%. Kai notes Nvidia's agreement to buy Hugging Face for about $12.9 billion and advises keeping copies of relied-on models. He recommends Basalt for RTX 50 cards, Strata for older Nvidia or recent Radeon cards, and DS4 on high-memory Macs or DGX Spark, and advises against buying hardware because of Voyager.

## Concepts

- Restricted early-access model programs
- Expert-task benchmarks and harness differences
- AI-written GPU kernels and hardware cost
- Inference engines and quantization formats
- Test-driven agent loops
- Open versus closed model gaps

## Relevance to the book

This supports the model-landscape discussion in Chapter 02 and local inference choices in Chapter 03: restricted frontier models may lead public ones by months rather than generations, and engine and kernel improvements can raise performance on hardware users already own.

## Transcript

The full transcript is
[`transcripts/transcript_Q7gbuoaPWWM.md`](transcripts/transcript_Q7gbuoaPWWM.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
