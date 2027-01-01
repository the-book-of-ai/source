---
video_id: "NV7s78yn6DY"
title: "Claude Skills, Git Projects and brand new UI in Agent Zero!"
channel: "Agent Zero"
speaker: null
published: 2026-02-10
url: "https://www.youtube.com/watch?v=NV7s78yn6DY"
duration: "PT18M14S"
topics:
  - agent chat ui and process groups
  - message queues versus intervention
  - skills and compatibility across harnesses
  - git-based project sharing
---

# Claude Skills, Git Projects and brand new UI in Agent Zero!

## One-sentence summary

The developer presents Agent Zero version 0.9.8, focusing on a redesigned
chat UI with process groups and a message queue, compatibility with Claude
skills in place of instruments, projects created from Git repositories, and
plans for a plugin system.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript. The captions render the version as "098" and Claude as "cloth".

- **[00:01–01:02]** He describes Agent Zero as free, open-source, private, and
  local. The chat interface and surrounding interfaces were reworked for
  clarity and simplicity.
- **[01:02–02:51]** Chat flow is organized into process groups of steps such
  as generating, terminal execution, and reasoning. The level of detail is
  configurable, chat width can be changed, and light mode was improved.
- **[02:51–03:57]** Previously a new message during execution interrupted the
  agent; now it goes into a queue and is processed after the current task,
  unless sent immediately to intervene. The file browser can edit files, and
  home-screen banners serve as notifications or widgets such as system
  resources.
- **[03:57–05:41]** Step details still show all generated text and call
  parameters, including raw JSON, and content can be copied or read by
  text-to-speech. Process group headers show start time, number of steps, and
  execution time. Deleting chats now asks for confirmation.
- **[05:41–08:10]** Agent Zero is now compatible with the Claude skills
  standard, replacing instruments, which he says were about 90% the same:
  instructions and scripts stored in the memory database and loaded as needed.
  Skills are imported from zip files, and the agent loads a skill into context
  with a skill tool; he demonstrates Vercel's agent-browser skill opening a
  website and taking a screenshot. He says skills cannot fully replace MCPs or
  native tools but are a simple, modular extension.
- **[08:10–10:39]** A new project can be created from a Git URL, with an
  access token for private repositories. He warns that repositories can
  contain malicious code that poisons the agent. Repositories made for Agent
  Zero can carry project instructions, custom agents, tools, and extensions,
  so complete projects can be shared; he mentions a benchmarking project in
  progress. The agent can push commits because the repository is fully cloned.
- **[10:39–13:43]** Front-end to back-end communication moved to websockets
  instead of polling, while smaller API calls still use JSON. All user-related
  files, including memory, working directory, and knowledge, are consolidated
  in the user directory to simplify backup. He advises never deleting the old
  container before migration is verified, and not reusing a host folder across
  containers. The agent works in a work directory whose structure can be shown
  in the system prompt.
- **[13:43–15:56]** He says an extension system runs more than 75% of the
  framework, and describes a coming plugin system that wraps agents,
  extensions, front-end components, tools, skills, and configuration, for
  example to replace the memory system.
- **[15:56–18:00]** The goal is for Agent Zero to become a platform, with
  community repositories of plugins and Git projects. Core functions such as
  memory, and possibly the scheduler or MCP, would move into plugins that can
  be updated independently, leaving a lightweight core.

## Concepts

- Agent chat UI and process groups
- Message queues versus intervention
- Skills and compatibility across harnesses
- Git-based project sharing
- Websocket communication
- Plugin architectures and a minimal core

## Relevance to the book

The video covers skills, project sharing, and the planned plugin model of the
Agent Zero harness, supporting the agents-and-harnesses discussion in
Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_NV7s78yn6DY.md`](transcripts/transcript_NV7s78yn6DY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
