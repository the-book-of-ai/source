---
video_id: "8C3LB6TPxwk"
title: "LangGraph vs OpenAI Agents SDK vs Claude Agent SDK"
channel: "Kai"
speaker: null
published: 2026-09-04
url: "https://www.youtube.com/watch?v=8C3LB6TPxwk"
duration: "PT16M44S"
topics:
  - agent frameworks
  - langgraph
  - claude agent sdk
  - openai agents sdk
---

# LangGraph vs OpenAI Agents SDK vs Claude Agent SDK

## One-sentence summary

Kai argues the three major agent frameworks have largely converged underneath — handoffs are tool calls and graph frameworks share a pattern — so the decision should turn on version stability, language support, latency, and especially each vendor's terms, not GitHub stars or primitives. He recommends Claude Agent SDK for coding on Anthropic models, OpenAI's SDK for fast starts on OpenAI models, and LangGraph for durable multi-step work.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[02:35–04:13]** GitHub stars are nearly meaningless here: Claude Agent SDK has about 8,000 Python stars (1,700 TypeScript) and LangGraph about 28,000, while Microsoft's AutoGen leads at over 60,000 despite no meaningful commit since April, in the speaker's account.
- **[04:13–06:15]** The frameworks' primitives have converged: every handoff is underneath a tool call such as transfer-to-agent, and LangGraph, Google's ADK, and Microsoft's framework converge on an explicit graph over shared state; LangChain middleware runs inside compiled LangGraph.
- **[06:15–08:11]** Version stability differs sharply: LangGraph has crossed 1.0 (transcribed as 1.11), OpenAI Agents SDK is at 0.22 after about 18 months, and Claude Agent SDK is at patch 152 of 0.2 — so only LangGraph promises no breaking changes within a major version.
- **[06:49–08:11]** Contrary to a circulating comparison, OpenAI's SDK does have resume/checkpointing: 0.14 added resume via run state and snapshots, 0.20 durable staged input, and 0.22 checkpointing, though LangGraph's typed state, per-field reducers, and Postgres checkpointer remain better.
- **[08:11–09:25]** Language and latency can decide: Claude Agent SDK is Python/TypeScript only, with Anthropic's documented workaround for other languages being to run the CLI as a subprocess and parse JSON, while Google's ADK ships four languages; one developer clocked roughly 10 seconds of Claude Agent SDK latency versus subsecond on a lighter framework (a single measurement, not a benchmark).
- **[09:25–11:02]** Claude Agent SDK — Claude Code shipped as a library, with hooks, sub-agents, permissions, sessions, skills, and plugins — is the strongest option for coding, computer-use, and filesystem work because the model was reinforcement-learned on coding and the harness was the production coding assistant first.
- **[11:02–12:47]** Anthropic's documentation bars third-party developers, unless previously approved, from offering claude.ai login or subscription rate-limit access in products built on the SDK (API-key authentication is required), and bars calling the product Claude Code; neither rival has a comparable clause. A May billing change moving SDK apps to a dedicated monthly credit was paused on its June 15 due date with no replacement announced as of recording.
- **[12:47–13:38]** All three vendors now offer managed tiers (Claude Managed Agents in April; managed Deep Agents in public beta for OpenAI in August, US-only, CLI-first), but Anthropic states Managed Agents is not currently eligible for zero data retention or a HIPAA BAA, which ends the evaluation for healthcare, fintech, and legal users.
- **[13:38–15:58]** The speaker's decision rule, attributed to LangChain CEO Harrison Chase: the more in-distribution the work is for the model (coding for Claude), the better an off-the-shelf harness performs; out-of-distribution workflows (claims triage, refund policies, clinical documentation) need self-built infrastructure — hence Claude Agent SDK for coding/computer-use agents on Anthropic models with API keys, OpenAI's SDK (pinned) for quick OpenAI builds, and LangGraph for multi-step processes with human approval gates that cannot restart from zero.

## Concepts

- Agent harness vs model
- Handoffs as tool calls
- Explicit graphs over shared state
- Checkpointing and durable state
- Version stability as dependency risk
- In-distribution vs out-of-distribution work
- Vendor terms as the real evaluation

## Relevance to the book

Directly supports Chapter 04 (Agents and Harnesses) on harness design, checkpointing, and prompt-injection-adjacent vendor restrictions, and Chapter 05 (Building a Working Stack) on framework selection, pinning, and compliance checks. Most version numbers and terms are as of 2026-09-04 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_8C3LB6TPxwk.md`](transcripts/transcript_8C3LB6TPxwk.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
