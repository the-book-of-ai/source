---
video_id: "P0i3vYuJZH8"
title: "Your $200 ChatGPT Plan is now worth less!"
channel: "Kai"
speaker: null
published: 2026-10-28
url: "https://www.youtube.com/watch?v=P0i3vYuJZH8"
duration: "PT25M37S"
topics:
  - subscription pricing
  - coding agents
  - token economics
  - rate limits
---

# Your $200 ChatGPT Plan is now worth less!

## One-sentence summary

Kai argues that OpenAI's cut to Codex usage for the $200 Pro plan, effective October 30, is not a flat 50% for everyone: the size depends on the model, the baseline month and the user, and OpenAI's help page gives no numbers. He says the near-daily usage resets during the October 28-day run had masked the change. His recommendations: default to a cheaper model, trial the new mid-tier model, spend the one-time credits deliberately, and judge the plan on the first clean week in November.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–03:00]** Codex usage for Pro 200 subscribers halves on October 30, from a 20x allowance to 10x, and GPT-6 Pro messages drop from 200 to 100 a week. The speaker says the effect is not uniform: about 24% for some users, zero for others, and close to 85% for a group of power users.
- **[03:00–05:05]** The change was announced in a post by Thibault Sottiaux, who runs Codex (about 17 million views on X) and an email to grandfathered subscribers. OpenAI's help page, the speaker notes, says only that new plans get a "lower" allowance, with no multiplier or size.
- **[05:05–07:16]** On October 4 Sottiaux announced a 28-day run in which OpenAI would either ship an improvement or reset every user's meter each day. A community tracker logged 12 reset days from October 5 to 27. The speaker's ceiling case, a heavy user who drained the meter before every reset, is about 4.7 times the plan's allowance, though he says this is not typical. When the run ends on November 1, his example user moves from near-daily Codex use to roughly one day a week.
- **[07:16–08:54]** OpenAI's counterargument, as the speaker summarizes it: the new plan nets out at half the API spend but still gets more work done than a month earlier. The reasons given are that the 5-hour window will not return on Pro, and that API prices have been cut (GPT-6 Soul and Luna at half their predecessors' prices). The speaker accepts this for some models.
- **[08:54–10:59]** Codex bills in credits, and the speaker finds every rate-card figure is exactly 25 times the API list price, so the allowance is effectively an API-dollar budget. GPT-6 Astra's price is unchanged at $10 input and $50 output per million tokens, so Astra gets a straight 50% cut. SemiAnalysis, as cited, found about 96.6% of tokens in a coding session are cached reads, so the cached-input price drives most of the cost.
- **[10:59–12:33]** For GPT-6.1 Soul, cached-input prices fell from 40 cents to 20 cents to 10 cents per million tokens, cutting a million-token agent run from about 57 cents to about 19 cents. Against August, the baseline Sottiaux uses, the budget buys about 1.5 times the tokens; against the last week of September, it buys about 76%, a 24% cut. The speaker's point: the baseline month determines the answer.
- **[12:33–15:35]** GPT-6.1 Tera, launched October 26, is priced at half of Soul on every line ($1 input, $5 output, 5 cents cached), so the token-equivalent cut is zero. On Artificial Analysis, Tera at high effort scores 42 against Soul at high (50); Tera at max reaches 51 at higher cost. Per task, Astra at high scores 55 at about $3.24, Soul at max scores 55 at about $1.27, and Tera at max scores 51 at about 96 cents. Astra at max scores 57, which no GPT-6.1 model reaches, and the speaker treats that gap as the main caveat.
- **[15:35–18:35]** Grandfathered subscribers get a one-time grant of 62,500 credits (about $2,500 of API value) that expires December 31. The speaker cites SemiAnalysis as putting the cut at roughly $2,084 a month of usage value; over the two months to expiry that is about $4,300, of which the grant covers about 58%. Current plans are Plus at 1x for $20, Pro 100 at 5x for $100, and Pro 200 at 10x for $200, which now give equal usage per dollar. The new $500 Pro tier holds about 21% more Astra usage than the old $200 plan, per SemiAnalysis.
- **[19:09–21:24]** The speaker's central complaint is the gap between how much changed and how little was documented. The resets were never on a plan page, but after months of use people built workflows around them. He cites Sottiaux's reported offer of 2x usage in exchange for restoring the 5-hour window, which most Pro users reportedly declined in favour of spending the weekly allowance at once.
- **[21:24–25:21]** The speaker's steps: nothing carries over, so use the allowance before the change; make Soul the default and reserve Astra for tasks where Soul demonstrably fails; trial Tera for a week on real work (he suggests 70–80% of Codex work may run fine on it); spend the credits on high-stakes work before December 31; judge the plan on the first clean week in November; and compare Claude Max 20x with Pro 500 if limits still bind. He stays on Pro 200 for now.

## Concepts

- Codex credits and the 25x API-dollar rate card
- Cached input vs output tokens in agent bills
- Cost per token vs cost per completed task
- Weekly allowance vs the 5-hour window
- Undocumented usage resets as a product behavior
- Model tiers (flagship, everyday, cheaper) and their capability gaps

## Relevance to the book

This source fits Chapter 04 (Agents and Harnesses): agent loops re-read the codebase on every turn, so cached-input pricing dominates what agentic coding costs. It also supports Chapter 02 (Models) on model tiers and on why benchmark score and cost per task can point in different directions, and Chapter 05 (Building a Working Stack) on evaluating a model against your own workload. The numbers are the speaker's arithmetic on OpenAI pricing, Artificial Analysis and SemiAnalysis figures as of late October 2026. The transcript spells two model names inconsistently ("Tera"/"Terra" and "Soul"/"sole"); this summary uses "Tera" and "Soul", so check OpenAI's current model list before citing.

## Transcript

The full transcript is
[`transcripts/transcript_P0i3vYuJZH8.md`](transcripts/transcript_P0i3vYuJZH8.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
