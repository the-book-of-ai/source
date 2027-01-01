---
video_id: "SvBheXuKY8s"
title: "Microsoft’s new AI models & bots dominate the internet"
channel: "IBM Technology"
speaker: "Tim Hwang, Ambhi Ganesan, Sandi Besen, Rynne Whitnah"
published: 2026-06-19
url: "https://www.youtube.com/watch?v=SvBheXuKY8s"
duration: "PT39M41S"
topics:
  - agentic bots
  - web traffic
  - Microsoft AI models
  - mixture of experts
  - model cost optimization
  - AI in filmmaking
---

# Microsoft’s new AI models & bots dominate the internet

## One-sentence summary

On this Mixture of Experts episode, Tim Hwang, Ambhi Ganesan, Sandi Besen, and
Rynne Whitnah debate a Cloudflare study claiming agentic bots now generate
57.4% of global web requests, assess Microsoft's new MAI-Thinking-1 and
MAI-Image-1 models as a cost-and-safety play, and discuss AI-generated films at
the Tribeca Film Festival.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[01:14–02:16]** The panel opens on a Cloudflare-based study reported by
  CNET finding that generative AI bots generate 57.4% of web requests globally
  while humans account for 42.6%. Rynne Whitnah argues the number carries "a lot
  of asterisks," noting that bots have outnumbered humans on the web for a long
  time through web scrapers, search indexing, and data collection, and that
  agentic research requests are what the study is really capturing.
- **[03:05–04:04]** Sandi Besen argues the user experience is shifting rather
  than the internet being newly overrun: a research agent may hit twenty
  searches, and the format of information is changing to accommodate that, with
  documentation sites now publishing LLM-readable text files so agents do not
  have to parse HTML. Her claim is that the easier it is to supply context to
  agents, the more they will consume.
- **[05:20–08:56]** Ambhi Ganesan frames the impact in two areas: how
  information and ads are served to humans, and the still-unrealized agentic
  e-commerce workflow. He argues current bot traffic sits in the first category
  and that the commercial question is what this does to the advertising
  business, since news and journalism are funded by advertising. Rynne adds that
  a modern funding model for how an agent gives back to the sources it consumes
  is not yet figured out.
- **[11:20–12:44]** Microsoft announced its own first-party foundation models,
  including MAI-Thinking-1 and the image-generation model MAI-Image-1. Besen
  argues Microsoft is targeting a market segment around safety and regulation,
  where pre-training datasets are licensed and not distilled from another model,
  giving risk-averse and litigious industries a safeguard against copyright
  exposure.
- **[13:46–15:05]** Rynne Whitnah clarifies that MAI-Thinking-1 is a
  trillion-parameter mixture-of-experts model that activates down to 35 billion
  parameters, and argues the licensed-data and indemnification angle is a real
  differentiator. She frames it as an experiment in whether buyers will trade
  state-of-the-art performance for something safer and still performant.
- **[18:12–19:30]** Ganesan describes the model as "frontier-ish," roughly nine
  months to a year behind current state of the art, which he says is still good
  for the overwhelming majority of tasks. He argues wider model choice should
  push costs down, and notes that cost is top of mind for enterprises after a
  year of token budgets blowing out.
- **[26:28–27:43]** Hwang introduces a Verge review by Charles Pulliam-Moore of
  AI-generated films at the Tribeca Film Festival. Besen argues the framing
  forgets that CGI is already AI and that most Best Picture winners already
  contain AI elements, and predicts a split between AI as a developer-style
  tool for refining artistry versus prompt-and-pray generation.
- **[37:24–38:44]** Rynne Whitnah describes traditional software development as
  planning, building, and review phases, and argues these tools compress the
  build phase while tempting teams to also compress planning, producing a review
  phase she calls "the wall." She attributes the difficulty to alignment — a
  shared understanding among humans and agents about what is being built and why
  — and argues that moving effort to the front saves pain later.

## Concepts

- Agentic bot traffic versus human web traffic
- LLM-readable documentation and machine-facing web formats
- Advertising-funded content economics
- Agentic commerce workflows
- Mixture-of-experts architectures and active parameter counts
- Model routing and cost optimization
- Licensed pre-training data and indemnification
- AI as a tool in filmmaking versus a new art form
- Alignment and the review-phase bottleneck

## Relevance to the book

This episode supplies practitioner framing for several chapters. The bot-traffic
discussion in Chapter 05 is a concrete case of context engineering aimed at
machine consumers rather than humans, and the advertising and agentic-commerce
threads connect to the agentic workflows discussed in Chapter 04. The Microsoft
segment is directly useful for Chapter 02 and Chapter 03: it distinguishes total
parameters from active parameters in a mixture-of-experts model, and it makes
the case that licensing, data lineage, and indemnification are selection
criteria alongside benchmark performance. Ganesan's and Besen's remarks on model
routing, token budgets, and the trade-off between one-shot frontier calls and
cheaper models map onto the cost and evaluation discussions in Chapter 05. The
filmmaking segment extends the book's recurring argument that generative tools
compress production while shifting effort toward planning, review, and
alignment.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_SvBheXuKY8s.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
