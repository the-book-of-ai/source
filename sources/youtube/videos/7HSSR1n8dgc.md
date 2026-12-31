---
video_id: "7HSSR1n8dgc"
title: "ADK vs RAG: How to Choose the Right AI Stack"
channel: "IBM Technology"
speaker: "Katie McDonald"
published: 2026-04-21
url: "https://www.youtube.com/watch?v=7HSSR1n8dgc"
duration: "PT6M30S"
topics:
  - AI architecture
  - agents
  - RAG
  - retrieval
  - hybrid systems
  - AI stack selection
---

# ADK vs RAG: How to Choose the Right AI Stack

## One-sentence summary

Katie McDonald uses a hardware-store analogy to argue that ADK-style agent architectures are for action and procedural reasoning, RAG-style retrieval pipelines are for grounding answers in documents, and most real systems combine both.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–01:05]** McDonald compares AI architecture choices to a hardware store with a tool aisle and a reference-guide aisle: one performs work, while the other supplies information needed to do the job correctly. She says the same decision applies to AI systems and offers a mental model for choosing between ADK-style agent architectures and RAG-style retrieval pipelines, including when to combine them.
- **[01:05–01:44]** She describes ADK, the Agent Development Kit, as focused on action and reasoning: agents perform multi-step tasks, call workflows, use tools, follow instructions, and make decisions. She lists step-by-step reasoning, tool use, rules or processes or logic, and consistent repeatable behavior as key characteristics.
- **[01:44–02:15]** She says ADK works well when AI needs to perform tasks in a predictable sequence, then introduces RAG as focused on knowledge and accuracy, with the model connecting to documents and retrieving information before responding.
- **[02:15–02:51]** She frames the simplest choice as whether the AI is meant to act or recall: ADK says “do something for me,” while RAG says “tell me something about my data.” She says to use ADK when the work is procedural, citing multi-step workflows, drafting or transforming content, IT or HR assistance, and task coordination or triage.
- **[02:51–03:22]** She says to choose ADK when the value comes from reasoning rather than memory, and when reliable, consistent behavior makes evaluation simple. Cited use cases include onboarding assistance, workflow automation, writing assistance, form completion, and operational triage.
- **[03:22–04:23]** She says to choose RAG when data is the source of truth and accuracy must come from documents rather than the model's internal guesswork. Ideal content includes PDFs, policies and regulations, technical documentation, product manuals, and long-form knowledge bases; she also pitches RAG for high-volume, high-detail, constantly changing information and varied questions, with use cases such as knowledge search, research assistance, legal or medical document lookup, and technical support grounded in documentation.
- **[04:23–05:47]** She says most real-world systems use both: ADK handles task flow, logic, steps, and decision-making while RAG supplies accurate information from documents. Hybrid examples include legal and engineering co-pilots, healthcare assistants, and enterprise task co-pilots; she maps content generation with low retrieval and high reasoning to ADK, internal knowledge search to RAG, automation or IT assistance and multi-step tool use to ADK, and domain-expert co-pilots with deep retrieval plus complex reasoning to the hybrid approach.
- **[05:47–06:15]** In the hardware-store recap, ADK is the tool aisle that performs steps, acts, and builds, while RAG is the reference aisle that provides information and grounds work in facts. She says most successful projects use both aisles and that answering whether the AI should act, know, or do both makes the architecture clear.

## Concepts

- ADK (Agent Development Kit)
- RAG (retrieval-augmented generation)
- Agentic task workflows and tool use
- Retrieval grounding and source-of-truth documents
- Hybrid AI architecture
- Procedural reasoning versus knowledge recall
- Evaluation simplicity from consistent behavior

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses and tool-using workflows, and Chapter 05's treatment of context, retrieval, memory, and building a stack. It offers a simple decision heuristic—act versus recall—and a hybrid pattern for pairing orchestration with document grounding.

## Transcript

The full transcript is
[`transcripts/transcript_7HSSR1n8dgc.md`](transcripts/transcript_7HSSR1n8dgc.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
