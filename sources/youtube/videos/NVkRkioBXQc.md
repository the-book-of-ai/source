---
video_id: "NVkRkioBXQc"
title: "One markdown file just fixed AI coding forever."
channel: "Agent Zero"
speaker: null
published: 2026-06-08
url: "https://www.youtube.com/watch?v=NVkRkioBXQc"
duration: "PT19M8S"
topics:
  - agents.md instruction files
  - hierarchical, colocated documentation
  - context efficiency and minimal edits
  - keeping documentation in sync with code
---

# One markdown file just fixed AI coding forever.

## One-sentence summary

Jan, developer of Agent Zero, presents "Docs," an open-source framework built
on AGENTS.md files placed in every folder, so a coding agent can navigate a
codebase through a hierarchy of documentation, make minimal edits, and keep
the documentation in sync.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript. Claims about code quality and efficiency are his and have not been
independently verified. The captions render AGENTS.md as "agents.mmd" or
"agents MD".

- **[00:02–01:21]** He frames the biggest issue of coding agents as
  reliability: doing a task in the wrong place, breaking conventions, or
  duplicating functionality, which bloats the codebase. He says the real
  problem is not intelligence but context awareness.
- **[01:21–02:07]** He argues that giving the model more tokens is not the
  solution; the goal is exactly the right amount of context, the minimum
  needed for the minimal edit.
- **[02:07–04:17]** The idea started in Space Agent, a browser-based agent,
  which he says was developed completely by AI in about three weeks. Its first
  AGENTS.md prototype told agents to read documentation before editing, update
  it afterwards, and keep it in a hierarchy matching the codebase.
- **[04:17–07:06]** Unlike a single AGENTS.md or documentation kept apart from
  the code, Docs puts an AGENTS.md in each subfolder, each responsible for one
  domain and containing a child docs index. He says the framework text can be
  pasted into an existing AGENTS.md without disrupting existing instructions,
  and that documentation entries describe purpose, ownership, local rules,
  work guidance, and how to test.
- **[07:06–11:02]** After an edit, the agent updates the relevant
  documentation, including parent files when a change affects broader
  concepts. Parent instructions stay in context as the agent descends the
  tree, and shared functionality in other branches can be linked. He describes
  the files as a map, so sibling folders are not loaded unless linked.
- **[11:02–14:01]** To adopt it, he pastes the framework into the AGENTS.md of
  the Agent Zero connector repository and asks Codex to initialize the docs
  index. He says indexing took about 5 minutes for this not particularly large
  codebase.
- **[14:01–16:20]** He asks for every Python file in the screens folder to get
  its own markdown document, and says a folder-specific rule can document
  individual files without splitting the folder, or be applied repo-wide from
  the top-level file.
- **[16:20–18:53]** For a demonstration edit changing a plugins screen
  background to red, the agent rereads the documentation chain from the top,
  makes the change, and updates the markdown documentation. He says this works
  with any agent that supports AGENTS.md, and in Agent Zero can go into
  project instructions or an AGENTS.md in the project.

## Concepts

- AGENTS.md instruction files
- Hierarchical, colocated documentation
- Context efficiency and minimal edits
- Keeping documentation in sync with code
- AI-developed codebases

## Relevance to the book

The video is about giving coding agents structured, local documentation so
they edit large codebases reliably. It supports the agents-and-harnesses
discussion in Chapter 04 and relates to project instruction files.

## Transcript

The full transcript is
[`transcripts/transcript_NVkRkioBXQc.md`](transcripts/transcript_NVkRkioBXQc.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
