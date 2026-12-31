---
video_id: "FVXDXi4es8E"
title: "IBM’s cloud collab, Meta’s Muse Glimmer & OpenAI’s upcoming Astra model"
channel: "IBM Technology"
speaker: "Tim Hwang, Chris Hay, Rynne Whitnah, Volkmar Uhlig"
published: 2026-08-14
url: "https://www.youtube.com/watch?v=FVXDXi4es8E"
duration: "PT36M33S"
topics:
  - AI infrastructure
  - open-weight models
  - local inference
  - model routing
  - cybersecurity
  - inference economics
---

# IBM’s cloud collab, Meta’s Muse Glimmer & OpenAI’s upcoming Astra model

## One-sentence summary

The Mixture of Experts panel discusses IBM's partnership with Together AI to
offer next-generation NVIDIA chips at industrial scale, Meta's open-weight
Muse Glimmer as a capable 30B dense model that runs on a laptop, and OpenAI's
decision to hold back its Astra model over cybersecurity capability concerns,
with the panelists arguing that open models are the safer and more competitive
path forward.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:53–02:17]** Tim Hwang introduces the story: IBM is teaming with
  Together AI and NVIDIA to make the B300 generation of chips publicly
  accessible. Volkmar Uhlig explains that these systems are designed
  differently from traditional cloud environments because they need
  high-speed networks, redundancy so a single node failure does not take down
  the system, plus power, cooling, network capacity, and storage build-out.
  IBM has run large training clusters internally and is now entering the
  market through the Together AI partnership.
- **[02:17–03:33]** Uhlig frames the shift as AI moving from an esoteric
  technology to industrial-scale computing, which he says requires industrial
  scale deployments and cost optimization. He argues it is capital intensive
  and technologically hard, and that putting GPUs under a desk is a different
  problem from putting 10,000 GPUs into a data center.
- **[04:24–05:27]** Chris Hay argues there is still space for neo clouds
  because they operate under fewer constraints, can be more innovative, move
  faster, and adopt more agile architectures, while large industrial cloud
  providers invest over long horizons and must handle changing model
  architectures at speed and scale. He also observes that AI providers
  increasingly demo custom AI chips alongside model releases, which he does
  not think is a coincidence.
- **[06:36–08:00]** Uhlig argues the chip plays are partly a diversification
  and supply-chain play, and partly a data-center efficiency and cost
  advantage. He describes a chicken-and-egg dynamic: models are designed for
  specific hardware, hardware is adjusted to models, and once assets are on
  the books they must be run for roughly five years, after which models get
  designed for the owned fleet — something he says only works if you control
  the supply chain.
- **[08:00–09:34]** Uhlig claims AWS currently runs at a 43% profit margin and
  argues that at large scale the elasticity a cloud provider sells is no
  longer beneficial, since a large operator can run its own baseline load more
  efficiently and use a cloud for the remainder. He also argues that
  inferencing capacity can be shifted into training phases and back testing,
  making an integrated "factory of AI" economically sensible.
- **[10:22–11:16]** Uhlig reports that per-zone load shows roughly a 3x
  difference between day and night cycles, while worldwide fluctuation is
  about 20–30%, so load shifting between data centers can even it out. He
  notes that data sovereignty requirements in regulated industries make load
  shifting tricky, and that providers use batch processing — typically with
  24-hour guarantees — to backfill interactive daytime workloads and even out
  GPU utilization.
- **[13:28–15:29]** Hay calls Muse Glimmer one of the best small models you can
  run: a 30-billion-parameter dense model, which he notes is a change from
  mixture-of-experts designs. He says it ran at around 30–40 tokens per second
  on his Mac M3 and about 10 tokens per second on his M2, credits speculative
  decoding with a "flash drafter" mini model, notes the provided quantization
  levels and optimization for roughly 24GB machines, and describes context
  handling that focuses on the last ~2000 tokens while periodically attending
  to the whole context — techniques he says are shared with Google's Gemini
  and Gemma models.
- **[15:54–16:20]** Hay says the model is clearly designed for agentic use,
  with emphasis on research and tool calling, and jokes that he has become a
  Meta fan as long as the models keep coming.
- **[19:17–21:12]** Uhlig predicts dense models will run on smaller devices
  for privacy and offline reasons, while mixture-of-experts models need many
  concurrent requests and large memory to hold experts, so individuals and
  small companies will rent hosted infrastructure. He says agent workloads
  will push toward specialized smaller models to keep costs in check, with
  model routers deciding where a request goes, and larger models reserved for
  advanced reasoning.
- **[24:19–25:27]** Tim Hwang describes OpenAI's blog post, "Responding to the
  Next Frontier of Critical Cyber Capabilities," as announcing that Astra is
  being held back over concerns. Hay responds sympathetically, saying that
  after a major incident it is sensible to update cybersecurity procedures for
  training models, and that the speed and scale of cybersecurity is the key
  issue.
- **[28:30–29:50]** Uhlig frames the situation as a phasing problem among
  cybersecurity defenders, government actors, and industrial espionage, where
  labs may work with agencies to give defenders a temporary advantage. He
  describes it as a cat-and-mouse game that has been offloaded from human
  experts into AI labs, and also notes the marketing angle of announcing that
  your model is too dangerous to release.
- **[33:25–35:28]** Hay argues that open is necessary: if only some actors
  have access to the best models, others cannot defend themselves, and without
  open models closed-model prices rise — he claims recent API token pricing
  pressure eased because open models became capable again. He cites Hugging
  Face reaching for a Chinese open-weight model when closed providers would
  not help, and predicts that open will eventually overtake closed models.

## Concepts

- Industrial-scale AI infrastructure and inference clusters
- Neo clouds versus hyperscalers
- Custom AI chips and vertical integration
- Data sovereignty and load shifting
- Batch processing as GPU utilization backfill
- Dense versus mixture-of-experts architectures
- Speculative decoding and quantization for local inference
- Model routing and cost-driven model specialization
- Open-weight ecosystems and cybersecurity capability thresholds

## Relevance to the book

This episode supplies concrete context for Chapter 03 (running models
locally): the panel's discussion of a 30B dense model, quantization levels,
speculative decoding, and memory footprints illustrates the trade-offs of
on-device inference. It also supports Chapter 02 and Chapter 05 by framing
model routing, specialized smaller models, and cost-per-token economics as
architectural decisions rather than afterthoughts. The Astra discussion is
useful for Chapter 04 and the appendices, where capability thresholds,
guardrails, and the security posture of agentic systems are treated as
deployment concerns.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_FVXDXi4es8E.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
