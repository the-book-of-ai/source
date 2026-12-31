---
video_id: "goU9VIXA8II"
title: "MCP vs Skills: Which Is Right for Your AI Agent and LLMs?"
channel: "IBM Technology"
speaker: "Cedric Clyburn"
published: 2026-07-07
url: "https://www.youtube.com/watch?v=goU9VIXA8II"
duration: "PT8M2S"
topics:
  - model context protocol
  - agent skills
  - context engineering
  - tool integration
  - ai agents
  - prompt engineering
---

# MCP vs Skills: Which Is Right for Your AI Agent and LLMs?

## One-sentence summary

Cedric Clyburn contrasts Model Context Protocol servers, which standardize
permissioned access to external data and services, with Skills, which package
reusable instructions and scripts as markdown files that auto-load into the
context window, and frames the choice as a context-engineering decision.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:27]** MCP servers and skills are the two mechanisms Clyburn
  presents for adding custom and unique data or capabilities to a general
  purpose LLM, whether for coding assistance or for building an AI agent, and
  the video is about choosing between them or using both.
- **[00:56–01:50]** Getting the right answer requires supplying the right
  context — formatting preferences, team-specific configuration, or tool
  responses returned into the context window. Asking a question with a role and
  task is prompt engineering; adding all of that additional information is
  context engineering.
- **[02:20–03:23]** Rather than pasting a CRM's API documentation and a token
  into a prompt, MCP standardizes how a model talks to data sources by
  abstracting service APIs into an LLM-ready format and handling authentication
  with a uniquely scoped token and the read-write access the agent needs.
- **[03:23–03:58]** The MCP server is added to the IDE or AI application and
  tells the LLM to emit a specific JSON request, which the server translates
  into POST or GET calls against the service. Clyburn describes MCP as the
  standardized layer between the LLM and data sources, supported by almost all
  AI tools.
- **[03:58–04:39]** MCP solves external data access but not domain knowledge.
  Because LLMs are non-deterministic, a sales team that wants CRM records
  formatted identically every time — name, contact information, and favorite
  cookie type — needs a repeatable mechanism.
- **[05:08–05:39]** A skill is a markdown file with extra metadata packaged in
  a folder: a title naming the skill, a description of when to use it, and the
  prompt itself that gets passed to the LLM. Clyburn says skills work across
  all major AI tools and models.
- **[05:39–06:12]** Skills can be auto-loaded into the context window as
  needed — a code debugger skill loads only when asking about code errors — and
  the folder can carry additional resources and scripts that load alongside the
  skill.
- **[06:12–07:34]** Clyburn recommends MCP when an application needs real-time
  data in a controlled, tightly permissioned way, such as querying running VMs,
  cluster state, or customer information, but says configuring an MCP can be
  overkill for a reusable custom capability, where lightweight skills that
  teach the model how to do something are the better fit. He adds that both
  approaches enhance the context window, are open source, are commonly adopted
  in most AI tools, and can be used locally today.

## Concepts

- Model Context Protocol (MCP) servers
- Skills as markdown files with metadata and bundled scripts
- Prompt engineering versus context engineering
- Context window and auto-loading of skills
- Scoped tokens and permissioned tool access
- Non-determinism and repeatable output formatting
- Tool integration versus domain knowledge
- Local-first experimentation with open-source agent extensions

## Relevance to the book

This source is a direct fit for Chapter 04 (Agents & Harnesses) and Chapter 05
(Context Engineering): it separates the two extension surfaces an agent stack
typically exposes — a standardized, permissioned integration layer for external
systems (MCP) and a lightweight, auto-loaded instruction layer for repeatable
procedures (Skills). Clyburn's framing of context engineering as prompt plus
retrieved data, configuration, and tool responses supports the book's treatment
of context as an engineered artifact, and his note that both approaches are
open source and runnable locally connects to the local-first stack discussion
in Chapter 03.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_goU9VIXA8II.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
