---
video_id: "BwXremQ-i6I"
title: "Context Engineering for AI Agents: 4 Failure Modes to Avoid"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-10-15
url: "https://www.youtube.com/watch?v=BwXremQ-i6I"
duration: "PT10M20S"
topics:
  - context engineering
  - AI agents
  - context rot
  - agent harnesses
  - LLM reliability
  - prompt engineering
---

# Context Engineering for AI Agents: 4 Failure Modes to Avoid

## One-sentence summary

Martin Keen argues that larger context windows do not automatically make agents
more reliable, names four context failure modes (poisoning, distraction,
confusion, and clash), and proposes four fixes—validate, compact, curate, and
prune—that all work by deliberately discarding information.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:33]** Context windows have grown from a few thousand tokens to a
  million or more, which seems like it should help long-running agents. Keen
  cites a recent study of 18 frontier models in which all of them became less
  reliable as the context window grew, a phenomenon researchers call "context
  rot": the more tokens in the window, the less reliably the model uses any of
  them.
- **[01:05–01:31]** Context engineering is deciding what actually goes into the
  context window at each step of an agent's run. Keen says there are four major
  failure modes for agent context, and that the fixes for all of them involve
  deliberately throwing information away.
- **[02:04–03:22]** Keen walks through what fills a migration agent's window:
  the system prompt, the task prompt itself, project instructions such as an
  `agents.md` file, tool definitions, the message history of every step taken,
  and tool results such as file contents, test output, error logs, and schema
  dumps. The job description is a few lines near the front; most of the window
  is material the agent piles up along the way.
- **[03:57–04:31]** A model does not look things up in its context the way a
  database looks up a row. Every token competes for a finite "attention
  budget," so a window may hold a million tokens while the attention spread
  across them remains finite.
- **[04:31–06:00]** Context poisoning occurs when a mistake enters the window
  and is treated as fact—for example, an agent misreading driver documentation
  and writing itself a note that retries are automatic, then deleting working
  retry code. Context distraction occurs when a long history of the agent's own
  past actions becomes the strongest pattern in the window, stronger than its
  training, so the model drifts into repeating what it has already done.
- **[06:00–06:33]** Context confusion comes from tool sprawl: every tool
  definition sits in the window whether or not it is used, and more tools make
  choosing the right one harder. Keen cites a benchmark in which a model failed
  a task when offered 46 tools but passed the same task when offered only 19.
- **[07:02–07:28]** Context clash is when the window contains information that
  disagrees with itself—for instance, the original false note and a later
  correction both sitting in the message history.
- **[07:28–09:16]** Keen's fixes map one-to-one onto the failure modes:
  validate conclusions against something real before writing them down; compact
  long histories into summaries, noting that compaction is lossy and can drift
  like a photocopy of a photocopy; curate the tool list down to what the job
  needs; and prune superseded information or start a fresh window restating the
  corrected state. He closes by reiterating that an agent can get better at
  long tasks by holding less.

## Concepts

- Context rot
- Context engineering
- Attention budget
- Context poisoning
- Context distraction
- Context confusion (tool sprawl)
- Context clash
- Compaction, curation, and pruning

## Relevance to the book

This source is a direct fit for Chapter 05's context engineering material and
for Chapter 04's discussion of agent harnesses: it shows how harness choices
about what enters the window—system prompts, project instructions, tool
definitions, message history, and tool results—shape agent reliability. The
four failure modes and their fixes give concrete vocabulary for evaluating
long-running agents, and the "less context, better performance" argument is a
useful counterweight to context-window size as a selection criterion in
Chapter 02 and Chapter 03.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_BwXremQ-i6I.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
