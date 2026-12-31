---
video_id: "u-kn-BEvU5U"
title: "Give Agent Zero a New Memory with DB Hub"
channel: "Agent Zero"
speaker: null
published: 2026-11-24
url: "https://www.youtube.com/watch?v=u-kn-BEvU5U"
duration: "PT14M33S"
topics:
  - pluggable agent memory
  - external databases as memory backends
  - vector databases and embeddings
  - secrets handling for connection credentials
---

# Give Agent Zero a New Memory with DB Hub

## One-sentence summary

Chadwick walks through DB Hub, a plugin he made for Agent Zero, and uses it to
connect external databases such as Neon and Qdrant so they can replace or
augment Agent Zero's built-in memory.

## Key claims

These are the presenter's claims and demonstrations, taken from the timed
transcript. The captions often spell Qdrant as "Quadrant" or "Kube
Drain"; the summary uses the spelling from the video title.

- **[00:03–01:16]** Chadwick introduces DB Hub, a plugin he made about a month
  earlier, and says the goal is to swap out Agent Zero's built-in memory,
  which is also a plugin, for various databases. He says he had already tried
  Neon and SpacetimeDB.
- **[02:05–03:19]** The plugin lists several databases. He thinks ChromaDB had
  some issues. Setting up a Neon connection, he says most selections prefill
  what they can, and some allow OAuth. Once connected, the plugin offers a
  view similar to the database's own web or local interface, including SQL.
- **[04:46–05:55]** When a database is set up for Agent Zero to use, it
  creates the memory tables Agent Zero expects, which he says should make the
  switch fairly seamless. Sensitive values such as passwords can be hidden or
  moved to secrets.
- **[05:55–08:27]** A first attempt to record a memory does not appear in
  Neon, which he attributes to the connection not being turned on. After
  turning it on and retrying, a memory is recorded and he finds it in the
  database.
- **[08:27–09:45]** He shows the hub's view of stored messages and embeddings,
  and notes that some databases require creating a project first, which can be
  done from a Docker Terminal plugin.
- **[09:45–11:53]** He connects Qdrant, a vector database, on a free-tier
  cluster. A test reports that Qdrant write, recall, and deletion passed. He
  asks Agent Zero to record a few random facts and then finds them in Qdrant.
- **[11:53–14:20]** He says the plugin covers commonly used database types,
  including SQL, graph, vector, and key-value stores such as Redis and Convex.
  He describes DB Hub as usable not just for storage but as a replacement for
  or augmentation of Agent Zero's current memory, and mentions an agent help
  button.

## Concepts

- Pluggable agent memory
- External databases as memory backends
- Vector databases and embeddings
- Secrets handling for connection credentials

## Relevance to the book

The video shows agent memory as a replaceable component backed by external
databases, which relates to memory in the harness discussion in Chapter 04 and
to supporting infrastructure in Chapter 06.

## Transcript

The full transcript is
[`transcripts/transcript_u-kn-BEvU5U.md`](transcripts/transcript_u-kn-BEvU5U.md)
(yt-dlp, manual English subtitles, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
