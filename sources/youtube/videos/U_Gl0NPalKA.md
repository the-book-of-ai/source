---
video_id: "U_Gl0NPalKA"
title: "Agent Zero 🤖 v0.7 - Memory, UI, Reflection, Instruments"
channel: "Agent Zero"
speaker: null
published: 2024-10-06
url: "https://www.youtube.com/watch?v=U_Gl0NPalKA"
duration: "PT11M49S"
topics:
  - memory areas and automatic memory management
  - knowledge import
  - instruments as custom tools
  - extension hooks in the agent loop
---

# Agent Zero 🤖 v0.7 - Memory, UI, Reflection, Instruments

## One-sentence summary

The developer presents Agent Zero version 0.7, with a revamped mobile-friendly
UI, a memory system split into areas and partly managed automatically, a
knowledge folder structure, custom instruments, an extensions framework, and
prompt includes that allow reflection prompts.

## Key claims

These are the developer's explanations and demonstrations, taken from the
timed transcript.

- **[00:04–00:54]** A community member revamped the UI into a mobile-friendly,
  responsive chat interface with light and dark themes, an auto-scroll switch,
  framework messages grouped as utility messages that can be toggled, and a
  progress bar.
- **[00:54–02:32]** Memory is partly managed by the framework and partly by
  the agent. At the start of each agent monologue, memory fragments and past
  solutions are loaded into the system prompt, and at the end important
  fragments and successful solutions are memorized. Memory has four areas:
  main, where the agent saves and loads on its own, plus fragments and
  solutions managed automatically, and a fourth not named in this part.
  Similar older memories are updated, and memories carry metadata such as IDs,
  timestamps, and areas that the agent can filter on.
- **[02:32–05:00]** The knowledge folder is aligned with memory areas, with
  default and custom subfolders; custom is ignored by GitHub so personal
  knowledge is not pushed. Uploaded files are imported into memory when the
  database initializes, including framework documentation so the agent can
  answer questions about itself.
- **[05:00–07:25]** Instruments are tools defined by a markdown file with
  instructions, backed by a shell, Python, or NodeJS script, and executed
  inside the Docker container. He shows a YouTube download instrument using
  yt-dlp. Every markdown file under instruments is imported into the
  instruments memory area, and the agent can create its own instruments.
- **[07:25–09:06]** An extensions framework places files in subfolders for
  points in the agent's message loop, executed alphabetically, for example to
  build prompts and recall or store memories. Prompt files can include other
  files, and custom prompt subfolders only need the files being replaced.
- **[09:06–11:37]** Community prompt sets add reflection. On a riddle, the
  agent shows thoughts, reflection, revised thoughts, and a response. He
  encourages experimenting with prompts to implement concepts such as
  chain-of-thought and reflection.

## Concepts

- Memory areas and automatic memory management
- Knowledge import
- Instruments as custom tools
- Extension hooks in the agent loop
- Reflection prompts

## Relevance to the book

The video describes memory areas, custom tools, and extension points in an
agent harness, supporting the agents-and-harnesses discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_U_Gl0NPalKA.md`](transcripts/transcript_U_Gl0NPalKA.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
