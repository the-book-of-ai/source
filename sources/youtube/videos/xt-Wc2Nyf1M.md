---
video_id: "xt-Wc2Nyf1M"
title: "$200 for ChatGPT, Claude or Gemini? I Did the Math"
channel: "Kai"
speaker: null
published: 2026-11-03
url: "https://www.youtube.com/watch?v=xt-Wc2Nyf1M"
duration: "PT24M22S"
topics:
  - ai subscriptions
  - pricing
  - token economics
  - coding agents
---

# $200 for ChatGPT, Claude or Gemini? I Did the Math

## One-sentence summary

Kai argues that the widely shared claim that Claude's $200 plan delivers 5.6 times the compute of ChatGPT's is an artifact of pricing usage in API dollars, which mixes real volume with per-token price differences. Using per-task costs at matched benchmark quality, he finds Claude still ahead on task volume at default settings (about 1.6 times), but the ranking flips at maximum effort, Google's plan is unmeasured, and the top tier has no volume discount, so most people likely do not need a $200 plan. His conclusion is that a fair comparison must hold model tier, effort setting, and task type constant and measure finished work rather than spend.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:37–02:31]** SemiAnalysis bought the $200 Claude Max and ChatGPT Pro plans, ran agent workloads, and priced the usage at API list prices. The result was about $11,726 a month of API value for Claude Max 20X against $2,084 for ChatGPT Pro 200, a 5.6× gap that most coverage led with.
- **[02:31–06:44]** The three $200 plans do not share a unit. ChatGPT Pro 200 has only a weekly allowance, and OpenAI no longer publishes its size; a Codex maintainer is quoted at roughly 10 times Plus. Claude Max 20X is 20 times Pro per 5-hour session plus a weekly cap, and its flagship model can use only half the weekly allowance. Google AI Ultra 20X ($199.99) is advertised at 20 times AI Pro but has no published measurement.
- **[06:44–08:04]** Readings were repeated until stable within 5%, and the roughly 5.6× ratio held at every tier ($1,178 vs $211 at $20; $5,725 vs $1,055 at $100). The speaker notes that Anthropic raised Opus allowances by about 20% while OpenAI cut the new Pro 200 allowance on September 29.
- **[08:04–09:28]** About 96.6% of agent tokens are cache reads, meaning the codebase rescanned each turn, and only 0.3% are newly written code. Opus's cache-read price is double the mid-tier GPT model's, so per-token price accounts for about half of the 5.6× figure. On raw token volume, Max holds about 29 billion tokens a month against about 10 billion for Pro, a 2.8× gap.
- **[09:28–11:08]** There is no volume discount: Claude works out to about $58.90 of Opus value per dollar at every tier, and ChatGPT about $10.55 per dollar. The 20X mainly buys burst capacity, with about 1,740 million tokens possible in one 5-hour window against about 6,579 million per week.
- **[11:08–13:55]** Using Artificial Analysis per-task costs at a matched quality score of 51, Opus at medium effort costs $1.34 per task against $0.39 for the GPT mid-tier model at its comparable setting. That gives roughly 8,750 vs 5,340 tasks a month, about 1.6× rather than 5.6×. At max effort, Opus scores 58 at $5.98 per task and the GPT model scores 52 at $0.72, so the task count flips in OpenAI's favor (about 1,960 vs 2,890 a month).
- **[14:46–16:01]** At flagship level, Claude's Fable and OpenAI's Astra score the same at 53 on the benchmark. Fable is $5.98 per task (about 416 tasks a month on the Claude plan), and Astra at max is $3.26 (about 889 a month). If the grandfathered allowance applies, Astra reaches about 444, roughly level with Fable.
- **[16:43–17:59]** SemiAnalysis did not meter Google's plan. The only public reading is one Reddit tester who ran three tasks on the $20 AI Pro plan, using 66% of the week, where Gemini scored 56 against about 87 for Opus and the GPT model. The API price of $1.99 per task is a launch price that the speaker says doubles on December 1.
- **[18:48–20:54]** The ranking has flipped within a few months: SemiAnalysis's June figures put ChatGPT Pro about 1.75× ahead of Claude Max, and October figures put Claude 5.6× ahead. An unannounced Anthropic A/B test gave some accounts a 19% larger 5-hour window but a 20% smaller weekly cap, worth about $9,385 instead of $11,726. A chat-heavy workload would lower the Claude estimate to about $9,200.
- **[20:54–23:05]** For chat-heavy use, the $20 plan may be enough, and the $100 Max 5X tier (about 4,270 Opus tasks a month at medium effort) already covers most heavy users. For agent-heavy coding that regularly hits the ceiling, Claude Max 20X leads on volume at medium effort. The speaker recommends paying monthly, measuring your own week before renewing, and checking the effort setting before comparing any two plans.

## Concepts

- API-equivalent value: the dollar-denominated metric SemiAnalysis used, which measures spend rather than finished work
- Cache reads vs. newly written tokens in agent loops
- Allowance windows: 5-hour session limits vs. weekly caps
- Effort settings (medium vs. max) and how they change cost per task
- Cost per task vs. cost per token at matched benchmark quality
- Volume discounts across subscription tiers

## Relevance to the book

Supports the model-selection and effort-setting discussion in Chapter 02, since per-task cost at matched quality is a more useful comparison than benchmark score alone. The cache-read finding is directly relevant to the token economics of agent loops in Chapter 04, and the argument for measuring finished work rather than spend fits the evaluation material in Chapter 05. The numbers are the speaker's relay of SemiAnalysis and Artificial Analysis estimates as of November 2026, and the speaker himself expects them to change; recheck before citing.

## Transcript

The full transcript is
[`transcripts/transcript_xt-Wc2Nyf1M.md`](transcripts/transcript_xt-Wc2Nyf1M.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
