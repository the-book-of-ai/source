---
video_id: "PJGIWDW_W2A"
title: "Is open source safe? Featuring Mixture of Experts"
channel: "IBM Technology"
speaker: "Matt Kuzinski, Martin Keen, Gabe Goodhart, and Jeff Crume"
published: 2026-04-29
url: "https://www.youtube.com/watch?v=PJGIWDW_W2A"
duration: "PT25M23S"
topics:
  - open-source AI
  - open-weight models
  - AI security
  - prompt injection
  - agent sandboxing
  - model interpretability
---

# Is open source safe? Featuring Mixture of Experts

## One-sentence summary

A crossover panel of IBM AI and security experts argues that open source is foundational to AI innovation and can make systems securable, but that openness alone does not make models or software secure, especially as agents turn untrusted text into executable instructions.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[02:56–03:36]** Gabe Goodhart argues that open source is driving much of AI innovation because the science is open and close to usable code, while cautioning that open source done wrong is terrible and is not a carte blanche solution.
- **[04:24–05:07]** Martin Keen says frontier closed models are becoming more gated by access lists and lab approval, whereas open-weight models can be downloaded and run on whatever hardware a user chooses; he expects open models to catch up quickly.
- **[06:58–07:38]** Jeff Crume says the "thousand eyes" argument is naive for billion-parameter systems, and that Linux is a good example of a system that is securable but not inherently secure; the same lesson applies to AI.
- **[09:22–10:11]** Goodhart distinguishes open-source software from open model weights and architectures, saying the AI stack is still software with attack surfaces that require meticulous implementation and a policy for staying current on vulnerabilities.
- **[11:01–11:38]** Goodhart says closed models let providers add guardrails and detect misuse at the software layer, while open weights can be stripped of rejection capabilities by finding the right vector in embedding space.
- **[14:03–14:50]** Keen says open standards such as MCP and the skill spec are foundational to AI even when the model itself is a closed frontier model.
- **[19:38–20:20]** Goodhart warns that an agent loop is essentially a code interpreter whose code is any text passed through it, so the internet becomes untrusted code and prompt injection becomes a net-new attack surface.
- **[21:09–21:53]** Goodhart says Open Claw is securable but not secure by default, and that current discussions focus on sandboxing, tool permissions, and trusted skills while leaving untrusted runtime data and prompt injection largely unsolved.
- **[22:38–23:26]** Keen adds that LLM interpretability is a separate problem: unlike conventional software, model weights and connections do not yet allow reliable inspection of how an input becomes an output.
- **[23:54–24:42]** Goodhart cites Chris Hay's work on unboxing open-weight models as a knowledge-graph-like structure for explainability, while noting the same ability to tweak weights can also be used to make models behave worse.

## Concepts

- Open-source software versus open-weight models
- Securable versus secure by default
- Kerckhoffs' principle and security through obscurity
- Model guardrails and rejection capabilities
- MCP and open agent standards
- Agent loops as code interpreters
- Prompt injection and untrusted runtime data
- Sandboxing and tool permissions
- Model interpretability and weight inspection

## Relevance to the book

This source supports Chapters 02 and 03 by separating open-source software, open model weights, and licensing/access questions, and by explaining why local or open-weight deployment is not automatically safer. It also connects to Chapter 04's treatment of agent harnesses, tool permissions, and prompt injection, and to Chapter 06's security and governance themes: openness can improve inspectability and innovation, but security still requires design, controls, patching, sandboxing, and evaluation.

## Transcript

The full transcript is
[`transcripts/transcript_PJGIWDW_W2A.md`](transcripts/transcript_PJGIWDW_W2A.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
