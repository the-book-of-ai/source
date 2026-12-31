---
video_id: "gUNXZMcd2jU"
title: "OWASP's Top 10 Ways to Attack LLMs: AI Vulnerabilities Exposed"
channel: "IBM Technology"
speaker: "Jeff Crume"
published: 2026-03-07
url: "https://www.youtube.com/watch?v=gUNXZMcd2jU"
duration: "PT25M11S"
topics:
  - OWASP Top 10 for LLMs
  - prompt injection
  - sensitive information disclosure
  - supply chain vulnerabilities
  - excessive agency
  - LLM security controls
---

# OWASP's Top 10 Ways to Attack LLMs: AI Vulnerabilities Exposed

## One-sentence summary

Jeff Crume walks through OWASP's Top 10 for LLMs, explaining how prompt injection, data disclosure, supply-chain risk, poisoning, excessive agency, and other weaknesses can affect production AI systems and what controls he says teams should apply.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:59–01:25]** Crume says prompt injection remains number one on OWASP's Top 10 for LLMs and that, despite progress since 2023, the problem has not been solved or eradicated.
- **[01:25–03:50]** He distinguishes direct prompt injection, where an attacker supplies instructions directly, from indirect prompt injection, where malicious instructions are embedded in content such as an article the model is asked to summarize. He says LLMs are not very good at separating input from instructions.
- **[03:50–06:39]** Crume says prompt injection can lead to data breaches, unsafe outputs, and arbitrary command execution. He describes defenses including system-prompt controls, an AI firewall or gateway that inspects prompts and responses, and penetration testing with prompt-injection attempts.
- **[07:08–09:04]** He says sensitive information disclosure is number two and moved up four spots from 2023. Training data containing PII, health information, business data, or financials can leak through prompts, and repeated querying can support a model inversion or extraction attack that harvests model knowledge.
- **[09:30–11:27]** For disclosure risk, Crume describes sanitizing data before it enters the model, using an AI gateway to inspect outbound information, applying strong access controls to models, data, and users, and addressing misconfigurations through AI security posture management.
- **[11:54–15:02]** He says supply chain vulnerabilities are number three because models depend on data, applications, and IT infrastructure. He notes that Hugging Face had more than two million AI models and that many have more than a billion parameters, making manual inspection impractical; he recommends vetting suppliers, checking provenance, scanning, red teaming, and patching.
- **[15:36–18:50]** Crume describes data and model poisoning as number four: corrupted training data or compromised RAG sources can produce wrong answers, introduce bias, or introduce malware-like behavior. He recommends knowing sources, applying access controls, and enforcing change control over models, training data, and RAG data.
- **[19:19–24:21]** He then covers improper output handling as downstream XSS, SQL injection, or remote-code-execution risk; excessive agency as too much tool, API, plug-in, or real-world power; system prompt leakage as exposure of credentials or API keys; vector and embedding weaknesses as manipulated RAG data; misinformation as a need for critical thinking and cross-referencing; and unbounded consumption as denial of service or denial of wallet.

## Concepts

- OWASP Top 10 for LLMs
- Direct and indirect prompt injection
- AI firewall or AI gateway
- Sensitive information disclosure
- Model inversion and extraction attacks
- Supply chain provenance and red teaming
- Data and model poisoning
- Retrieval augmented generation risk
- Improper output handling
- Excessive agency
- System prompt leakage
- Vector and embedding weaknesses
- Misinformation and critical thinking
- Unbounded consumption and denial of wallet

## Relevance to the book

This source supports Chapter 06+ discussions of AI security, governance, and production controls, especially prompt-injection defenses, access control, supply-chain vetting, and output validation. It also connects to Chapter 04's treatment of agent tools and permissions through the excessive-agency discussion, and to Chapter 05's context and RAG concerns through poisoning and embedding weaknesses.

## Transcript

The full transcript is
[`transcripts/transcript_gUNXZMcd2jU.md`](transcripts/transcript_gUNXZMcd2jU.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter are in
`.agents/skills/youtube-source/SKILL.md`.
