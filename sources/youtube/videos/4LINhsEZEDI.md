---
video_id: "4LINhsEZEDI"
title: "4 Types of AI Agent Loops: From Human-Led to Autonomous"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-11-19
url: "https://www.youtube.com/watch?v=4LINhsEZEDI"
duration: "PT9M8S"
topics:
  - agentic loops
  - autonomy levels
  - human-in-the-loop
  - stopping conditions
  - agent orchestration
  - event-driven automation
---

# 4 Types of AI Agent Loops: From Human-Led to Autonomous

## One-sentence summary

Martin Keen walks through four agentic loop patterns — interactive,
delegated, scheduled, and event-driven — showing how each one shifts control of
the goal, the start trigger, and the stopping judgment away from a human and
toward the agent.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:37]** Keen describes the shared agentic loop pattern: an agent
  takes in a goal, performs an action such as editing a file or running a
  command, and then observes what comes back from that action.
- **[00:37–00:58]** After observing the output, the agent adjusts based on what
  it observed and goes around the cycle again until the job is done.
- **[00:58–01:22]** The two questions that distinguish loop types are who sets
  the goal and who decides when the loop is done; Keen says that is often a
  human in the loop, though not always.
- **[01:22–02:56]** In the interactive loop, a human sets the goal by typing a
  prompt and judges the result at the end, deciding whether the goal was
  achieved or whether to prompt again; the agent runs inside the loop while the
  person controls when it starts and ends. Keen argues this suits fuzzy tasks
  without a measurable finish line but is hard to scale when the same work
  repeats.
- **[03:30–04:49]** In the delegated loop, the human still sets the goal but
  attaches a stopping condition — his example is upgrading out-of-date
  libraries and stopping when the build turns green — and an AI check judges
  that condition after each adjust stage, exiting the loop on pass and handing
  the result to a human for review.
- **[05:17–05:46]** The scheduled loop keeps the delegated loop's AI check and
  human review but replaces the human starter with a clock: a goal is written
  once and run on a schedule, such as every night. Keen says this suits work
  that goes stale over time or needs doing recurrently, with the human reading
  results and cancelling or adjusting the schedule.
- **[06:37–07:56]** In the event-driven loop, an event such as a pull request
  being opened starts each run with a goal tailored to that event, and the
  end-of-run human review is replaced by a reviewer agent with its own fresh
  context, possibly powered by a different model, which approves the work or
  sends it back around the loop.
- **[07:56–08:31]** When the reviewer agent is unsure whether the work is done,
  the case escalates to human review, so humans effectively see only
  exceptions; Keen calls this the most autonomous of the four loops.

## Concepts

- Agentic loop: goal, act, observe, adjust
- Human-in-the-loop control of goals and stopping
- Interactive loop (human starts and judges every turn)
- Delegated loop (human sets goal, AI check judges stopping condition)
- Stopping conditions and measurable finish lines
- Scheduled loop (clock-triggered recurring runs)
- Event-driven loop (event-triggered runs with tailored goals)
- Reviewer agent and exception escalation to humans

## Relevance to the book

This source gives Chapter 04 a clean taxonomy of loop control: who sets the
goal, what starts the loop, and who judges completion. It is a useful
counterweight to treating "agent" as a single autonomy level, and it connects
to Chapter 05's evaluation discussion by showing where checks, reviewer agents,
and human exception review sit in the loop. Note that the video description
flags a correction: the event-driven loop graphic shown in the video was
inaccurately represented.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_4LINhsEZEDI.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
