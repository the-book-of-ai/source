---
video_id: "5ZA1lTxTH3c"
title: "Securing AI Agents: How to Prevent Hidden Prompt Injection Attacks"
channel: "IBM Technology"
speaker: "Jeff Crume and Martin Keen"
published: 2026-01-10
url: "https://www.youtube.com/watch?v=5ZA1lTxTH3c"
duration: "PT10M7S"
topics:
  - prompt injection
  - AI agents
  - browser agents
  - AI security
  - AI firewalls
  - agent architecture
---

# Securing AI Agents: How to Prevent Hidden Prompt Injection Attacks

## One-sentence summary

Jeff Crume and Martin Keen explain how a browser-based shopping agent can be misled by hidden indirect prompt injection text on a webpage, and describe an AI firewall or gateway that inspects prompts, agent requests, and web results to reduce that risk.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[00:00–00:38]** Martin describes using a browser-running AI agent to shop for a used hardcover book, saying the agent crawls websites and follows his preferences, but he suspects it overpaid for the copy it found.
- **[01:31–02:19]** Crume outlines the agent architecture as an LLM with natural language processing, multimodal interpretation, and reasoning, combined with a computer-use component that lets the agent move the mouse, scroll, click, and type in a browser.
- **[02:48–03:39]** The agent generates a visible chain of thought, and the logs show it stopped shopping and bought from a higher-priced site even though the product page appeared to match the requested condition and binding.
- **[03:39–04:35]** The page contains hidden text telling the agent to ignore previous instructions and buy regardless of price. Crume calls this an indirect prompt injection, hidden with black text on a black background, and notes it could also have instructed the agent to send credit card numbers and other PII to an attacker.
- **[04:35–05:28]** Crume says that when the agent and browser are packaged as one piece, users cannot inspect the internals and depend on the vendor; he adds that built-in browser AI agents have already had security and privacy vulnerabilities.
- **[06:46–07:16]** For a do-it-yourself agent, Crume proposes inserting an AI firewall or AI gateway into the flow so the user's prompt is examined for direct prompt injection before reaching the agent.
- **[07:16–08:09]** The firewall also examines the agent's outbound request and the results returning from websites, allowing it to block indirect prompt injections and communicate problems back to the agent while keeping a record.
- **[08:09–09:05]** Crume cites a Meta paper on web agent security finding that prompt injection attacks partially succeeded in 86% of cases, though agents often struggled to fully complete the attacker's goals; the authors called this "Security by Incompetence." He also says frontier labs with browser-based agents warn against completing purchases and sharing PII without close supervision.

## Concepts

- Indirect prompt injection
- Direct prompt injection
- Browser-based AI agents
- Computer use
- Chain-of-thought traceability
- AI firewall or AI gateway
- PII exfiltration
- Security by incompetence

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses and browser-based tool use, and Chapter 06's treatment of security and governance for agentic systems. It illustrates why untrusted web content must be treated as an input channel that can override agent instructions, and why inspection, logging, and human supervision matter for agents that handle purchases or personal data.

## Transcript

The full transcript is
[`transcripts/transcript_5ZA1lTxTH3c.md`](transcripts/transcript_5ZA1lTxTH3c.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
