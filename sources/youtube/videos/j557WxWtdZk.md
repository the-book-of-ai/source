---
video_id: "j557WxWtdZk"
title: "oMLX Best Way to Run Local AI on A MAC"
channel: "Kai"
speaker: null
published: 2026-08-24
url: "https://www.youtube.com/watch?v=j557WxWtdZk"
duration: "PT14M12S"
topics:
  - local inference
  - apple silicon
  - kv cache
  - coding agents
---

# oMLX Best Way to Run Local AI on A MAC

## One-sentence summary

Kai argues that local coding agents slow down on Macs not because of hardware but because standard MLX servers discard the KV cache whenever an agent's prompt prefix drifts, and that oMLX's two-tier cache — which survives prefix drift and restarts — makes turn 40 feel like turn one without changing generation speed.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:19]** A local coding agent feels fast at first, then the first tool call takes 20–30 seconds around turn 12 and about 90 seconds by turn 20, because something under the hood recomputes the whole conversation from scratch each turn. He frames this as a caching problem, not a hardware problem, and introduces oMLX (over 18,600 GitHub stars, built by one developer) as the fix.
- **[02:07–03:11]** Agents resend nearly their entire prior context on every turn with one new tool result appended, so the prompt prefix almost matches the previous turn. Standard MLX servers, he says, treat that near-match as a full mismatch, discard the KV cache and recompute from position zero — invisible on a few hundred tokens, but the difference between a 2-second and a 90-second reply at 20,000 tokens.
- **[03:11–04:40]** oMLX replaces the in-memory-only cache with two tiers: hot blocks in memory, and cold blocks written to SSD in safetensors format with block-based management, prefix sharing and copy-on-write, so an evicted prefix is read back from disk instead of recomputed, even after a server restart.
- **[04:40–05:28]** The cache only attacks time to first token, not generation speed: a slow-generating model stays slow, it just starts sooner, and a short fresh prompt sees no benefit. The 90-second wait was almost entirely time to first token, which is why this is the right target for agentic sessions.
- **[05:28–06:53]** Setup requires macOS 15 Sequoia or later, Python 3.11–3.13 and an M1–M4 chip; the signed DMG app took him 5 minutes to first response. A plain pip install silently skips native custom kernels for models such as GLM 5.2, MiniMax M3 and Qwen 3.5 (the fused prefill kernel is reported roughly 30x faster on an M3 Ultra), and getting them requires full Xcode — a reason to prefer the DMG.
- **[06:53–08:28]** oMLX auto-detects LLMs, vision-language models, embeddings and rerankers, reads an existing Hugging Face cache and LM Studio folder, and offers an admin dashboard with a built-in model browser. His sizing advice: leave macOS 4–5 GB headroom, then budget weights plus KV-cache growth — a 9B model at 4-bit on 16 GB, 30–40B coding models on 64 GB.
- **[08:28–10:39]** Claude Code connects via environment variables at launch to oMLX's native Anthropic-compatible `/v1/messages` endpoint, with context scaling so auto-compact triggers correctly and SSE keep-alive for long prefill; Cursor connects through its GUI base-URL override; OpenCode, Codex and Pi get one-click CLI configuration with a timestamped backup. He flags the listed Copilot integration as unconfirmed, since GitHub Copilot authenticates against GitHub's own servers.
- **[10:39–11:33]** oMLX's own benchmarks on an M3 Ultra with 512 GB show about 45–59 tok/s for an 8-bit Qwen3 Coder Next across 1k–32k contexts and roughly 4.14x generation speedup at eight-way concurrency; he treats these as upper bounds. A third-party write-up reported about 20 seconds to process an 8,700-token context on standard MLX versus a warm-cache response fast enough to prompt a re-run — an uncontrolled account, not a controlled test.
- **[12:02–13:15]** To verify it is working, watch the dashboard's hot and cold cache panels accumulate blocks rather than reset each turn; the most common cause of resets is system-prompt or tool-schema content being reordered between calls, which breaks prefix matching. He is explicit that one-off chat gains little — the benefit concentrates in long agentic sessions.

## Concepts

- KV cache and prefix caching
- Time to first token (prefill) vs generation speed
- Two-tier cache: hot memory / cold SSD
- Prefix drift in agent tool loops
- Anthropic- and OpenAI-compatible local endpoints
- Context scaling and auto-compaction for local models

## Relevance to the book

Supports Chapter 03 on running models locally on Apple silicon — especially prefill cost, KV-cache growth and server choice — and Chapter 04 on why agent loops stress inference servers differently from chat. Benchmarks are first-party or anecdotal as presented and should be reproduced before citing.

## Transcript

The full transcript is
[`transcripts/transcript_j557WxWtdZk.md`](transcripts/transcript_j557WxWtdZk.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
