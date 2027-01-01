---
video_id: "qYNs80FKIVc"
title: "5 Best Practices for Building AI Agent Skills"
channel: "IBM Technology"
speaker: "Martin Keen and Bri Kopecki"
published: 2026-08-10
url: "https://www.youtube.com/watch?v=qYNs80FKIVc"
duration: "PT13M22S"
topics:
  - agent skills
  - context engineering
  - deterministic scripts
  - AI agent security
  - progressive disclosure
  - prompt injection
---

# 5 Best Practices for Building AI Agent Skills

## One-sentence summary

Martin Keen and Bri Kopecki walk through five practices for authoring AI agent
skills — writing descriptions that actually trigger, grounding content in real
expertise, keeping the skill body lean, offloading fragile steps to
deterministic scripts, and vetting third-party skills before running them.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:50]** A skill is procedural knowledge handed to an agent, stored
  as a `SKILL.md` file in a folder. The speakers argue that because the format
  is so simple, skills are easy to get wrong, and note that a skill can also
  contain and run code — meaning installing one from the internet can mean
  running a stranger's software on your machine.
- **[01:23–02:36]** Best practice one is that the description is the trigger.
  Per agentskills.io, a name is capped at 64 characters and a description at
  1,024 characters. Because the agent loads only the name and description of
  each skill at startup, those fields alone must carry enough information for
  the agent to know when to use the skill.
- **[02:36–03:35]** The speakers argue descriptions should state both what the
  skill does and when the agent should use it, and should lean slightly
  "pushy," because models tend to under-trigger and skip skills they should
  have used.
- **[03:35–05:23]** Best practice two is to build from real expertise rather
  than asking an LLM to write the skill, which produces "generic mush." Content
  should come from walking through the task by hand or synthesizing existing
  artifacts like old reports, run books, review comments, and PR feedback. They
  cite Simon Willison's line about keeping the domain expertise and letting the
  agent do the routine part, and identify "gotchas" — environment-specific
  facts that defy reasonable assumptions — as the highest-value section of a
  skill body.
- **[05:52–07:29]** Best practice three is to spend context wisely. Once a
  skill is selected, its body enters the context window and competes for the
  model's attention, so the speakers recommend keeping the body under roughly
  500 lines (about 5,000 tokens) and writing only what the model would not
  already know. Larger material goes into a `references` subfolder, which the
  agent opens only when needed — a pattern they call progressive disclosure.
- **[07:54–09:45]** Best practice four is to use deterministic scripts for
  fragile steps: match how prescriptive you are to how fragile the step is —
  loose steps get instructions, fragile steps get code in a `scripts`
  directory. Scripts are not loaded into context, which saves tokens and is
  more reliable than improvising, but the skill body must explicitly say "run
  this script" versus "read this as reference." They note this works in Claude
  Code and that OpenAI Codex behaves roughly the same way.
- **[10:13–11:36]** Best practice five is to vet a skill before running it.
  Skills can contain executable scripts that access the local file system or
  API keys. The speakers cite an audit from earlier in the year that scanned
  almost 4,000 public skills and found over 35% had a security flaw of some
  kind, with 13% having something critical such as prompt injection or
  outright malware.
- **[11:36–12:38]** The speakers argue an agent skill should be treated like
  any other dependency: read what it does and check what it reaches out to.
  Being part of an open standard says nothing about whether a given skill is
  safe.

## Concepts

- Agent skills as procedural knowledge (`SKILL.md` + YAML frontmatter)
- Skill description as the trigger mechanism
- Under-triggering and deliberately "pushy" descriptions
- Gotchas as environment-specific expertise
- Progressive disclosure via a `references` directory
- Deterministic scripts in a `scripts` directory
- Context window budget and token cost of skill bodies
- Supply-chain risk, prompt injection, and malware in third-party skills

## Relevance to the book

This source maps directly onto Chapter 04 (Agents & Harnesses) and Chapter 05
(Context Engineering / Evaluation). It gives a concrete, format-level account of
how skills are structured and loaded — name and description at startup, body on
selection, references and scripts on demand — which is exactly the context
budgeting argument the book makes. The deterministic-script practice is a
useful counterpoint to purely probabilistic agent behavior, and the security
discussion supports treating skills as untrusted dependencies in a local-first
stack.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_qYNs80FKIVc.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
