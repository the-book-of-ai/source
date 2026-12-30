---
video_id: "7Voh-jWR1qw"
title: "Agent Zero 🤖 2nd update - UI, knowledge, subfolders"
channel: "Agent Zero"
speaker: null
published: 2024-09-01
url: "https://www.youtube.com/watch?v=7Voh-jWR1qw"
duration: "PT7M19S"
topics:
  - web ui for agents
  - prompt subfolders and overrides
  - vector database choice
  - knowledge base import
---

# Agent Zero 🤖 2nd update - UI, knowledge, subfolders

## One-sentence summary

The developer presents Agent Zero's second update, introducing a web UI
prototype, splitting the entry point into CLI and UI runners, adding prompt
subfolders, switching the memory vector database to FAISS, and adding a
knowledge folder imported into memory.

## Key claims

These are the developer's explanations and demonstrations, taken from the
timed transcript.

- **[00:02–01:39]** In the new web UI, he asks for an Ethereum address
  starting with three zeros. Message boxes show the agent's instructions,
  thoughts, and original JSON, then the code execution with its output, then
  the response with the address and private key. Pausing, intervention, and
  logs still work, and a pause and resume button is available.
- **[01:39–03:18]** `main.py` was split into `run_cli.py` and `run_ui.py`;
  the UI starts a Flask server. Setup moved into `initialize.py`, shared by
  both, where models and runtime parameters are configured. Default prompts
  moved into a default subfolder, and a custom prompt subfolder overrides only
  the files with matching names.
- **[03:18–04:54]** The memory vector database changed from Chroma to FAISS to
  fix a bug with score-threshold search and improve quality. A knowledge
  folder holds documents imported into memory when the vector database starts,
  supporting text, PDF, CSV, HTML, JSON, and markdown. He imports a chemistry
  book, split into 89 documents, and the agent answers a question from it.
- **[04:54–07:10]** Memory, knowledge, and prompts support subdirectories set
  in `initialize.py`. He plans UI improvements, speech features, more memory
  layers, and replacing the Perplexity API with an open-source alternative.
  Changes go through development and testing branches first.

## Concepts

- Web UI for agents
- Prompt subfolders and overrides
- Vector database choice
- Knowledge base import

## Relevance to the book

The video covers early structure of an agent framework, including prompt
organization and knowledge import into memory, supporting the
agents-and-harnesses discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_7Voh-jWR1qw.md`](transcripts/transcript_7Voh-jWR1qw.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
