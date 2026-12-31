---
video_id: "IRtSdLX_Obw"
title: "Why Does AI Need Access to the Web?"
channel: "IBM Technology"
speaker: "Ariel Shulman"
published: 2026-08-30
url: "https://www.youtube.com/watch?v=IRtSdLX_Obw"
duration: "PT19M3S"
topics:
  - knowledge layers
  - web data infrastructure
  - retrieval and grounding
  - hallucination
  - AI agents
  - data freshness
---

# Why Does AI Need Access to the Web?

## One-sentence summary

Ariel Shulman argues that pre-trained models freeze their knowledge at
release time, so reliable AI systems need a knowledge layer fed by a
specialized web data infrastructure layer that delivers grounded, deep,
fresh, correctly formatted, and timely data at inference time.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:38]** All LLMs share a limitation: they are pre-trained, and
  their knowledge grows during training then flatlines once the model is
  released. A pre-trained model is a snapshot whose weights freeze on the
  last day of training, while the world keeps changing through new
  products, prices, laws, and news.
- **[01:13–02:39]** Shulman frames hallucination as a missing-knowledge
  problem rather than a model-intelligence bug: asked about a new phone it
  has never seen, the model may assemble a convincing answer from blog
  posts it read during training. Humans usually notice and ignore the
  error, but agents do not have a human reviewing every answer.
- **[02:39–04:25]** AI agents can fail confidently, at scale, and very
  fast, because they lack the shame, intuition, and hesitation that make
  humans slow down. In his example, an agent recommending purchasing
  decisions for an electronics company acts on the fabricated answer and
  recommends buying components.
- **[04:25–05:29]** With multiple agents — for instance marketing and
  finance agents — one agent's incorrect reasoning is passed downstream,
  and other agents compound the mistakes quickly and with a root cause
  that is hard to find. Shulman claims the biggest failures in production
  AI systems are not about intelligence but about bad data: garbage in,
  garbage out (GIGO).
- **[05:29–07:16]** He argues the most impactful next leap is not a larger
  model but connecting the model to the real world through a live
  knowledge layer. Direct scraping by the knowledge layer is unreliable
  because sites use CAPTCHAs and anti-bot technologies, the web was
  designed for humans, and raw HTML is heavy and hard for LLMs to
  understand — so a specialized web data infrastructure layer is needed.
- **[08:12–09:36]** Trustworthy web data requires five elements. The first
  is being grounded: every claim needs a citation, as with Wikipedia,
  otherwise users cannot trust the answer. The second is depth: snippets
  are not enough, and the model should receive full pages, documents, and
  datasets plus metadata such as field names and formats.
- **[10:14–12:49]** The remaining elements are freshness, formatting, and
  timeliness. Shulman cites a museum his agent recommended that had closed
  three months earlier, and notes different resolutions for different data
  (minutes for pricing, hours for news, days for laws). Raw HTML is
  token-expensive and noisy, so the infrastructure layer should convert it
  to token-efficient formats like Markdown or structured JSON. Latency is
  a key feature, not a footnote — sometimes seconds, sometimes
  milliseconds.
- **[13:55–15:55]** E-commerce data decays much faster than blog posts. In
  his price-comparison example, a product scraped as in stock at $50 sells
  out before user Joe queries the agent, and Joe loses trust when the
  retailer site shows it unavailable. He recommends caching static product
  specifications and descriptions while refreshing prices and stock
  availability at the time of inference.
- **[17:25–18:32]** With the web data infrastructure layer added, it
  handles bot detection, avoids disinformation, and delivers grounded,
  deep, fresh, formatted, and timely data. Shulman concludes that the
  hardest part of building reliable AI systems is not the model but the
  data layer underneath it, working at scale in real time against a web
  built for humans.

## Concepts

- Knowledge layer and real-time context at inference
- Web data infrastructure layer
- Garbage in, garbage out (GIGO)
- Hallucination as missing knowledge
- Grounding and citation
- Data freshness decay and refresh cadence
- Token-efficient formatting (Markdown, structured JSON)
- Latency as a first-class requirement
- Multi-agent error propagation

## Relevance to the book

This source supports Chapter 05's context engineering and evaluation
material by naming the retrieval and data-supply layer beneath an agent
stack, and Chapter 04's discussion of agent failure modes: confident
errors, compounding mistakes across agents, and the absence of a human
reviewer. The five trust properties — grounded, deep, fresh, formatted,
timely — give a concrete checklist for evaluating retrieval pipelines and
for deciding what to cache versus refresh at inference time. It also
reinforces Chapter 03's point that a model's weights are a snapshot, so
currency must come from the surrounding system rather than the model.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_IRtSdLX_Obw.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
