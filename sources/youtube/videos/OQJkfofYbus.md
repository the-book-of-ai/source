---
video_id: "OQJkfofYbus"
title: "Agent Zero 🤖 Live Formatting & Document RAG"
channel: "Agent Zero"
speaker: null
published: 2025-06-20
url: "https://www.youtube.com/watch?v=OQJkfofYbus"
duration: "PT7M14S"
topics:
  - markdown and latex response formatting
  - streaming responses
  - retrieval-augmented generation over documents
  - vector databases
---

# Agent Zero 🤖 Live Formatting & Document RAG

## One-sentence summary

The developer presents Agent Zero version 0.8.7, with markdown, emoji, and
LaTeX response formatting rendered in real time, and a document query tool
that uses a vector database to answer questions about large documents.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript.

- **[00:02–00:55]** Version 0.8.7 improves output formatting and speed and
  adds a document query tool, a RAG tool for analyzing large documents such as
  PDFs through questions. He notes the project passed 10,000 GitHub stars.
- **[00:55–02:11]** The agent is instructed to respond in markdown with emojis
  as icons and LaTeX for math. Asked for the volume of a 10 meter sphere, it
  calculates precisely in Python and explains the math in steps. He compares
  the style to GPT 4.5 in ChatGPT.
- **[02:11–03:33]** Markdown allows tables, lists, links, clickable links to
  files in the container, and inline images. Responses now render in real time
  once the response tool is identified, so users can read along. He shows a
  system load table rendered live.
- **[03:33–04:01]** For complex math, the agent uses Python for calculation
  and markdown for explanation, showing matrices and the result.
- **[04:01–05:23]** Other message bubbles will become collapsible. The
  document query tool answers questions about Word or PDF documents; asked
  about risks and obligations in a contract template, it loads the document
  into a vector database, asks questions, and uses an AI model to answer,
  producing a summary.
- **[05:23–06:47]** With a Czech document and an English question, the agent
  gives the original, an English translation, and a response. The tool handles
  common formats stored locally or remotely and large documents such as books.
  He expects this to be the last 0.8 release and previews the 0.9 series,
  including splitting the agent into roles such as coder and researcher.

## Concepts

- Markdown and LaTeX response formatting
- Streaming responses
- Retrieval-augmented generation over documents
- Vector databases
- Multilingual documents

## Relevance to the book

The video shows document question answering through retrieval inside an agent
harness, supporting the agents-and-harnesses discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_OQJkfofYbus.md`](transcripts/transcript_OQJkfofYbus.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
