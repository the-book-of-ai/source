---
video_id: "ESBMgZHzfG0"
title: "AI Periodic Table Explained: Mapping LLMs, RAG & AI Agent Frameworks"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-01-05
url: "https://www.youtube.com/watch?v=ESBMgZHzfG0"
duration: "PT16M51S"
topics:
  - AI taxonomy
  - LLM application architecture
  - retrieval-augmented generation
  - AI agents
  - guardrails
  - model adaptation
---

# AI Periodic Table Explained: Mapping LLMs, RAG & AI Agent Frameworks

## One-sentence summary

Martin Keen presents his own unofficial "AI periodic table," arranging prompts,
embeddings, models, retrieval, orchestration, validation, and emerging
capabilities into rows and families so that AI architectures and product pitches
can be decomposed into their constituent elements and reactions.

## Key claims

These are the speaker's claims and framing, taken from the timed transcript. The
table is explicitly presented as his personal take, not an official standard.

- **[00:00–00:52]** Keen states there is no official AI periodic table and that
  this is his own proposed structure, which he claims can be used to decode any
  AI architecture, product demo, or pitch by identifying which elements are
  used, how they connect, and what might be missing.
- **[00:52–03:46]** Row 1 holds the primitives: Pr (prompting), Em (embeddings),
  and Lg (large language models). Prompts sit in the reactive family G1 because
  changing one word changes the output; embeddings sit in the retrieval family
  G2 as numerical representations of meaning; LLMs sit in the models family G5,
  which he likens to stable noble gases that everything else reacts around. He
  argues everything else in AI is built by combining these three primitives.
- **[04:27–05:55]** Row 2 is compositions and row 3 is deployment. Fc (function
  calling) lets a model invoke tools such as a weather API before answering; Ag
  (agents) run think-act-observe loops until a goal is reached. He describes the
  reactive family's progression as control to action to autonomy.
- **[05:55–08:04]** Vx (vector databases) store embeddings for semantic search;
  Rg (RAG) retrieves context, augments the prompt, and lets the LLM generate a
  grounded answer, sitting in the orchestration family G3 — which has no row-1
  primitive because orchestration only emerges from combining multiple pieces.
  Gr (guardrails) covers runtime safety filters and schema validation in the
  validation family G4, and Mm (multi-modal models) extends the models family to
  images and audio.
- **[08:04–09:48]** Ft (fine tuning) adapts a base model to domain data and sits
  in the retrieval family, giving three time scales of memory: embeddings encode
  meaning, vector databases store for search, and fine tuning stores in
  parameters. Fw (frameworks such as LangChain) sit in orchestration, Rt (red
  teaming) covers jailbreaks, prompt injection, and data exfiltration under
  validation, and Sm (small models) covers distilled, specialized, cheap models
  that may run on a phone.
- **[09:48–12:29]** Row 4 is "emerging": Ma (multi-agent systems) where agents
  debate, collaborate, and specialize; Sy (synthetic data) for generating
  training data as real data limits are reached; In (interpretability) as
  frontier safety work in the validation family; and Th (thinking models) that
  spend test-time compute on reasoning. He notes a gap where he sees no clear
  emerging orchestration paradigm beyond frameworks.
- **[12:29–14:18]** He demonstrates two "reactions": production RAG combining
  Em, Vx, Rg, Pr, Lg, and Gr; and an agentic loop where Ag decomposes a goal
  such as booking a flight under $800 and repeatedly calls Fc against flight,
  calendar, and payment APIs.
- **[14:55–15:47]** He argues frameworks supply the plumbing for the agentic
  loop, and that other systems such as image generators and code assistants also
  map onto the table. His challenge is to map any new AI pitch to the table and
  ask whether safety elements are missing, orchestration is over-engineered, or
  a small model would do the job.

## Concepts

- AI periodic table as an informal taxonomy
- Primitives, compositions, deployment, and emerging rows
- Reactive, retrieval, orchestration, validation, and models families
- Prompting, embeddings, and large language models
- Function calling and think-act-observe agent loops
- Vector databases and retrieval-augmented generation
- Guardrails, red teaming, and interpretability
- Fine tuning and three time scales of memory
- Multi-modal models, small models, and thinking models
- Multi-agent systems and synthetic data
- "Reactions" as composed AI architectures

## Relevance to the book

This source gives a vocabulary for decomposing AI systems into layers, which
supports Chapter 02's treatment of model foundations and Chapter 03's discussion
of local and small models. The retrieval, orchestration, and validation families
map directly onto Chapter 04's harness concerns and Chapter 05's evaluation,
context, and memory discussion, while the guardrails and red-teaming elements
connect to the security and governance material in Chapter 06 and beyond. The
table is a teaching device rather than a standard, so it should be presented as
one practitioner's framing.

## Transcript

The full transcript is
[`transcripts/transcript_ESBMgZHzfG0.md`](transcripts/transcript_ESBMgZHzfG0.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
