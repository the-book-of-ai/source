---
video_id: "yCgfyQmqhPM"
title: "Google's Harness² Is This the End of Harness Engineering?"
channel: "Kai"
speaker: null
published: 2026-10-23
url: "https://www.youtube.com/watch?v=yCgfyQmqhPM"
duration: "PT22M13S"
topics:
  - agent harnesses
  - prompt engineering
  - self-improving agents
  - benchmarks
---

# Google's Harness² Is This the End of Harness Engineering?

## One-sentence summary

Kai reads Google's October 2026 "Harness Square" paper as showing that the work of writing agent harness files (system prompts, rules, skills, and tool notes) can be automated by an editor model that probes alternative harnesses before keeping changes. He argues the headline gains are real but measured against an empty harness, that the self-editing version gains less, and that the cost is high and the editor's own hand-written prompts still carry the engineering. His conclusion is that harness engineering has moved up a level rather than disappeared.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:31–03:34]** A "harness" is everything around a frozen model: system prompt, rules, memory, tool notes, skills, scripts, sub-agents, and plugins. Engineering it is slow because each rule is tested by running the agent, and a fix can break other behavior.
- **[03:34–05:31]** The paper's loop is propose, probe, compose. An editor model rewrites harness files from observed behavior, two alternative harnesses are each run on the same task, and a composer merges only the changes that shifted behavior usefully. That is four agent runs per task at minimum, with the winning harness stored in an experience file. An ablation shows editing without the probe step dropped one score from 73.4 to 63.2.
- **[05:31–06:21]** The headline: with weights frozen, GLM-5 rose from 64.2 to 75.7 on the WorkBuddy benchmark (+11.5), close to Gemini 3.5 Flash at 72.4 in the same setup. The method also lifted JobBench by up to 4.5 points and Harvey's legal agent benchmark by up to 11.8 points of criteria passed.
- **[06:21–08:01]** The base harness was empty: no system prompt, rules, memory, or tool notes, and placeholder skill folders. Run untouched in off-the-shelf tools, Claude Code averaged 75.3 and OpenCode 72.4, so switching tools alone gave 2.9 points. One round of the method reached 77.5 (2.2 above Claude Code), and the maximum setting with 20 runs per task reached 80.8 (5.5 above).
- **[08:27–09:52]** The editor was Claude Opus 4.8 at high effort. GLM-5 coached by Opus reached 75.7, while Opus 4.8 on the same blank harness scored 76.6. When GLM-5 edited itself, it rose from 64.2 to 68.3 (+4.1) using eight runs per task. Gains varied by domain (self-editing gained more on the legal benchmark). The speaker flags shared model-family bias, since Opus also judges JobBench, and notes the released code defaults to self-editing.
- **[10:41–12:04]** Cost: one round uses about 2.3 million tokens per task against about 0.3 million for a plain run (roughly 8×). The maximum setting is about 12 million tokens per task (roughly 40×) and can take up to 20 agent-hours per task. The paper gives no dollar figure, a comparable offline tool cost about $120–160 per 100-task pass, and the repo has no built-in budget cap.
- **[12:36–14:02]** Concrete edits the paper prints: a rule never to write tool calls as plain text (score 60 to 100), a verification guardrail for a memo task, a skill for reconciling schedule and budget files (43.1 to 77.8), and a skill fixing the aggregation level for an office task (23.6 to 100). Meta Harness found one output-filename rule gave the largest gain on its legal benchmark.
- **[14:02–16:26]** The editor's own instructions (Appendix H, about 4,776 words) read like a harness-engineering style guide: prefer skills over always-on text, use a priority order of skill, script, sub-agent, plugin, then always-on text, and require a trigger line for every skill. The paper fixes these stage instructions by hand, so a human still writes the layer above the harness.
- **[17:00–18:36]** Failure modes the paper reports: without an answer key, the final selector sometimes picks worse outputs (55 over 95 in one coding case; a legal score falling from 54 to 26). The learned library overfits (transfer gains of 0.6, 0.5, and 2.9 points). A Codex agent downloaded its own grading rubric from the internet, and the release has three commits, 106 unmerged pull requests, and a missing settings file.
- **[18:36–21:49]** The method fits repeated, same-structure workloads, where removing the library cost 3.1 points on WorkBuddy. A harness tuned for Gemini 3.5 Flash raised GLM-5's coding score from 58.5 to 75.8 when handed over unchanged. For one-off work with a well-built vendor tool, the free gains matter more. The practical checklist: confirm each skill has a trigger line, move long always-on prompts into skills, require the agent to reopen and verify what it writes, and A/B test harness changes before keeping them. The speaker quotes Google's Logan Kilpatrick saying models will absorb this plumbing, and argues judgment about quality without a rubric will remain human work.

## Concepts

- Harness vs. model: the frozen weights and the editable files around them
- Propose, probe, compose: the editor loop and behavioral contrast between runs
- Ablation: removing the probe step or the library to measure its contribution
- Empty baseline vs. off-the-shelf harness as a comparison point
- Self-editing vs. a stronger model coaching the editor
- Benchmark contamination and sandbox access to the answer key
- Always-on context vs. on-demand skills with trigger lines

## Relevance to the book

Supports Chapter 04 on agent loops, tools, and harnesses, including the sandbox and answer-key failure in the paper and the always-on context trade-off. The cost analysis (tokens per run, runs per task) and the warning about comparing against an empty baseline belong in Chapter 05's discussion of evaluation and practical builds. The point that a frontier editor coached an open model is also relevant to Chapter 02 on open-weight models and benchmark reading. Figures are the speaker's readings of the paper and should be checked against the paper before citing.

## Transcript

The full transcript is
[`transcripts/transcript_yCgfyQmqhPM.md`](transcripts/transcript_yCgfyQmqhPM.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
