---
video_id: "Gh1E9VgXZWs"
title: "Bridging Design Systems and Code with MCP and AI Agents"
channel: "IBM Technology"
speaker: "Will Scott"
published: 2026-06-14
url: "https://www.youtube.com/watch?v=Gh1E9VgXZWs"
duration: "PT3M46S"
topics:
  - design systems
  - context engineering
  - MCP
  - AI agents
  - agentic AI
  - software development
---

# Bridging Design Systems and Code with MCP and AI Agents

## One-sentence summary

Will Scott explains design systems as rule sets and reusable components,
frames context engineering as supplying an agent with what it needs to know
before it works, and argues that connecting an agent to a design system
through MCP lets it retrieve the actual rules and check its own work rather
than relying on memorized instructions.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:01–00:23]** Scott opens by claiming that design systems and context
  engineering are powering new approaches for AI agents and that this will
  change the way software gets built.
- **[00:23–00:50]** He defines a design system as a large set of rules and
  building blocks — fonts, UI components, colors, and rules for spacing and
  layout — that let people create apps and websites in a consistent and
  uniform way, comparing it to a Lego set with instructions.
- **[00:50–01:19]** In his analogy, the instructions are the design system's
  rules, the Lego blocks are the design system components, and the finished
  set is the app or website. The payoff he cites is that teams deliver a
  familiar, easy-to-use experience regardless of who built the thing.
- **[01:19–01:45]** He describes context engineering in its purest form as the
  way we teach an AI agent what it needs to know before it starts working on
  something — providing the information the AI needs to be successful.
- **[01:45–02:12]** He characterizes MCP (Model Context Protocol) as an
  industry standard way of sharing that information with an AI, formatted so
  the information is easily consumed, and defines agentic AI as AI that can
  make decisions based on the information it has, choose what to do, and use
  tools along the way to get real work done.
- **[02:12–02:38]** He walks through a scenario where someone who is not an
  expert in the design system needs to build a website that follows its rules
  and components, with MCP connected to an agent that provides guidance and
  tools.
- **[02:38–03:13]** In that scenario the user describes what they need and the
  agent follows the design system's rules to produce a prototype
  implementation; because it has been instructed to use the Design System
  MCP, it goes and gets the information it needs to be certain it is building
  things correctly. Without MCP, he says, it is like the agent building the
  Lego set from memorized instructions.
- **[03:13]** He argues that MCP supplies the actual instructions so the agent
  can check its work, and that the combination of design systems, context
  engineering, and intelligent AI agents will help define the next generation
  of software development.

## Concepts

- Design systems as rules plus reusable components
- Consistency and uniform user experience across teams
- Context engineering as pre-task instruction of an agent
- Model Context Protocol (MCP) as a standard for sharing context
- Agentic AI: decision-making, tool use, and real work
- Retrieval of authoritative rules versus memorized instructions
- Self-checking agent behavior against a specification
- Design-system-constrained code generation

## Relevance to the book

This source is a short, concrete illustration for Chapter 04 (Agents &
Harnesses) and Chapter 05 (Context Engineering): it treats context
engineering as supplying an agent with the information it needs before work
begins, and treats MCP as the standard transport for that information. The
design-system example is a useful case study of grounding an agent in an
authoritative external specification so it can verify its own output instead
of relying on what the model memorized during training — the same pattern the
book applies to tool access, retrieval, and evaluation of agent behavior.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_Gh1E9VgXZWs.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
