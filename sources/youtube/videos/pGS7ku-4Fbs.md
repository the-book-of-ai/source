---
video_id: "pGS7ku-4Fbs"
title: "Claude Code Loop Explained | Loop VS Prompts"
channel: "Kai"
speaker: null
published: 2026-07-08
url: "https://www.youtube.com/watch?v=pGS7ku-4Fbs"
duration: "PT9M48S"
topics:
  - claude code
  - agent loops
  - verification
  - token costs
---

# Claude Code Loop Explained | Loop VS Prompts

## One-sentence summary

Kai explains Anthropic's June 30, 2026 "Getting Started with Loops" post as a delegation ladder — turn-based, goal-based, time-based, and proactive loops — where the stop condition, not the prompt, is the architecture, and where a skill.md acts as an executable verification protocol rather than a prompt.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:03–01:27]** Every prompt already starts a loop in which Claude gathers context, acts, and checks its work; until now the human was the loop, manually reviewing and re-prompting each turn.
- **[01:27–02:07]** The Claude Code team defines loops as agents repeating cycles of work until a stop condition is met, and the speaker stresses that a badly defined stop condition produces a loop that keeps burning tokens instead of a clean failure.
- **[02:07–03:43]** Turn-based loops are triggered by a prompt and stop on Claude's own judgment, which is probabilistic; a skill.md fixes this by encoding human review as quantitative checks Claude must actually run before claiming done.
- **[03:43–04:31]** Goal-based loops use `/goal`: an evaluator model checks the stated success condition each time Claude tries to stop, looping until it passes or a turn cap is hit, and the speaker says the cap is a non-optional safety valve and conditions must be deterministic (e.g. a Lighthouse score or test count).
- **[04:31–05:21]** Time-based loops use `/loop` locally (stopping when the machine is off) and `/schedule` in the cloud, suited to recurring work with changing inputs and to polling external systems such as PRs waiting on CI.
- **[05:21–07:00]** Proactive loops run without a human in real time on an event or schedule; the published example combines an hourly trigger, a goal condition, parallel worktrees exploring three solutions, and a judge agent with fresh context doing adversarial review.
- **[07:00–08:17]** Dynamic workflows can spawn hundreds of agents, so the docs advise piloting on a smaller slice first; `/usage`, `/goal`, and `/workflows` expose spend and let you kill runaway agents, and cheaper models should do grunt work while capable models make judgment calls.
- **[08:17–09:21]** The four types form a delegation ladder — handing off first the check, then the stop condition, then the trigger, then the prompt itself — and the recommended starting point is whichever piece of your own bottleneck work you can hand off first.

## Concepts

- Stop conditions as loop architecture
- skill.md as a verification protocol
- Evaluator models and turn caps in `/goal`
- Local vs cloud scheduling (`/loop` vs `/schedule`)
- Adversarial review by a fresh-context judge agent
- Token management for agent swarms

## Relevance to the book

Directly supports Chapter 04's treatment of agent loops, verification, and harness design, and Chapter 05's practical guidance on controlling token spend and matching models to tasks in automated workflows.

## Transcript

The full transcript is
[`transcripts/transcript_pGS7ku-4Fbs.md`](transcripts/transcript_pGS7ku-4Fbs.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
