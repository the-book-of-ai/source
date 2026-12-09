---
video_id: "YgyyWDGeQWM"
title: "Best Local Agent Harness Right Now (My Top 3)"
channel: "Kai"
speaker: null
published: 2026-07-29
url: "https://www.youtube.com/watch?v=YgyyWDGeQWM"
duration: "PT10M32S"
topics:
  - agent harnesses
  - coding agents
  - local models
  - opencode
---

# Best Local Agent Harness Right Now (My Top 3)

## One-sentence summary

Kai argues that with frontier models converging, reliability of the harness decides real-world agent results, and recommends OpenCode as the default open-source starting point, Aider for disciplined Git-native editing, and Pi as a hackable foundation for building custom agents.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:25–01:40]** Four things must match — harness, model, where the model lives, and the task — and the model race has effectively tied: Opus 4.8 leads SWE-bench Verified at 88.6%, GPT-5.5 in Codex leads Terminal-Bench 2.1 at 83.4%, and Gemini 3.5 Flash sits at 76.2, while the same model in different harnesses diverges sharply.
- **[01:40–03:23]** OpenCode is the default open-source pick: 172,000+ GitHub stars, 1.68 million weekly npm installs as of June 2026, MIT-licensed, 75+ providers, local models via Ollama/OpenAI-compatible endpoints, custom agents/subagents, MCP, and a client-server mode — with the caveat that Anthropic bars Claude Pro/Max subscriptions in it, requiring an API key.
- **[03:23–05:10]** Aider is the pick for surgical, reviewable control: every edit becomes one atomic Git commit, its repo map gives structural codebase context, mid-session model swaps are one command, and it tracks 70+ models — but it lacks native MCP support as of mid-2026 and is a pair programmer, not an autonomous runner.
- **[05:34–06:32]** Pi, from Armin Ronacher, is the hackable foundation: a sub-1,000-token system prompt with lazy skills that load only when needed, keeping context lean; it inspired OpenClaw, at the cost of less out-of-box polish than OpenCode.
- **[07:06–07:42]** The common local pairing is a dense Qwen 3 27B at 4-bit on a single 24 GB card (e.g. a used 3090 at ~37 tok/s), with parallel agents served through vLLM offered as the answer to local slowness rather than a faster single agent.
- **[07:42–08:29]** The privacy case is central: for client work under NDA, prompts and code never leave the machine, and a one-time used-GPU purchase is set against compounding subscriptions.
- **[08:29–09:12]** Claude Code is acknowledged as the deepest proprietary harness (30 lifecycle hooks, 88.6% SWE-bench with Opus 4.8) but is neither local nor open and spends roughly 3–4x the tokens of Codex on the same task.
- **[09:12–10:21]** The wider field maps by job — OpenHands for unattended/CI runs, Cline in-editor, Goose beyond code — and most heavy users run two harnesses; the speaker warns the list decays in weeks (Roo Code archived, Gemini CLI withdrawn for individuals), so check license and last commit, not just stars.

## Concepts

- Harness reliability over model differences
- Matching harness, model, hosting location, and task
- Git-native, commit-per-edit agent workflows
- Minimal system prompts and lazy skill loading
- Local privacy and subscription vs owned-hardware cost
- Project shelf life: license and commit activity

## Relevance to the book

Directly supports Chapter 04's harness comparison and agent-workflow guidance, and Chapter 05's practical stack selection. Tool popularity and benchmark figures are as of July 2026 and will age quickly.

## Transcript

The full transcript is
[`transcripts/transcript_YgyyWDGeQWM.md`](transcripts/transcript_YgyyWDGeQWM.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
