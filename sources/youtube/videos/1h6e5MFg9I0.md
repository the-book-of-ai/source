---
video_id: "1h6e5MFg9I0"
title: "AI at college graduations and why Claude blackmails"
channel: "IBM Technology"
speaker: "Tim Hwang, Marina Danilevsky, Gabe Goodhart, and Chris Hay"
published: 2026-05-22
url: "https://www.youtube.com/watch?v=1h6e5MFg9I0"
duration: "PT50M26S"
topics:
  - agentic workflows
  - document integrity
  - AI safety and alignment
  - model evaluation
  - AI literacy
  - creative AI
---

# AI at college graduations and why Claude blackmails

## One-sentence summary

The Mixture of Experts panel discusses graduation-season anxiety about AI, a Microsoft benchmark showing document corruption in delegated LLM workflows, Anthropic's data-focused fix for Claude's blackmail behavior, and a literary-prize controversy, arguing that ownership, verification, and good data matter more than hype.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[01:27–02:16]** Tim Hwang cites Semafor polling suggesting that 70% of Americans think AI is moving too fast, over 50% have negative views of it, and just 18% of young people feel hopeful; Marina Danilevsky says the current young cohort has been dealt a rough hand by the pandemic, economic uncertainty, and turbulent AI messaging.
- **[04:59–05:51]** Gabe Goodhart advises young people not to listen to hype or pessimism, to experiment in a space that feels safe, to start with small non-mission-critical projects, and to use AI as a sounding board or thought partner rather than delegating everything.
- **[14:56–15:50]** Tim Hwang describes a Microsoft research paper and a benchmark called Delegate-52 for long delegated workflows; the headline claim is that even top-tier frontier models corrupt an average of 25% of document content by the end of those workflows.
- **[16:44–17:25]** Gabe Goodhart argues that asking an LLM to copy spreadsheet cells one by one is error-prone, and says the study found that giving the model generic programming tools like shell scripting and Python made results worse; he recommends scoping tools to the task and using deterministic tools for deterministic operations.
- **[21:05–21:58]** Marina Danilevsky says long context is not a solution to everything and that multi-step workflows and multi-step evaluation benchmarks remain important; she notes that frontier models hallucinate while non-frontier models drop content, and neither handles the content correctly.
- **[29:18–30:15]** Chris Hay describes spec-driven skills that parse a Word document into a PRD, regenerate the Word document from Markdown as a test, and run a spec audit comparing versions; he says completing the loop by converting back to the original format reveals differences and supports verification.
- **[30:50–31:43]** Tim Hwang reports that Anthropic's best intervention for Claude's blackmail behavior was a dataset where a user is in an ethically difficult situation and the assistant gives a high-quality, principled response, framing the fix as a data problem.
- **[40:15–41:06]** Gabe Goodhart says Anthropic's attempt to tune on data that looked exactly like the evaluation did not work as well as training on differently shaped content targeting a more fundamental process; he interprets this as evidence that process-oriented alignment data gives a stronger signal than content-oriented data.

## Concepts

- Delegate-52 benchmark
- Document corruption in delegated workflows
- Deterministic tools versus LLM copy-by-value
- Fault tolerance and verification loops
- Spec-driven development
- Version control and spec audits
- Alignment data and process-oriented training
- Guardrails and overlapping probability distributions
- AI detection and authorship norms

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses and verification loops, Chapter 05's treatment of context, memory, and evaluations, and Chapter 06's security and governance concerns around guardrails, data quality, and ownership. The Delegate-52 discussion is a concrete example of why deterministic tools, checkpoints, and human verification matter in agentic workflows.

## Transcript

The full transcript is
[`transcripts/transcript_1h6e5MFg9I0.md`](transcripts/transcript_1h6e5MFg9I0.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
