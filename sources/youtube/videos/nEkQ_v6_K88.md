---
video_id: "nEkQ_v6_K88"
title: "MemKernel | Is This The End of Vector Databases?"
channel: "Kai"
speaker: null
published: 2026-12-27
url: "https://www.youtube.com/watch?v=nEkQ_v6_K88"
duration: "PT29M08S"
topics:
  - agents
  - local inference
  - kv cache
  - open-source tools

# MemKernel | Is This The End of Vector Databases?

## One-sentence summary

Kai reviews MemKernel, a free local memory tool that keeps a small fixed-size store of short fact cards and checks it on every message, and concludes it remembers what the user said far better than what the assistant said, so it complements rather than replaces searchable logs and rule files.

## Key claims

These are the creator's claims, summarized from the transcript; they have not been
independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript. Auto-captions garble several names ("Quinn 4", "Memcortex", "Ermis"/"Hermes", "MemZero"); the summary uses the names as they appear in
context.

- **[00:01–01:36]** Kai recalls his own shared text-file memory being ignored by a model until he handed it a summary, and introduces MemKernel as a tool that checks a 128 KB memory on every message. AI Signal Lab hid 12 facts in a long chat with Qwen 4 35B on a 12 GB card: the model alone found three, with MemKernel all 12.
- **[01:36–04:57]** Facts are lost by falling out of the context window, by compaction summaries, or by starting a new chat. MemKernel holds 433 cards of 12–36 words at normal size; a model writes cards in the background, newer cards replace outdated ones, and two small helper models retrieve about four matching cards per question by words and meaning. In the maker's test 108,000 tokens of history became 1,567.
- **[04:57–09:24]** On the maker's 500-question test with DeepSeek V4.1 Flash, no memory got 43 right and MemKernel 339. By type: facts the user stated 65/70, updated facts 63/78, time ordering 93/133, preferences 19/30, counting across chats 73/133, and things the assistant said 26/56; it declined 26 of 30 unanswerable questions. It scored 60% when the store never filled and 70% when it did, and assistant lists are lost because they are squeezed into 36 words. Kai suggests restating assistant answers in your own words and stating corrections as changes.
- **[10:02–15:35]** The claim of matching full-history reading with 98.6% fewer tokens holds on 100 questions (73 vs 73) but MemKernel fell to 67.8% on all 500, and full history was never run on all 500. On 10 long conversations full history won (82% vs 77%), while MemKernel did better on trick questions (93% vs 66%). A Hermes user's comparison found text notes with good search (76–78%) tying the best memory tool; a full-log keyword project scored about 91% on the 500 questions but read about 32,600 tokens per question.
- **[15:35–18:58]** Card writing cost about 6 cents per history in the maker's report; Kai estimates payback after about four questions at normal prices but nearly 700 with cached reads. Locally, writing cards took about 12 seconds per turn (95 minutes over 465 turns) and paid back after about 43 questions. On 19 coding fixes memory made no difference (12 with and without).
- **[18:58–23:02]** The two helper models take 1.7 GB of VRAM together on Nvidia or can run on the CPU at 3–4 seconds per lookup. Kai covers 8, 12, 16 and 24 GB cards, Radeon and older Nvidia (CPU helpers), and Apple Silicon on macOS 14+. `pip install memkernel` installs a different project; the video's tool is by Fluffy 3D from its releases page, needs Python 3.12, and has a ready plugin only for DeepSeek Harness plus its own chat page.
- **[23:02–28:48]** A score of 2/12 came from the writer's 1,024-token limit being consumed by thinking; raising `extract max tokens` to 4,096 fixed it. Cards are plain files placed in front of whatever model is used, so secrets should stay out; if the writer omits the source label, the code treats the fact as the user's. Kai concludes it nearly ends amnesia for what you tell it, not for what it tells you.

## Concepts

- Agent memory versus context window
- Compaction and rule loss
- Fixed-size memory cards and retrieval
- Full-history logs versus summarized memory
- Memory write cost and payback
- Memory poisoning and provenance labels

## Relevance to the book

This supports the agent-memory discussion in Chapter 04: automatic memory helps most with facts the user stated, exact wording is better kept in logs or always-loaded files, and memory stores need provenance and review because they persist across sessions.

## Transcript

The full transcript is
[`transcripts/transcript_nEkQ_v6_K88.md`](transcripts/transcript_nEkQ_v6_K88.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
