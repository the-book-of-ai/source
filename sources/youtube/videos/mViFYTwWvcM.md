---
video_id: "mViFYTwWvcM"
title: "Spec-Driven Development: AI Assisted Coding Explained"
channel: "IBM Technology"
speaker: "Cedric Clyburn"
published: 2026-02-28
url: "https://www.youtube.com/watch?v=mViFYTwWvcM"
duration: "PT8M59S"
topics:
  - spec-driven development
  - AI-assisted coding
  - vibe coding
  - software development lifecycle
  - requirements engineering
  - coding agents
---

# Spec-Driven Development: AI Assisted Coding Explained

## One-sentence summary

Cedric Clyburn explains spec-driven development as an AI-assisted coding approach that uses explicit specifications and SDLC-style planning to guide coding agents, contrasting it with iterative prompt-based vibe coding.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:57]** Clyburn claims the hardest part of building applications is shifting from writing and reviewing code to effectively conveying intent to an LLM, and presents spec-driven development as an important skill for AI engineers and application builders.
- **[00:57–01:53]** In his description of vibe coding, a developer starts with an initial prompt to an AI coding agent, the model generates code, and the developer repeatedly edits the prompt and regenerates until reaching a desired implementation.
- **[01:53–02:46]** Clyburn says vibe coding can produce different results across attempts and skips the traditional software development lifecycle, or SDLC.
- **[02:46–03:38]** He describes the SDLC as starting with planning and design using project requirements or a PRD, followed by implementation, testing and quality assurance, deployment from development to staging to production, and maintenance. Spec coding adds these lifecycle components to AI-generated development.
- **[03:38–04:32]** In spec-driven development, the initial prompt describes desired behavior and constraints rather than a specific implementation. That specification is used as a contract to create requirements that guide code, tests, documentation, and verification, and the user can approve or edit the requirements before implementation begins.
- **[04:32–05:23]** Clyburn says approved requirements can become a design document with to-dos for each implementation step. He argues that AI models need proper instructions, so a specification is better than having the model guess at a solution.
- **[05:23–06:20]** He contrasts traditional code-first development, test-driven development, and spec-driven development, which moves from specifications to design documents and requirements before code. He calls spec-driven development like test-driven and behavior-driven development "on steroids."
- **[06:20–07:59]** In his login-page example, vibe coding relies on a quick prompt and may require back-and-forth because the model could implement the feature in many ways. Spec-driven development instead defines the feature, a `/login` POST endpoint, username and password variables, a failure code for missing input, and test cases such as valid credentials returning a 200 code, which he says reduces ambiguity for coding agents.

## Concepts

- Spec-driven development
- Vibe coding
- Software development lifecycle (SDLC)
- Product requirements document (PRD)
- Requirements as a contract
- Design documents and implementation to-dos
- Test-driven and behavior-driven development
- Coding-agent ambiguity and verification

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses and planning by showing how explicit specifications can structure work before a coding agent implements anything. It also connects to Chapter 05's treatment of evaluation and verification, since the speaker presents requirements and generated test cases as ways to reduce ambiguity and guide downstream checks.

## Transcript

The full transcript is
[`transcripts/transcript_mViFYTwWvcM.md`](transcripts/transcript_mViFYTwWvcM.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
