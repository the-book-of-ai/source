---
video_id: "WEwZfkUzBxY"
title: "OpenAI's GPT 6 Astra Is Near \"AGI\" Level?"
channel: "Kai"
speaker: null
published: 2026-08-09
url: "https://www.youtube.com/watch?v=WEwZfkUzBxY"
duration: "PT13M55S"
topics:
  - frontier models
  - mathematical reasoning
  - formal verification
  - agi
  - benchmarks
---

# OpenAI's GPT 6 Astra Is Near "AGI" Level?

## One-sentence summary

Kai argues OpenAI's internal Astra model apparently solving 10 long-open math problems — with public Lean 4 proofs containing zero `sorry` placeholders — is strong evidence AI can now participate in research on well-defined targets, but not evidence of AGI, since humans chose and formalized the problems and open-ended research remains far weaker.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:03–02:23]** OpenAI's August 1 post claimed an internal model, Astra, solved 10 open problems across eight fields, including the first non-sofic group (open 27 years since Gromov, 1999), disproof of the Connes rigidity conjecture (1980), the first high-dimensional sphere-packing improvement since 1978, and three Erdős problems; Erdős-database curator Thomas Bloom called it big news.
- **[02:23–04:21]** Unusually, the proofs were published in Lean 4 under an open license with zero `sorry` placeholders, so Lean's kernel mechanically verifies every step — but Lean checks only that the answer follows from the formalized question, not that the human formalization faithfully matches the original problem.
- **[04:21–06:23]** Independent credibility comes from prior results (a May internal model disproving the 1946 Erdős unit-distance conjecture, endorsed by Fields medalist Tim Gowers and nine other mathematicians) and from Bloom himself, who in October 2025 had exposed a GPT-5 Erdős claim as a "dramatic misrepresentation" — so his endorsement this time carries weight.
- **[06:23–07:16]** OpenAI's stated roughly $2,000 compute cost counts only successful runs, per researcher Noam Brown; failed searches are undisclosed, and humans polished the final papers, so the efficiency and autonomy story is incomplete.
- **[07:16–09:32]** Within 24 hours, Anthropic's Levent Alpoge reproduced five of the 10 proofs with the public Fable model from a generic prompt with no internet — simultaneously corroborating the mathematics and suggesting Astra's lead over public models may be smaller than the announcement implies.
- **[09:32–11:11]** Counter-evidence: in Terence Tao's group's test, AI failed all 10 genuine live research problems in a fixed window, while Riemann Bench scores climbed from about 6% at launch to the 60s–70% within months — the frontier is moving fast but unevenly.
- **[11:11–13:55]** The core distinction is solving a hard, well-defined problem versus deciding what problem is worth solving: humans selected, formalized, and packaged Astra's targets, so Kai calls this AI moving from solving problems to participating in research, not proof of AGI.

## Concepts

- Formal proof verification in Lean 4 and `sorry` placeholders
- Formalization risk: proving a weakened version of the question
- Independent expert corroboration vs vendor announcements
- Successful-run-only cost accounting
- Well-defined search vs open-ended problem formulation
- Research benchmarks (Riemann Bench) and their rapid climb

## Relevance to the book

Supports the model-capability and benchmark-interpretation discussion in Chapter 02 and the evaluation framing in Chapter 05, as an example of a capability claim with unusually checkable evidence. All results are as reported in the video and should be rechecked against the primary sources before citing.

## Transcript

The full transcript is
[`transcripts/transcript_WEwZfkUzBxY.md`](transcripts/transcript_WEwZfkUzBxY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
