---
video_id: "SIZsFGvtClM"
title: "Agentic Engineering: 5 Terms Every AI Developer Should Know"
channel: "IBM Technology"
speaker: "Cedric Clyburn"
published: 2026-10-26
url: "https://www.youtube.com/watch?v=SIZsFGvtClM"
duration: "PT11M40S"
topics:
  - agentic engineering
  - prompt engineering
  - context engineering
  - harness engineering
  - agent loops
  - software factories
---

# Agentic Engineering: 5 Terms Every AI Developer Should Know

## One-sentence summary

Cedric Clyburn walks through five terms — prompt engineering, context
engineering, harness engineering, loop engineering, and graph engineering — plus
the software factory pattern, arguing that these are familiar computing ideas
(feedback loops, graphs, distributed systems) being reinvented around AI agents.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:32]** Clyburn claims that on popular search engine and music
  streaming teams, 80% or more of code is now written by AI and AI coding
  assistants, and frames this as the reality behind the rise of agentic
  engineering.
- **[00:56–01:30]** Prompt engineering is the practice of crafting the right
  instructions for a model to follow (for example, assigning a role or
  restricting answers to provided documentation). He argues that knowing how to
  communicate what you want is more important than which frontier model you use.
- **[01:30–01:55]** He argues that domain expertise matters more than being a
  developer: you need experience in the field you are working with the model on,
  and notes that some people dictate long prompts by microphone because advanced
  models pick up intent well.
- **[02:29–03:00]** For smaller models run locally, on the edge, or on a phone,
  he says few-shot prompting (supplying example questions and answers) and
  chain-of-thought examples make a large difference to response quality.
- **[03:29–04:04]** Context engineering means managing everything the model sees
  in its context window: system prompt, tools, MCP servers, skills, retrieved
  documents, and the codebase for coding agents. He claims quality degrades
  before you reach the advertised context limit, motivating compaction and
  summarization into a fresh prompt.
- **[04:41–05:14]** Sub-agents — smaller, more purposeful agents — can do
  research or check documentation without adding much to the original context
  window, then return only the needed information.
- **[05:41–06:12]** Harness engineering is everything around the model that lets
  it act, verify what it did, and feed output back as input: the runtime that
  executes commands and tool calls, manages the context window, provides a
  sandbox, and orchestrates sub-agents.
- **[06:42–07:15]** The harness supplies the feedback — did the test suite pass,
  is there a merge conflict — that lets an agent iterate on its own instead of
  requiring human approval at every step; he says most AI harnesses already
  connect to CI pipelines and observability stacks.
- **[07:15–07:54]** An AI agent is essentially a loop: from an initial goal the
  agent acts with tools, observes output, and decides whether to stop or
  continue. Loop engineering replaces continuous human prompting with triggers
  such as a cron job, a pull request, a filed issue, or an alert.
- **[08:57–09:34]** Graph engineering extends the loop by tying multiple agents
  together in parallel — for example, one doing market research and one mapping
  the repository, both handing off to an implementing agent — which he notes can
  get pricey without unlimited tokens.
- **[09:34–10:08]** A software factory automates the software development
  lifecycle with robust pipelines and individual task-based agents rather than
  one general-purpose agent handling everything.
- **[10:08–10:39]** Each agent in a factory needs isolation (containers or
  sandboxes), identity (who it is and what it can access in Git or the cloud),
  and observability so work done overnight can be traced.
- **[10:39–11:04]** He argues these are not new ideas — graphs, feedback loops,
  and distributed systems are computing practices now being reinvented — and
  that while a solo developer does not need a software factory, prompt, context
  window, and harness engineering apply to everyone.

## Concepts

- Prompt engineering and clear instruction design
- Domain expertise over model size
- Few-shot prompting and chain-of-thought examples for small models
- Context window management, compaction, and summarization
- Sub-agents as context-saving delegates
- Harness engineering: runtime, sandboxing, verification, orchestration
- Agent loops, triggers, and human-in-the-loop approval
- Graph engineering with parallel agents
- Software factories: isolation, identity, observability

## Relevance to the book

This source maps directly onto Chapter 04 (Agents & Harnesses) and Chapter 05
(Building a Stack / Context Engineering / Evaluation). Clyburn's definitions of
harness engineering, loop engineering, and graph engineering give the book
vocabulary for separating orchestration from model capability, while his
treatment of context compaction, sub-agents, and verification feedback supports
the context-engineering and evaluation arguments. The software factory section
supplies the isolation, identity, and observability requirements that a
local-first stack must satisfy.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_SIZsFGvtClM.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
