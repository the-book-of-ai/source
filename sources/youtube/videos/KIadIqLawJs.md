---
video_id: "KIadIqLawJs"
title: "I Tested 5 Coding Harnesses for Qwen 4 35B So You Don't Have To"
channel: "Kai"
speaker: null
published: 2026-12-23
url: "https://www.youtube.com/watch?v=KIadIqLawJs"
duration: "PT28M40S"
topics:
  - coding agents
  - agent harnesses
  - kv cache
  - local inference

# I Tested 5 Coding Harnesses for Qwen 4 35B So You Don't Have To

## One-sentence summary

Kai argues that benchmark scores barely separate Claude Code, Codex, Pi, OpenCode and Qwen Code on Qwen 4 35B because reruns flip almost as many results as swapping harnesses, so for local use the deciding factor is wasted time, especially prompt re-reading caused by harness defaults that break the KV cache.

## Key claims

These are the creator's claims, summarized from the transcript; they have not been
independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript. Auto-captions garble several names ("Quinn"/"Quen"/"Cuen", "Anth sloth"/"Unsloth", "OpenRouter" where OpenCode is meant); the summary uses the names as they appear in
context.

- **[00:02–03:53]** Rerunning the same harness flips 28.3% of pass/fail results and swapping harnesses flips 31.4%, a 3.1-point gap. Four public tests named four different winners: Codex, Claude Code, OpenCode and Pi. In one Rust port Claude Code scored zero because correct code sat in the wrong folder, and OpenCode scored zero after about 200 tool calls without producing Rust.
- **[03:53–06:18]** Kai includes a sponsor segment for CodeRabbit Explain.
- **[06:18–08:28]** Hugging Face's harness leaderboard scored Claude Code 62.1%, Qwen Code 59.8, OpenCode 57.2, Codex 56.9 and Pi 53.8, with overlapping confidence ranges; it judged Claude Code, Qwen Code and Codex tied for first. DeepSeek harness scored 60.5 and Hermes Agent 58.3. Rankings on other models barely predicted Qwen 4 rankings (rank correlation 0.05).
- **[08:28–10:22]** A harness resends the whole conversation every turn. The UC Berkeley "Harness Tax" paper found the median harness spending 1.33× the cheapest and the worst 5.1×; Claude Code's opening message carried 25,336 tokens and 19 tool definitions versus Pi's 2,553.
- **[10:22–15:50]** On an RTX 3060, Qwen 4 35B read at about 775 tok/s and wrote at about 66. Qwen 4's gated delta net layers need checkpoints, and a fallback of 8,192 tokens costs about 10.6 s. Claude Code's attribution line changes every request and breaks prefix caching; Kai estimates a 30-step task at about 46 minutes with the cache broken versus about nine with it working, fixed by setting the attribution header to zero, plus setting max context tokens to the server's real window. Even fixed, Claude Code used 22.8 minutes of model time per task versus 8.8 for Pi.
- **[15:50–19:48]** Codex had the best Terminal-Bench score (69%) and fastest agent time (15.2 minutes) but scored 44.7 on DeepSWE versus Claude Code's 61.0; for unknown models it assumes a 272,000-token window, cuts command output at 10,000 bytes and drops its patch tool, and needs a responses endpoint. Pi is cheapest and fastest but inherited a hidden 16,384-token output cap that cut off 17 of 89 runs; the fix is `max tokens` in `models.json`. Qwen Code tied for first, was cheapest per solved task among the leaders, and never fell apart in the public tests Kai found.
- **[19:48–25:42]** OpenCode's results were inconsistent and it looped on the Rust port; Kai suggests checking interleaved reasoning. Qwen 4 has no medium effort; low effort solved 16 of 20 issues in 5.9 hours versus 17 of 20 in 4.1 hours at high. A harness that always sends temperature 0.2 hit runaway limits in 16 of 48 attempts versus two at 1.0. Compaction forces a fresh read; a DeepSeek harness misconfiguration spent 72% of attempt time compacting.
- **[25:42–28:02]** Faster cards shrink the re-reading penalty. API users can pick by leaderboard score. For most local users Kai recommends Qwen Code, with Pi on 12 GB cards once its max tokens is set, and fixing defaults before trusting any score.

## Concepts

- Coding agent harnesses
- Run-to-run variance in agent benchmarks
- Harness token overhead
- Prefill versus decode on consumer GPUs
- Prompt prefix caching and checkpoints
- Compaction triggers
- Reasoning effort and temperature defaults

## Relevance to the book

This supports the agents-and-harnesses discussion in Chapter 04 and runtime tuning in Chapter 03: harness defaults can dominate local agent latency through cache invalidation and output caps, and leaderboard rankings across harnesses are often within noise.

## Transcript

The full transcript is
[`transcripts/transcript_KIadIqLawJs.md`](transcripts/transcript_KIadIqLawJs.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
