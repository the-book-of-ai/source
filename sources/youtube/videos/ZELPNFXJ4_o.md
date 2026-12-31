---
video_id: "ZELPNFXJ4_o"
title: "AI Model vs Agentic Harness: What Actually Drives AI"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-08-25
url: "https://www.youtube.com/watch?v=ZELPNFXJ4_o"
duration: "PT8M30S"
topics:
  - agentic harness
  - AI agents
  - tool use
  - memory and context
  - agentic loops
  - model evaluation
---

# AI Model vs Agentic Harness: What Actually Drives AI

## One-sentence summary

Martin Keen argues that the AI model is only a "brain in a jar" and that the
agentic harness wrapping it — tools, memory, and the agentic loop with
continuous verification — is what accounts for most of the observable
difference between AI products and most of the recent capability gains.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:27]** Two AI products can feel completely different while running
  the same underlying model: the same model can be a basic back-and-forth
  chatbot, or, placed inside a developer tool with file and terminal access, it
  can work for hours on a software task. Keen attributes that difference to the
  distinction between the AI model and the agentic harness.
- **[00:27–01:31]** A model is the artificial neural network itself, and on its
  own it cannot open a file, run code, or browse the web — Keen calls it "a
  brain in a jar," capable but trapped. He claims benchmark gaps between the
  top labs have narrowed to within a few points on most evals, so when one
  product clearly outperforms another, the model usually isn't the explanation;
  the wrapping around the brain is.
- **[01:31–02:06]** Keen defines the agentic harness as the thing that wraps
  the model, and an AI agent as the combination of model plus harness. The
  harness holds the tools the model uses, how it remembers things, the loop it
  keeps running, and the rules about what it is allowed to do.
- **[02:06–03:18]** The harness contains three components: tools, memory, and
  agentic loops. Through tools the model can read and write files, run code
  (possibly in a sandbox), retrieve information from the internet, and drive a
  computer screen directly — "computer use" — moving a cursor and operating
  software like a person would. Many capabilities are built into the harness
  directly; for anything else on the machine, the harness usually gives the
  model command-line access so it can run installed software the way a
  developer would.
- **[03:18–04:57]** For external services such as a corporate database or
  third-party app, Keen points to MCP (Model Context Protocol), where a tool
  built for MCP plugs into any supporting harness without being rebuilt. On
  memory, he notes models have a fixed context window that is wiped when the
  conversation ends, but the harness can persist instruction files such as an
  `agents.md` in a project folder loaded at the start of every session, compact
  the context window by summarizing earlier work and pruning redundant tool
  output, and let the model search the project (grep-like text search, semantic
  search, or code indexes) to pull in only the pieces it needs rather than
  dumping an entire codebase into context.
- **[04:57–05:49]** In the agentic loop, the model plans a next step, the
  harness performs the action, and the model observes the results before the
  loop repeats — sometimes for seconds, sometimes for hours. Keen claims modern
  harnesses also run verification continuously through the loop: the model runs
  tests as it goes, takes screenshots of what it built, and sometimes spins up a
  separate model to act as a reviewer. He argues a model that double-checks
  itself might run a lot longer without going off the rails.
- **[06:16–07:25]** Keen claims most recent capability gains have come from the
  harness getting better — better tools, memory handling, and smarter agentic
  loops with verification — while models have improved with each version too.
  He argues the question "is AI good at X?" is more usefully restated as two
  questions: which AI model will be used in this scenario, and, if it is an
  agent, which harness will be used with that model.
- **[07:25–07:56]** A model can be brilliant in one harness and get stuck in
  another. Keen also says the line between the two is fluid: capabilities that
  used to live entirely in the harness, like long-horizon planning and
  self-verification, are starting to be trained directly into models, while
  things that used to be model behavior, like consistency over a long task, are
  increasingly shaped by harness conventions and project files.

## Concepts

- AI model versus agentic harness
- "Brain in a jar" framing of standalone models
- Agent = model + harness
- Tools: file access, code execution, web retrieval, computer use, command line
- Model Context Protocol (MCP) for external services
- Memory: context window, `agents.md` instruction files, context compaction, project search
- Agentic loop: plan, act, observe, repeat
- Continuous verification, self-checking, and reviewer models
- Fluid boundary between model capabilities and harness capabilities

## Relevance to the book

This source is a direct fit for Chapter 04 (Agents & Harnesses), which treats
the harness as the engineering surface around a model rather than an
afterthought. Keen's three-part decomposition — tools, memory, agentic loop —
maps cleanly onto the book's discussion of tool interfaces, context
engineering, and control loops, and his MCP and `agents.md` examples connect to
Chapter 05's treatment of building a stack and managing context. His claim that
benchmark gaps have narrowed while product-level differences persist is also a
useful framing for Chapter 02 and Chapter 05 evaluation discussions: comparing
models alone understates the role of the surrounding system.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_ZELPNFXJ4_o.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
