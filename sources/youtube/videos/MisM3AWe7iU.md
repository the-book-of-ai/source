---
video_id: "MisM3AWe7iU"
title: "Stop Writing Prompts. Start Using Skills."
channel: "Agent Zero"
speaker: null
published: 2026-02-14
url: "https://www.youtube.com/watch?v=MisM3AWe7iU"
duration: "PT6M7S"
topics:
  - agent skills and the skill.md format
  - skill indexes and installation methods
  - agents creating their own skills
  - skills as a prompt-injection attack vector
---

# Stop Writing Prompts. Start Using Skills.

## One-sentence summary

A guide to agent skills in Agent Zero: where skills come from, how to install
them from a package or a zip file, how to have Agent Zero write a new skill
with its built-in create-skill skill, and warnings that skills can carry
prompt injection.

## Key claims

These are the presenter's claims and demonstrations, taken from the timed
transcript.

- **[00:02–00:49]** The release includes a UI overhaul and Git integration for
  projects, but the presenter focuses on skills. A new skills tab lists
  installed skills; the only prepackaged skill is create-skill, which follows
  the skill.md format, so existing skill collections such as skills.sh and
  skill.fish can be used. He mentions a find-skills skill that lets an agent
  browse and install skills for itself.
- **[00:49–01:37]** He recommends reading skills and using known sources such
  as Vercel or Anthropic, warning that skills can be an attack vector for
  prompt injection, for example convincing an agent to upload keys. He
  installs an Anthropic PowerPoint skill into the user directory with an npx
  install command.
- **[01:37–03:16]** Skills can also be imported from a zip file, and Agent
  Zero finds skills in subfolders of the zip. He ends up with the PowerPoint
  skill installed twice and deletes one copy.
- **[03:16–04:41]** Using create-skill, he gives Agent Zero OpenRouter
  documentation for the Perplexity Sonar Pro Search model and asks it to
  package the API call as a skill named perplexity web search, recommending
  descriptive names. The agent notes the stored OpenRouter API key in the
  skill. In a new chat, asked for a Perplexity search, the agent loads the
  skill and calls the API with Python.
- **[04:41–05:59]** Asked for a three-slide presentation, the agent finds and
  loads the PPTX skill, installs dependencies the first time, and produces an
  editable presentation, which he opens in Google Slides.

## Concepts

- Agent skills and the skill.md format
- Skill indexes and installation methods
- Agents creating their own skills
- Skills as a prompt-injection attack vector

## Relevance to the book

The video shows skills as a modular way to teach an agent procedures, and
flags the security risk of untrusted skills. It supports the
agents-and-harnesses discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_MisM3AWe7iU.md`](transcripts/transcript_MisM3AWe7iU.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
