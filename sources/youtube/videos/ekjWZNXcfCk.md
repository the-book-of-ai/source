---
video_id: "ekjWZNXcfCk"
title: "Don't use Pi, save 40% tokens with A0 Lite."
channel: "Agent Zero"
speaker: null
published: 2026-12-14
url: "https://www.youtube.com/watch?v=ekjWZNXcfCk"
duration: "PT12M44S"
topics:
  - minimal agent harnesses and default tool count
  - token efficiency and system prompt size
  - self-benchmarking and reproducibility
  - extensions, plugins, and self-extension
---

# Don't use Pi, save 40% tokens with A0 Lite.

## One-sentence summary

The presenter introduces Agent Zero Lite, a minimal terminal agent with a
single default tool, and presents the project's own benchmark as showing about
40% fewer tokens than Pi Agent, along with its extension, plugin, and
configuration system.

## Key claims

These are the presenter's claims and demonstrations, taken from the timed
transcript. Token, memory, and size figures come from the project's own
benchmark and have not been independently verified.

- **[00:01–00:27]** Agent Zero Lite is announced as a very small terminal
  agent. The presenter says it uses about 10% of the RAM that Codex uses, saves
  40% of tokens compared with Pi Agent, has zero external dependencies, and can
  run on an iPhone without a jailbreak or servers.
- **[00:27–01:29]** He describes Pi Agent as a minimal, extensible agent whose
  implementation later grew. He says Agent Zero Lite's codebase is about 5% of
  Pi's lines of code, and that it is more extensible because every core
  function, and extensions themselves, can be extended rather than relying on a
  fixed set of event hooks.
- **[01:29–02:16]** Default tools are reduced from four (read, write, edit,
  bash) to one (bash). He argues that dedicated file tools limit agents and
  cost tokens in the system prompt, and says the system prompt including tools
  and skills list is half the size of Pi's.
- **[02:16–03:07]** He reports an open benchmark of 25 tasks across four
  models, with an average saving of about 40% of tokens, and peak RAM during a
  task of about 34 MB for Agent Zero Lite versus 122 MB for Pi Agent.
- **[03:07–05:26]** He installs Agent Zero Lite on Tuxee Linux and connects it
  to an OpenAI subscription through Codex. He has it install Pi and add trace
  commands for token counting to both agents, and notes that extensions reload
  the framework and the agent continues afterwards. He says the context holds
  about 22,000 tokens with nothing compacted yet.
- **[05:26–07:41]** Both agents build a landing page, check Core Web Vitals,
  and provide a screenshot. He calls the designs a tie. In this run he reports
  17 LLM calls versus 22, nearly equal output tokens, and 156,000 versus
  220,000 input tokens, which he rounds to about a 25% reduction.
- **[07:41–08:06]** Across the full benchmark (debugging, development,
  everyday work, OS administration, server management; models he names as 6.3
  Astra, 6.2 Soul, Kimi K3 Pro, and DeepSeek V4 1 Flash), he says Agent Zero
  Lite used fewer tokens in 94 of 100 tests, averaging a 39.7% reduction, with
  reproduction scripts in the repository.
- **[08:06–09:50]** Asked to build and test a memory system for itself, the
  agent reads a skill about its own documentation and builds one. Configuration
  exists at a global user level and per directory, inherited top to bottom;
  per-project extensions can live in the user's folder linked to the directory,
  or in the project folder if they should be shared.
- **[09:50–11:44]** Plugins bundle extensions, code, and prompts, and can be
  installed from a repository, after which the framework reloads. Built-in
  plugins include connectors for Anthropic, Gemini, and OpenAI Codex. He says
  the framework tries to heal broken LLM connections, and warns that malicious
  third-party extensions can run code immediately.
- **[11:44–12:23]** The memory system is built, tested, and active, storing
  that the user's name is Alex and recalling it in a new window. He calls it
  very simple but working.

## Concepts

- Minimal agent harnesses and default tool count
- Token efficiency and system prompt size
- Self-benchmarking and reproducibility
- Extensions, plugins, and self-extension
- Layered global and per-project configuration
- Third-party extension risk

## Relevance to the book

The video compares two coding-agent harnesses on token use and argues that
fewer built-in tools can make an agent cheaper and more flexible. It supports
the harness discussion in Chapter 04 and the tooling discussion in Chapter 06.

## Transcript

The full transcript is
[`transcripts/transcript_ekjWZNXcfCk.md`](transcripts/transcript_ekjWZNXcfCk.md)
(yt-dlp, manual English subtitles, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
