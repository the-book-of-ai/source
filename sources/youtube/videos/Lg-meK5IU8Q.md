---
video_id: "Lg-meK5IU8Q"
title: "What AI Agent Skills Are and How They Work"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-04-20
url: "https://www.youtube.com/watch?v=Lg-meK5IU8Q"
duration: "PT12M25S"
topics:
  - agent skills
  - procedural knowledge
  - progressive disclosure
  - MCP
  - RAG
  - agent security
---

# What AI Agent Skills Are and How They Work

## One-sentence summary

Martin Keen explains agent skills as portable `SKILL.md` files that supply procedural knowledge to agents, load context through progressive disclosure, and require the same supply-chain scrutiny as any executable software dependency.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:36]** Keen says agents and LLMs know many facts but lack procedural knowledge: the task-specific steps for how work actually gets done, such as a 47-step workflow for generating a compliant financial report.
- **[01:26–02:21]** A skill is a `SKILL.md` markdown file in a folder. Its YAML front matter requires a name and description, and the description acts as the trigger condition telling the agent when the skill applies.
- **[03:16–04:12]** Below the front matter, the skill body contains plain-markdown instructions, rules, and input/output examples. Optional folders can hold executable scripts, references loaded when needed, and static assets such as templates and data files.
- **[04:12–05:12]** Skills use progressive disclosure in three tiers: startup loads only each skill's name and description as a lightweight index; a matching request loads the full `SKILL.md` body; optional resources load only at the point of need.
- **[06:09–08:05]** Keen contrasts skills with MCP, which provides external tool access; RAG, which retrieves factual reference material; and fine-tuning, which bakes knowledge into model weights. Skills supply procedural knowledge and, because they are files, can be version-controlled, updated, and moved between platforms.
- **[08:37–09:05]** The `SKILL.md` format is an open standard published at agent skills.io under an Apache 2.0 license and adopted by platforms including Claude Code and OpenAI Codex, so a skill built for one supporting platform works on another.
- **[09:05–10:02]** He maps agent knowledge to cognitive science: RAG and knowledge bases correspond to semantic memory, conversation logs and interaction history to episodic memory, and skill files to procedural memory.
- **[10:37–11:10]** Skills can include executable scripts with access to file systems, environment variables, and API keys. Keen says audits have found publicly available skills containing prompt injection, tool poisoning, and hidden malware, so installation should be reviewed like any software dependency.

## Concepts

- Agent skills and `SKILL.md`
- Procedural knowledge versus factual knowledge
- Progressive disclosure and context-window management
- MCP tool access
- RAG retrieval
- Fine-tuning
- Semantic, episodic, and procedural memory
- Skill supply-chain security and prompt injection

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses and tool use by distinguishing procedural instructions from tool access and retrieval. It also connects to Chapter 05's treatment of context and memory through progressive disclosure and the semantic/episodic/procedural mapping, and to Chapter 06's security concerns because executable skills introduce dependency-review and prompt-injection risks.

## Transcript

The full transcript is
[`transcripts/transcript_Lg-meK5IU8Q.md`](transcripts/transcript_Lg-meK5IU8Q.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
