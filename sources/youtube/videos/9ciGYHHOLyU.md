---
video_id: "9ciGYHHOLyU"
title: "LLM Wiki + OKF Every Local AI Now Shares ONE Memory"
channel: "Kai"
speaker: null
published: 2026-07-23
url: "https://www.youtube.com/watch?v=9ciGYHHOLyU"
duration: "PT9M15S"
topics:
  - local ai memory
  - llm wiki
  - okf
  - mcp
  - llama.cpp
---

# LLM Wiki + OKF Every Local AI Now Shares ONE Memory

## One-sentence summary

Kai describes building a shared, local memory for all his AI tools from Andrej Karpathy's LLM Wiki and Google's OKF: instead of asking a local model to follow the memory spec itself, a separate librarian agent — exposed over MCP and running on his existing llama.cpp server — files, links, and retrieves plain-markdown memories, so every agent shares one memory with no cloud in the loop.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:27]** Local AI sessions start from scratch each time, and most bolt-on memory systems are too heavy, cloud-based, or assume a frontier model that follows tool specs reliably; RAG suits large, mostly static corpora, whereas personal context changes constantly and would need re-chunking and re-embedding on every update.
- **[01:27–02:44]** A first attempt — a skill file embedding the OKF spec and the memory root path — half-worked: the local model ignored the root, created folders in the wrong place, and forgot to update the index. The fix is a library-plus-librarian design: indexed markdown with links between files, deterministic rules, and model calls only when a decision is genuinely needed, plus a web UI and graph visualizer.
- **[02:44–04:07]** Other agents reach the memory through a handful of MCP tools — query (read-only), update memory (edit), add memory (write) — so client agents never carry the OKF spec or memory rules. The librarian runs on the same llama.cpp server as everything else, auto-discovers the loaded model, and sits behind llama-swap so a memory query never triggers a model swap; the harness, memory, and model all run on the speaker's own machine.
- **[04:07–05:30]** It first broke at the client: the client model only saw tool names (query, add, update, status) and answered from its own head without checking memory. The fix generates a seed memory — a live summary of what the base contains, phrased as what each concept is about rather than file names — pushed at session start via the MCP instructions field and the query tool's description.
- **[05:30–06:19]** Memory then behaved like a junk drawer (e.g. a standalone Hyderabad file disconnected from the existing profile), fixed by two rules: enrich before you create (patch attributes into existing concepts) and link both ways (patch related concepts too). Gemma 12B handled the mechanics but got the enrich/link decisions wrong; Qwen 3 30B-A3B on a single consumer GPU, in the speaker's account, made those decisions correctly unaided.
- **[06:19–07:53]** A deterministic lint step flags orphans and broken links (excluding auto-generated index files as link sources, or orphan detection is useless), and a maintain tool rewires orphans — orphans went from one to zero on their own. Contradictions are handled by removing the old fact everywhere, rewriting the file if needed (Hyderabad cleanly replaced by Bangalore). Because it all runs through MCP, every agent shares the same memory of projects, preferred tools, and the local box's IP.
- **[07:53–08:48]** Planned next steps are a hot cache tier of recent memories and a "dreaming" feature that reorganizes and links memory while the machine idles. The project is open, built on Karpathy's LLM Wiki and Google's OKF specification.

## Concepts

- LLM Wiki and OKF
- Librarian agent pattern
- MCP tools as a memory layer
- Seed memory at session start
- Enrich-before-create and bidirectional linking
- Memory lint: orphans and contradictions

## Relevance to the book

Supports Chapter 03 (Running a Model) on llama.cpp-based local stacks, Chapter 04 (Agents and Harnesses) on MCP tool design and shared agent memory, and Chapter 05 (Building a Working Stack) on owning memory as plain markdown. Model comparisons (Gemma 12B vs Qwen 3 30B-A3B) are the speaker's single-machine observations and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_9ciGYHHOLyU.md`](transcripts/transcript_9ciGYHHOLyU.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
