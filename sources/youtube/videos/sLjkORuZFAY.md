---
video_id: "sLjkORuZFAY"
title: "Create agents with a single prompt: How sub-agents work in AgentZero"
channel: "Agent Zero"
speaker: null
published: 2026-02-27
url: "https://www.youtube.com/watch?v=sLjkORuZFAY"
duration: "PT6M50S"
topics:
  - subordinate agents and context isolation
  - agent profiles and role prompts
  - global versus project-scoped configuration
  - persistent user directories
---

# Create agents with a single prompt: How sub-agents work in AgentZero

## One-sentence summary

An explanation of subordinate agents in Agent Zero, which run in separate
sessions with their own context windows, and of the agent profile folder
structure, followed by having Agent Zero create a new product-owner profile.

## Key claims

These are the presenter's explanations and demonstrations, taken from the
timed transcript.

- **[00:02–00:51]** Subordinate agents are separate sessions with their own
  context windows that Agent Zero can start on its own, so delegated work does
  not pollute the main chat's context. Default profiles include hacker for
  security and pentesting, researcher for data analysis, developer for writing
  and reviewing code, and default for general tasks. He compares the setup to
  a company where a CEO delegates to employees with matching skills.
- **[00:51–01:38]** The built-in `call subordinate` tool starts a new session
  or continues one with a previous subordinate, taking a profile and a prompt,
  with a reset flag that chooses a fresh context or the current session's
  context.
- **[01:38–03:14]** Agent Zero is installed in the `/a0` folder. Each profile
  in its agents folder has an `agent.json` with settings such as the model, a
  short context file describing when the orchestrator should use the profile,
  and a prompts folder that can override system prompts such as the role
  definition.
- **[03:14–04:37]** He recommends defining custom global agents in the user
  folder's agents directory, because the user folder persists across updates.
  Projects have a hidden folder that mirrors the root structure for
  project-specific knowledge, skills, and agents. He maps the user directory
  to the host so it persists and can be edited, for example in VS Code.
- **[04:37–06:00]** He asks Agent Zero to create a product-owner profile in
  the user agents directory that writes detailed specs, user stories, and
  acceptance criteria, pointing it to the default profiles as reference. The
  agent inspects the structure and creates the profile directory with its
  files.
- **[06:00–06:47]** Asked to say hello to the new subordinate, Agent Zero uses
  the call subordinate tool with the product-owner profile. He suggests asking
  Agent Zero to guide or perform most configuration changes, noting that the
  opening presentation was made by asking it to explain subordinates visually.

## Concepts

- Subordinate agents and context isolation
- Agent profiles and role prompts
- Global versus project-scoped configuration
- Persistent user directories
- Agents modifying their own configuration

## Relevance to the book

The video explains delegation to subordinate agents and how their profiles
are configured, which supports the agents-and-harnesses discussion in
Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_sLjkORuZFAY.md`](transcripts/transcript_sLjkORuZFAY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
