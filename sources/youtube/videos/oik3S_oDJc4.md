---
video_id: "oik3S_oDJc4"
title: "Is OpenCode Go a scam? (Stop Using)"
channel: "Kai"
speaker: null
published: 2026-11-04
url: "https://www.youtube.com/watch?v=oik3S_oDJc4"
duration: "PT29M11S"
topics:
  - hosted inference
  - pricing
  - agents
  - prompt caching
  - benchmarks
---

# Is OpenCode Go a scam? (Stop Using)

## One-sentence summary

Kai concludes that OpenCode Go is not a scam: it resells DeepSeek V4.1 Flash at a fraction of list price, and on average the served model matches DeepSeek's own API. The problems are inconsistency rather than fraud (routing across eight configurations, a long-context tail that fails for about one request in eight, cache-hit gaps that shrink the budget, and weak disclosure), which hit hardest in long, unattended agent sessions. He recommends direct DeepSeek API for paid, multi-turn work, Go for hobby and short-session use, and a two-number check (per-request allowance and cache-hit rate) before relying on it.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–02:43]** The complaint: coding sessions on Go went in circles, and a YouTuber (M Dash) who paid $40 a month switched to DeepSeek's direct API and cancelled. Go is $10 a month (Go Plus $40, Teams $20 per seat) for about 30 models. Limits are dollar budgets per model at that model's token price: $100 of DeepSeek V4 Flash on the $10 plan. The service's own estimate is about 43,330 requests per 5-hour window.
- **[02:43–05:08]** The strongest case against Go: M Dash's side-by-side on the same model name; comment-section reports of loops; a DeepSeek budget that changed at least four times since mid-August (one user's 5-hour estimate fell from 31,650 to 3,800, an 88% cut); provider names removed from the site in July with no change log; and an October security incident affecting 1.4% of users, those who had linked outside API keys.
- **[05:08–09:16]** Quantization and benchmarks: DeepSeek already ships expert weights at 4-bit, so a hidden extra squeeze would show in benchmarks, and M Dash later retracted the "quantized" claim. A developer who ran 300 SWE-bench Verified tasks got 283 solved on DeepSeek's API and 281 on Go. The OpenCode founder's seven-benchmark chart puts Go's configurations between 89.3 and 90.8 against 90.5 on DeepSeek's API. Traffic is the catch: one request goes to one of eight configurations; config one takes 58%, and direct DeepSeek takes 0.1%.
- **[09:16–10:53]** The long-context tail: on a 100,000-token test, five configurations and DeepSeek's API score 100, while configurations six and seven score 66.7 and 73.3. Together they carry 12% of Go traffic. OpenCode says they will be removed, but no public audit exists. Kai notes the docs assume a typical request carries about 71,700 input tokens, so heavy agent sessions hit this tail.
- **[10:53–12:42]** Speed: the same task took 3 hours 25 minutes on Go versus 45 minutes on DeepSeek's API, with outputs within 1% (224,378 vs 226,572 tokens). The p95 first-token latency was identical (7.57 s vs 7.58 s), but the mean was 8.08 s vs 4.24 s, driven by two stalls of 195 s and 256 s.
- **[13:11–15:09]** Cache economics: fresh input costs 50 times a cache hit on DeepSeek's price card. One test measured cache hits at 96% on Go versus 99.7% on the direct API, against the 99.4% assumed in OpenCode's estimate. Kai says that gap cuts the estimate from 43,330 requests to about 24,300. One job cost 58 cents on the API and 89 cents on Go (Kai says 55% more; the quoted figures give about 53%). M Dash measured 97.9% versus 99.1%.
- **[15:09–17:43]** Two leaks in the bill: clients that do not send the `X-OpenCodeSession` header lose sticky routing and so miss cache hits, and the test harness used is on the documented list of problem clients. Reasoning tokens made up 51.2% of Go's output against 39.2% on the direct API, which Kai says means about 25% more output tokens per useful answer, billed at the output rate (200 times a cache hit).
- **[18:31–21:13]** The math and the economics: on the worst measured day, $10 on the direct API pays for about 17 of that job and $10 on Go for about 112, so Kai says the allowance is still worth about $65 of direct usage. With about 301,018 subscribers (an August dashboard figure), revenue is about $3 million a month; full use at list price would cost about $30 million. The plan works only because average use is well below the cap, which is offset by bulk and reserved capacity.
- **[21:13–25:39]** Budgets and communication: the DeepSeek budget rose from $30 to $60, $80 and $100 between August and the video, and a user's estimate once dropped by 88%. Go Plus gives $200 of DeepSeek for $40, and Kimi K3 on Go gives roughly 490 requests a month at its listed price. OpenCode refuses a second Go subscription on one account. Kai cites vague answers on third-party providers (May), provider names removed (July), a privacy table that changed, a checkpoint update about six hours after a user noticed the old model (October 19), and a breach disclosed afterward.
- **[26:05–28:36]** Verdict: "not a scam", because Go delivers more tokens per dollar than the direct API and the model is the same on average, but it does not sell consistency. The people it is wrong for are long, unattended, multi-turn agents past about 100,000 tokens and anyone billing by the hour. Check two numbers from each response: the per-request allowance cost, and the cache-hit count. Pay monthly.

## Concepts

- Per-model dollar budgets as a usage allowance
- Cache-hit versus fresh-input pricing
- Sticky session routing (`X-OpenCodeSession`)
- Reasoning tokens billed as output
- Traffic-weighted averages versus tail latency and tail quality
- Subscription economics (average use versus maximum use)
- Quantization claims versus measured benchmark deltas

## Relevance to the book

Chapter 04 (Agents and Harnesses) benefits most: multi-turn context growth makes cache-hit rate and tail reliability decide the cost and success of agent loops. Chapter 06 (Miscellaneous Tools) covers hosted coding-agent subscriptions and how their routing changes what a model name means. Chapter 02 (Models) gets the point that the same model name can hide different providers and checkpoints. Chapter 05 (Building a Working Stack) can use the average-versus-tail evaluation pattern. The figures are the creator's, drawn from third-party tests and a company chart, and several are unaudited.

## Transcript

The full transcript is
[`transcripts/transcript_oik3S_oDJc4.md`](transcripts/transcript_oik3S_oDJc4.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
