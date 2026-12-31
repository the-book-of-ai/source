---
video_id: "Y68FF_nUSWE"
title: "What Is Vibe Coding? Building Software with Agentic AI"
channel: "IBM Technology"
speaker: "Cedric Clyburn"
published: 2026-01-31
url: "https://www.youtube.com/watch?v=Y68FF_nUSWE"
duration: "PT7M"
topics:
  - vibe coding
  - agentic AI
  - AI-assisted development
  - spec-driven development
  - test-driven development
  - code review and security
---

# What Is Vibe Coding? Building Software with Agentic AI

## One-sentence summary

Cedric Clyburn explains vibe coding as an iterative, agent-assisted way to generate and revise code quickly, then outlines practices such as test-driven development, spec-driven development, version control, and security review to make the output safer and more production-ready.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:27]** Vibe coding is introduced as AI-assisted coding inside an IDE such as VS Code or IntelliJ, where a developer works with a coding agent and asks it to build or modify project code.
- **[00:27–01:19]** In the demonstrated workflow, the developer asks an agent for a Java banking API with specific dependencies, reviews proposed file edits, approves or rejects them, runs the code, and fixes issues on the fly.
- **[01:19–02:10]** Clyburn describes vibe coding as giving in to the vibes while building an application, with the code editor acting as an agent that has access to project tools. He calls it fast and fun for demos or building from scratch, but tricky for production.
- **[02:10–03:05]** He defines vibe coding as generating code with large-language-model assistance while possibly not fully reading the generated code, using a loop of prompting, accepting or declining changes, running code, and fixing it. He says it suits scaffolding, asking questions about a codebase, building a CLI or UI, and scripting.
- **[03:05–03:57]** He warns that trusting a language model can expose projects to hallucinations and that vibe coding may skip traditional practices such as tests, reviews, continuous integration, and documentation needed for deployment-ready code.
- **[03:57–04:51]** Before coding, he recommends architecture and design work using test-driven development as a deterministic way to guide the application, and spec-driven development as a clear outline of desired outcomes that can be checked off as work proceeds.
- **[04:51–05:41]** He says tools such as the Model Context Protocol can help coding agents stay current with libraries and documentation and run automated testing. He also recommends Git versioning, linting, type checks, dependency and secret security scanning, and using a separate agent to review code before it is pushed.
- **[05:41–06:32]** He claims most coding agents can adapt to a project's libraries, tools, and development practices and include that context in the system prompt to help architect, implement, and review code. He concludes that vibe coding is powerful but carries responsibility.

## Concepts

- Vibe coding
- Agentic coding loop
- Test-driven development
- Spec-driven development
- Model Context Protocol
- Git versioning and rollback
- Security scanning for dependencies and secrets
- Separate review agent

## Relevance to the book

This source supports Chapter 04's discussion of coding agents, tool use, and harness practices, and Chapter 05's emphasis on specifications, tests, and review loops. It also connects to Chapter 06 by showing where security scanning, secret detection, and independent review fit into an AI-assisted development workflow.

## Transcript

The full transcript is
[`transcripts/transcript_Y68FF_nUSWE.md`](transcripts/transcript_Y68FF_nUSWE.md).
Cite ranges from the `[mm:ss]` prefixes in that file.
