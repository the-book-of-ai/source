---
video_id: "_yO_Q7qo0HQ"
title: "The Problem with Jev: Can You Trust AI Decisions?"
channel: "IBM Technology"
speaker: "Jeff Crume"
published: 2026-10-20
url: "https://www.youtube.com/watch?v=_yO_Q7qo0HQ"
duration: "PT13M13S"
topics:
  - AI trust
  - observability
  - AI security
  - decision systems
  - zero trust
  - human oversight
---

# The Problem with Jev: Can You Trust AI Decisions?

## One-sentence summary

Jeff Crume argues that decision-making AI systems like Jev trade the
inspectable text output of an LLM for fast structured answers with confidence
scores, and that because confidence is not evidence, these systems must be
treated as untrusted components wrapped in observability, independent
verification, and human oversight.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:48–01:17]** Crume contrasts the two approaches: an LLM generates lots
  of words, while Jev makes quick decisions, which he says is potentially a big
  deal for automation. His concern is a cybersecurity one — trust — and whether
  a given Jev instance is anything more than a sophisticated fortune-telling
  ball with probabilities attached, since it is essentially a black box whose
  reasoning cannot be inspected.
- **[01:45–02:44]** With LLMs there is something to inspect: a prompt goes in
  and well-worded text comes out. That text may be wrong or confidently wrong
  (a hallucination), but you can challenge it, have another LLM review it, and
  examine the tools used, the training data, and the chain of evidence around
  the decision. He calls this imperfect but observable.
- **[02:44–03:42]** Jev instead returns a structured decision with a confidence
  probability, which is useful because software does not have to interpret
  prose. But Crume stresses that the probability describes the model's
  confidence, not the reason for the decision: confidence is not evidence and
  certainly not proof.
- **[03:42–05:37]** In a security-alert example, Jev might recommend containing
  a host at 97% confidence, but the responsible security person still wants to
  know why — whether the process matched known malware, the IP was known
  malicious, behavior was unusual, the machine was sensitive, or an
  authorization problem was recognized. He notes the input and the model are
  both part of the attack surface: an attacker who manipulates logs, metadata,
  training data, or the feeding workflow can produce a perfectly consistent
  decision from corrupted information — "confident garbage out" — and the model
  will still report 97%.
- **[05:37–07:00]** Crume introduces observability as the core cybersecurity
  concept: the ability to reconstruct what came in, what changed, which rules
  fired, what data was consulted, what decision was made, and who or what
  caused it. What he wants is an audit trail to investigate, verify intent,
  detect attacks, and establish accountability — especially before taking
  evasive actions that might shut down a system.
- **[07:00–08:37]** He notes that Jev produces structured outputs and is
  designed to be embedded in structured workflows, and cites TypeSafe, the
  company behind Jev, as saying it is better to break one big question into a
  number of smaller questions. His example decomposes the alert into: was the
  activity authorized, what evidence supports that, and what is the risk
  calculation — so the individual decisions are observable rather than one
  opaque black box. He frames this as improvement through stepwise refinement,
  then states his security posture: verify, then trust — not trust, then
  verify.
- **[08:37–10:14]** Crume argues the hard part is independently verifying the
  intelligence that produced the decision, because you have a prediction, not a
  proof. You can verify the output conforms to the expected type, record
  probabilities, log inputs, and audit surrounding workflows, but not the
  reasoning itself. He warns that attackers love things we cannot see: a
  compromised decision system might simply become 1% more likely to approve the
  bad thing, or slightly less accurate, and every individual answer still looks
  reasonable. Because our confidence grows from repeated good results, we become
  less critical of the outputs.
- **[10:42–12:31]** His answer is not to avoid Jev but to treat the AI itself
  as an untrusted component and put controls around it: input validation,
  independent signals rather than a single source, audit logs, drift detection,
  anomaly detection, and humans in the escalation process with independent
  verification for high-risk decisions — and critically, not letting Jev be the
  only thing that knows what happened. As AI moves from generating text to
  taking actions such as blocking an account, paying an invoice, shutting down a
  server, or approving a transaction, the question shifts from "can AI make the
  right decision" to "can I know when it makes the wrong decision, and whether
  somebody caused it."

## Concepts

- Confidence scores versus evidence and proof
- Observability and audit trails for AI decisions
- Attack surface: inputs, training data, and the model itself
- Data poisoning and corrupted inputs ("confident garbage out")
- Zero trust and "verify, then trust"
- Stepwise refinement and decomposition of decisions
- Silent model drift and subtle compromise
- Human-in-the-loop escalation and independent verification

## Relevance to the book

This source is a direct fit for Chapter 04 (Agents & Harnesses) and Chapter 05
(Building a Stack / Context Engineering / Evaluation). It supplies the
security framing for why agentic systems that take actions need observability,
audit trails, and decomposed, inspectable decision steps rather than a single
opaque output. Crume's distinction between a confidence probability and an
explanation is a useful vocabulary item for the glossary and for evaluation
discussions, and his "treat the AI as an untrusted component" posture connects
the trust and verification themes to the book's local-first, evidence-oriented
approach.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript__yO_Q7qo0HQ.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
