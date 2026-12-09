---
video_id: "FWShtLCP4OY"
title: "Your AI Subscription Is Now Worth Less"
channel: "Kai"
speaker: null
published: 2026-09-10
url: "https://www.youtube.com/watch?v=FWShtLCP4OY"
duration: "PT13M0S"
topics:
  - coding agents
  - subscription pricing
  - token cost
  - claude code
---

# Your AI Subscription Is Now Worth Less

## One-sentence summary

Kai argues that consumer AI coding plans sell an unpublished share of capacity — a 5-hour session plus a weekly cap — rather than a fixed token allowance, so how fast the quota burns is largely set by the user's own defaults. A fresh session already loads 20,000–30,000 tokens before typing, unused MCP servers add 10,000–20,000 tokens each per turn, and extended thinking billed as output is the main drain. Measuring the floor, pruning MCP servers, lowering reasoning effort, fetching markdown instead of HTML, and writing sharper prompts can reclaim much of that capacity.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:01–02:07]** The speaker's $200/month Max 20x plan hit its weekly cap on a Thursday; Anthropic's Pro and Max plans publish no token count, only a 5-hour session and a weekly cap denominated as a share of usage, while OpenAI's Codex range of 5–225 messages per 5-hour window is described as too wide to be real transparency.
- **[02:07–03:45]** Before any typing, a Claude Code session loads the system prompt, CLAUDE.md, memory files, and skill descriptions at roughly 20,000–30,000 tokens, and each connected MCP server adds about 10,000–20,000 more; the speaker's three-server setup put the floor near 70,000 tokens, re-read on every turn.
- **[03:45–05:23]** Reading that overhead is cheap (about 3.5M read tokens over 50 turns, under $1 at cached rates); what empties the week is output at roughly $50 per million tokens versus $10 input, with extended thinking on by default and billed as output, and dropping reasoning effort from high to medium reportedly cut token use about 45% with no meaningful quality loss on most tasks.
- **[05:23–07:51]** Anthropic's September 3 limit-reset and low-priority mode add no tokens, only change when or how fast allowance is spent, while the Max 20x weekly cap was quietly raised 17%; the September 8 class action cited in the video alleges one 5-hour session consumed 15% of a weekly quota (about 6.5 sessions, or ~33 working hours, per week) and that Max 20x delivers about 6–8× Pro in practice rather than 20×, with a dismissal hearing on November 6.
- **[07:51–09:28]** One fetched raw HTML page averages about 38,000 tokens versus about 2,800 as clean markdown (13×); GitHub Copilot's June 1 switch to metered credits, cushioned by promotional credits through August, is offered as a preview, with cited developers going from $29 to $750 and $50 to $3,000 per month in September.
- **[09:28–12:53]** The recommended fixes, in impact order, are: check the session floor with the usage command, disconnect stale MCP servers (about 15,000 tokens per turn saved in the speaker's case), set reasoning effort per task instead of leaving it on high, fetch markdown rather than HTML, and write specific prompts; none of this matters much for light $20-plan use.

## Concepts

- Session windows vs weekly caps as unpublished fractions
- Per-turn context floor and MCP server overhead
- Output and reasoning tokens as the real cost driver
- Reasoning effort as a user-controlled budget lever
- HTML vs markdown fetch cost
- Metered-credit transitions after promotional periods

## Relevance to the book

Directly supports Chapter 04's agent-cost and context-management guidance and Chapter 05's practical setup advice for coding agents: audit connected tools, tune reasoning effort, and control fetched-content format. Pricing, lawsuit, and consumption figures are the speaker's account as of 2026-09-10 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_FWShtLCP4OY.md`](transcripts/transcript_FWShtLCP4OY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
