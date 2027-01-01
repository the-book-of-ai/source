---
video_id: "c57vAe-mMLo"
title: "How AI Is Changing Code Reviews & Software Development"
channel: "IBM Technology"
speaker: "IBM Technology"
published: 2026-08-31
url: "https://www.youtube.com/watch?v=c57vAe-mMLo"
duration: "PT14M9S"
topics:
  - code review
  - AI-assisted development
  - software engineering
  - CI/CD automation
  - requirements validation
  - developer workflows
---

# How AI Is Changing Code Reviews & Software Development

## One-sentence summary

The video traces code review from Fagan inspections through pair programming,
pull requests, and CI/CD automation to an AI era in which the speaker argues
review is shifting from inspecting implementation details toward validating
intent, requirements, outcomes, and business impact.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:57–01:58]** The earliest review practice described is the Fagan
  inspection, attributed to IBM engineer Michael Fagan, in which teams met in a
  room and walked through code and documentation line by line. The speaker
  characterizes this as very structured but time intensive and effort heavy.
- **[01:58–02:59]** As development sped up, the Agile era replaced structured
  team inspections with pair programming, where two people reviewed work on the
  fly as they produced code and docs. The speaker says this sped reviews up but
  was fundamentally still the same kind of review.
- **[02:59–03:50]** Reviews in this phase focused largely on implementation —
  how code and docs were written and whether bugs were being introduced — which
  the speaker calls syntax reviews.
- **[03:50–05:29]** The pull era introduced repositories, pull requests, merge
  approvals, versioning, and diffs, deeply integrating code and review. The
  speaker describes the resulting practice as consensus reviews, where a group
  examines versions and differences and approvals can roll up very high.
- **[05:54–07:53]** The automation era added CI/CD pipelines and system checks
  for code quality, vulnerabilities, security, and internal, external, and
  governmental compliance. The speaker calls this system-assisted review, or
  system reviews, because the system now checks work alongside humans.
- **[07:53–09:38]** The AI era adds LLMs and intelligence to the development
  process, and the speaker argues this produces a shift in focus from
  implementation toward business outcomes and requirement fulfillment — asking
  what is being built and why rather than only how.
- **[09:38–11:43]** The speaker frames the new arrangement as a collaboration:
  AI performs broad analysis across code, docs, architecture, merges, and
  quality checks, while humans set context, make judgments against business
  outcomes, iterate through prompts, and make trade-offs between approaches.
- **[11:43–13:26]** The speaker claims the result is that humans become
  "first-class engineers" doing what humans do well while AI handles the many
  moving components, all backed by tests, automated checks, and runtime
  evidence. Reviews thereby become evidence-based and, ultimately, outcome
  reviews asking whether the thing that was intended was actually built.

## Concepts

- Fagan inspection and structured team code review
- Pair programming and on-the-fly review
- Syntax reviews versus consensus reviews
- Pull requests, diffs, versioning, and merge approval
- CI/CD pipelines, code quality, security, and compliance checks
- System-assisted review (system reviews)
- LLMs in the development and review workflow
- Evidence-based and outcome reviews
- Human judgment, context setting, and trade-offs alongside AI analysis

## Relevance to the book

This source is a useful historical framing for Chapter 04 and Chapter 05: it
lays out how review responsibilities migrated from humans (inspections, pair
programming) to repositories and consensus, then to automated pipelines, and
now to a split where AI performs broad analysis and humans supply context,
judgment, and trade-offs. The speaker's claim that review is becoming
evidence-based and outcome-oriented — validated by tests, automated checks, and
runtime evidence — connects directly to the book's treatment of evaluation and
context engineering, and offers a concrete example of the human-in-the-loop
division of labor in agentic workflows.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_c57vAe-mMLo.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
