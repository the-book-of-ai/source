---
video_id: "ZsnFX5mEJ4s"
title: "OpenRouter is Quietly Giving Nerfed AI Model (STOP Using Wrong Endpoint)"
channel: "Kai"
speaker: null
published: 2026-10-05
url: "https://www.youtube.com/watch?v=ZsnFX5mEJ4s"
duration: "PT14M18S"
topics:
  - inference providers
  - model routing
  - quantization
  - agents
  - inference cost
---

# OpenRouter is Quietly Giving Nerfed AI Model (STOP Using Wrong Endpoint)

## One-sentence summary

Kai argues that models served through OpenRouter usually feel "nerfed" not because of hidden quantization — many labs ship FP4 weights themselves — but because price-based routing sends requests to endpoints with truncated context, capped output tokens, broken tool calling, or unfavorable cache pricing, and that pinning verified providers fixes most of it.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:11–02:50]** OpenRouter is a routing layer over roughly 50 inference providers and takes a 5.5% cut; it does not run models itself. By default it picks providers by price using inverse-square weighting, so a provider at $1 per million tokens is nine times more likely to be picked than one at $3.
- **[02:50–04:22]** The speaker counted 335 endpoints across 54 providers for 27 open-weight models: 54 endpoints serve 4-bit precisions and another 120 (35%) list precision as unknown, while OpenRouter's own docs warn quantized models may degrade on some prompts and that requests route by price.
- **[04:22–05:40]** Many FP4 labels are the lab's original weights, not a downgrade: Kimi K3 ships in MXFP4, GPT-OSS 120B stores its MoE weights in MXFP4 with all evaluations run at that precision, and DeepSeek V4 Pro's config sets its expert dtype to FP4. On Kimi K3 the cheapest provider, Morph, is tagged FP8 and charges 39% less on output.
- **[05:40–07:35]** Endpoint differences are real but come from limits, not bits: Artificial Analysis scored Nebius at 100% and Deep Infra at 73% on GLM 5.2, both labeled FP4. Cited examples include Llama 3.3 70B served with 12,288 context tokens versus 131,072 native, output caps as low as 248 tokens, and GPT-OSS 120B capped at about 4,096 output tokens when a hard task may need over 32,000.
- **[07:35–08:24]** Across all 335 endpoints, 27 advertise less than half the model's context window, 19 cap output at 16,384 tokens or less, and 26 cannot call tools at all.
- **[08:24–09:14]** OpenRouter's Exacto routing, made default as auto-exacto for tool requests in March, cut GLM-5 tool-call errors by 88% (about 8% to 1%) and GPT-OSS 120B errors from 5.6% to 3.5% — implying the default router previously sent about 1 in 12 GLM-5 tool calls to endpoints that would break them. Only about 15% of requests include tools, so roughly 85% still route purely by price.
- **[09:14–10:51]** The price sort also ignores cache pricing: it weights listed input price about 95:5 against output while real usage is closer to 6:1, and DeepSeek's own endpoint has a 94.5% cache hit rate versus 51–69% for most third parties; the speaker cites an estimate of about $3.5M per year lost to this misalignment.
- **[10:51–12:06]** Quantization does matter where the original is higher precision: GLM 5.3 ships in FP8, yet 11 of its 42 endpoints are tagged FP4/NVFP4, seven of them charging at or above ZAI's own $4.40 per million output tokens, while Novita serves full FP8 at 30% of the lab's price.
- **[12:06–13:20]** The fix is a provider object pinning verified providers by order, `require_parameters: true`, an explicit max-token setting, and optionally a quantization floor — with the caveat that price sorting or floor suffixes opt out of auto-exacto, so the speaker recommends pinning providers for chat/cache work and leaving tool requests on the default. OpenRouter's activity log records which provider served each request.

## Concepts

- Price-based routing and inverse-square weighting
- Endpoint context and output-token caps
- Native vs provider-applied quantization (FP4, FP8, MXFP4, NVFP4)
- Tool-call routing (Exacto / auto-exacto)
- Cache pricing and cache hit rates
- Provider pinning and `require_parameters`
- Per-endpoint evaluation vs per-model benchmarks

## Relevance to the book

Supports Chapter 04's treatment of agent reliability and tool calling, where endpoint choice silently changes model behavior, and Chapter 05's practical stack guidance on configuring inference providers and auditing activity logs. Endpoint counts and prices are the speaker's snapshot from October 2026 and will drift quickly.

## Transcript

The full transcript is
[`transcripts/transcript_ZsnFX5mEJ4s.md`](transcripts/transcript_ZsnFX5mEJ4s.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
