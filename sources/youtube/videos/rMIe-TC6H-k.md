---
video_id: "rMIe-TC6H-k"
title: "Agent Zero 🤖 Starting 0.9 Series"
channel: "Agent Zero"
speaker: null
published: 2025-06-26
url: "https://www.youtube.com/watch?v=rMIe-TC6H-k"
duration: "PT10M55S"
topics:
  - backup and restore of agent state
  - prompt-based agent frameworks
  - prompt overriding and profiles
  - specialized subordinate agents
---

# Agent Zero 🤖 Starting 0.9 Series

## One-sentence summary

The developer opens the Agent Zero 0.9 series with backup and restore, which
moves data between instances, and prompt overriding that lets subordinate
agents take specialized roles such as developer and researcher.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript.

- **[00:02–01:18]** Series 0.7 and 0.8 added core features such as memory, the
  web browser, search, and a document tool; 0.9 will focus on making them work
  seamlessly and making the agent more efficient and pleasant to use. He
  starts with two features that bring the most value early.
- **[01:18–02:29]** Backup and restore transfers data between instances. A
  backup configuration JSON selects folders, preset to custom knowledge and
  instruments, memory, the env file with API keys, settings, and chat and task
  history. A dry run reports file count and size, and the backup downloads as
  a zip. He warns backups can contain sensitive data.
- **[02:29–04:53]** He restores the backup into a fresh container that
  initially fails without API keys. Restore shows a summary, warns that a
  restart is needed, and offers to override, skip, or back up conflicting
  files, or wipe folders first. Afterwards chats, settings, and keys are
  present. Metadata lets backups move between a local development environment
  and Docker by translating paths.
- **[05:26–07:02]** Agent Zero is mostly prompt-based: communication between
  the system and the agent uses prompt files, so behavior can change without
  code. Prompt subfolders can override default prompt files with files of the
  same name, and only the files to change need copying.
- **[07:02–08:24]** Previously the selected prompt subdirectory applied to all
  agents. Now it applies only to the top-level agent, and an agent spawning a
  subordinate can choose which prompt profile the subordinate uses.
- **[08:24–10:03]** Prebuilt profiles include the main agent, instructed to
  talk to a human with markdown formatting, the hacker profile from the
  hacking edition, and new developer and researcher profiles, which he calls
  prototypes. He says overriding about two prompt files creates a new role.
  Asked to copy the researcher into an analyst profile, the agent edits only
  one file, which he says more prompting would improve.

## Concepts

- Backup and restore of agent state
- Prompt-based agent frameworks
- Prompt overriding and profiles
- Specialized subordinate agents
- Agents creating their own agent profiles

## Relevance to the book

The video shows how a prompt-driven harness defines agent roles through
prompt files and how agent state is moved between instances, supporting the
agents-and-harnesses discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_rMIe-TC6H-k.md`](transcripts/transcript_rMIe-TC6H-k.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
