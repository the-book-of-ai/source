---
video_id: "ueLPr_YjAnY"
title: "DevSecOps for AI Coding Agents: Why Scanning Isn’t Enough"
channel: "IBM Technology"
speaker: "Jeff Crume"
published: 2026-12-07
url: "https://www.youtube.com/watch?v=ueLPr_YjAnY"
duration: "PT11M1S"
topics:
  - devsecops
  - ai coding agents
  - agentic AI security
  - shift-left security
  - human-in-the-loop
  - software delivery governance
---

# DevSecOps for AI Coding Agents: Why Scanning Isn’t Enough

## One-sentence summary

Jeff Crume argues that because AI coding agents now modify files, add
dependencies, execute commands, and act across the whole delivery workflow,
security must govern what agents are allowed to do before they act — not just
scan the code they produce — and that DevSecOps, extended with human approval,
is the framework for doing so.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:30]** AI coding agents do far more than generate code: they can
  modify files, introduce dependencies, execute commands, interact with tools,
  run tests, find vulnerabilities, and perform multistep tasks across the
  development workflow. Crume argues this makes the problem space much larger
  than asking whether generated code is secure.
- **[01:11–01:48]** DevSecOps integrates security throughout the entire
  software lifecycle instead of treating it as a final checkpoint before
  deployment. Crume claims the historical hand-off to security near the end
  produced delays, rework, and findings at the point where fixes are most
  expensive.
- **[02:51–03:51]** Crume distinguishes shift-left from DevSecOps: shift-left
  asks *when* security happens (earlier), while DevSecOps asks *how* software
  changes are securely governed across the entire workflow — control,
  validation, traceability, review, testing, and deployment. He says the
  distinction matters most when AI agents perform work across multiple stages.
- **[04:24–04:55]** With agentic AI, the earlier question is not only "is the
  code secure?" but "should this change be allowed to happen at all?" Crume
  calls this control before action: what files the agent may modify, what
  repositories it may access, what commands it may execute, what systems it may
  interact with, and what approvals are required.
- **[05:32–06:04]** Crume sketches a DevSecOps pipeline for AI-assisted
  development: generate, scan (vulnerabilities, secrets, risky dependencies,
  policy violations), test, review, validate against business, operational, and
  compliance requirements, then deploy through governed workflows.
- **[06:39–07:12]** The pipeline is a feedback loop rather than a straight line:
  findings are fed back into development, code is updated, tests are rerun, and
  validation repeats. Crume warns that a common mistake is treating validation
  as synonymous with scanning, since scanning only catches known
  vulnerabilities, insecure patterns, and common misconfigurations.
- **[07:37–08:30]** Crume argues many security issues depend on context —
  relationships across files, business logic, architectural decisions, and how
  changes interact across a repository — so validation must include testing,
  dependency analysis, architectural review, contextual risk assessment, and
  human judgment. More agent autonomy should not mean less developer authority:
  AI may analyze, surface findings, prioritize risks, and recommend next steps,
  but humans should retain approval and merge authority (human in the loop).
- **[09:01–09:30]** Agentic AI expands the attack surface dramatically, since
  agents interact with files, documentation, developer tools, commands,
  dependencies, tests, and CI/CD workflows. Crume says security teams must
  govern two separate dimensions: what the agent creates and what the agent is
  allowed to do.

## Concepts

- DevSecOps as lifecycle-wide security governance
- Shift-left security (timing) versus DevSecOps (governance)
- Control before action for agentic systems
- Agent permissions: files, repositories, commands, systems, approvals
- Generate → scan → test → review → validate → deploy pipeline
- Feedback loops and continuous re-validation
- Context-dependent risk beyond pattern scanning
- Human-in-the-loop approval and merge authority
- Expanded agentic attack surface and dual governance dimensions

## Relevance to the book

This source directly supports Chapter 04 (Agents & Harnesses) and Chapter 05
(Building a Stack / Context Engineering / Evaluation). Crume's "control before
action" framing supplies vocabulary for scoping what an agent may touch —
files, repositories, commands, tools, and approvals — which maps onto harness
design and permission boundaries. His distinction between scanning and
validation reinforces the book's argument that evaluation must be
context-aware and multi-layered rather than a single automated check, and his
human-in-the-loop position aligns with the book's treatment of developer
authority over agent output. It also extends Chapter 01's foundations with a
governance lens on agentic software delivery.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_ueLPr_YjAnY.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
