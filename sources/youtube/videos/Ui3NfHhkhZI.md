---
video_id: "Ui3NfHhkhZI"
title: "Skills vs. Subagents: How AI Coding Agents Divide Work"
channel: "IBM Technology"
speaker: "Martin Keen"
published: 2026-12-31
url: "https://www.youtube.com/watch?v=Ui3NfHhkhZI"
duration: "PT13M32S"
topics:
  - agent skills
  - subagents
  - context engineering
  - context windows
  - AI coding agents
  - task delegation
---

# Skills vs. Subagents: How AI Coding Agents Divide Work

## One-sentence summary

Martin Keen argues that skills and subagents are best distinguished by what
they do to the main agent's context window — skills load reusable know-how
into it, subagents keep noisy or independent work out of it — and offers a
two-axis decision test for choosing skills, subagents, both, or neither.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:31–01:30]** Keen frames the entire comparison around the context
  window, which he describes as everything the main agent gets to see:
  conversation back-and-forth, files the agent reads, and command output. He
  argues that a well-managed context window helps an agent stay focused on
  user intent.
- **[01:30–03:08]** A skill is described as a folder containing a `SKILL.md`
  file with a name, a wordy description, and the actual instructions. An agent
  may have dozens of skills; at startup it loads only each skill's name and
  description, then loads the full file into the context window when a request
  matches. Extra reference files are read only when instructions point to them,
  a pattern he calls progressive disclosure.
- **[03:31–04:53]** A subagent works the other way around: the main agent
  spins up separate agents (his examples are an `explore` agent that searches a
  codebase and a `Test Runner` agent that executes unit tests), each with its
  own context window, its own system prompt, and its own set of tools. Only a
  summary or the results of the task come back to the main agent, and subagents
  can run in parallel. His core split: a skill brings knowledge into the
  agent's context window, while a subagent keeps most of its work out of it.
- **[05:54–07:54]** In the worked example of fixing failing tests, the
  `test-conventions` skill supplies team rules (frameworks, test naming, the
  command to run the suite) that the agent needs next to the code it is about
  to change. Codebase search is delegated to the `explore` subagent because
  searching hundreds of mostly irrelevant files could distract the agent's
  attention mechanism; it returns only a short list of relevant files. Test
  execution goes to a `test runner` subagent because a test run can produce
  thousands of lines of output where only a handful are useful.
- **[08:20–09:53]** Keen adds a `verifier` subagent that, once the main agent
  says it is done, checks in a fresh context window whether the tests really
  pass — a good choice because that subagent did not write the fix and so is
  "not grading its own homework." He also shows skills and subagents composing:
  the `test runner` subagent loads its own `log-triage` skill, so each agent
  carries only the skills it needs for its own job.
- **[10:30–11:43]** He proposes two questions instead of a direct
  skills-versus-subagents comparison. First, does the agent need know-how — a
  procedure or rule set it would not otherwise know? If yes, use a skill; if
  the model already knows the job or it is a one-off, a one-time prompt may
  suffice. Second, should the work happen somewhere else — because it produces
  noisy output that fills the context window, can run in parallel, or needs an
  independent check? If yes, use a subagent.
- **[12:11–13:10]** Combining the two axes yields four quadrants. Bottom-left
  is neither: the agent already knows the task and the work belongs in the main
  context window, which he says covers plenty of everyday requests. Top is
  both: a subagent that preloads a skill of its own, like the test runner with
  `log-triage`. Used together, he argues, skills and subagents help AI agents
  plan, coordinate, and validate complex development work without overwhelming
  the main context window.

## Concepts

- Context window as the organizing constraint for agent design
- Agent skills as folders with a `SKILL.md` file (name, description, instructions)
- Progressive disclosure of skill reference files
- Subagents with separate context windows, system prompts, and tool sets
- Parallel subagent execution
- Delegation of noisy work: codebase exploration, test runs, log triage
- Verifier subagent and independent checking
- Two-axis decision test: need for know-how vs. need for separate context
- Four quadrants: skill only, subagent only, both, neither

## Relevance to the book

This source directly supports Chapter 04 (Agents & Harnesses) and Chapter 05
(Context Engineering). It supplies a concrete vocabulary for the skill-versus-
subagent distinction — knowledge loaded inward versus work pushed outward — and
a decision heuristic that can be applied when designing a harness. The
`test-conventions` / `explore` / `test runner` / `verifier` example is a
worked case of dividing a single task across context boundaries, and the
`log-triage` composition shows that skills and subagents are complementary
rather than competing mechanisms.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_Ui3NfHhkhZI.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
