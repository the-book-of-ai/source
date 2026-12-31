---
video_id: "jWO6xPTQ2ac"
title: "Pick a Side: AI Edition | AGI, ASI, Prompt Injection & Other AI Debates"
channel: "IBM Technology"
speaker: "Jeff Crume, Martin Keen, Graeme Noseworthy"
published: 2026-12-08
url: "https://www.youtube.com/watch?v=jWO6xPTQ2ac"
duration: "PT11M59S"
topics:
  - superintelligence
  - AGI
  - prompt injection
  - AI security
  - AI literacy
  - debate
---

# Pick a Side: AI Edition | AGI, ASI, Prompt Injection & Other AI Debates

## One-sentence summary

In a five-question debate moderated by Graeme Noseworthy, Jeff Crume and
Martin Keen argue opposite sides of whether superintelligence is two years
away, whether AI can truly understand, whether prompt injection is solvable,
whether AI must disclose itself, and whether AI makes us less capable — ending
in a 3–3 tie.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:22–01:38]** Keen defines the ladder: artificial narrow intelligence is
  at or better than a human in an area or a few areas but not overall;
  artificial general intelligence matches a human across all domains; and
  artificial superintelligence is better than a human in every area. He argues
  that reaching superintelligence in two years is implausible given how much
  that requires.
- **[01:38–03:03]** Crume describes the current state as a "jagged frontier"
  and charts capability against model size, arguing that adding reasoning
  raises capability further for a model of the same size. He cites the
  Humanity's Last Exam benchmark as scoring about 8% when the first reasoning
  model appeared and around 60% for frontier models today, and asks whether
  extrapolating that line reaches ASI.
- **[03:03–03:29]** Keen counters that the curve may S-curve rather than
  continue exponentially, with the last 10% of capability costing more compute,
  water, and electricity than the previous 90%.
- **[03:54–04:55]** Keen argues that reasoning models are no longer just
  next-token prediction from training data, claiming large language models have
  built an internal world model. He cites an AI agent working with version 17
  of a piece of software that could still operate version 18, released that
  week and absent from its training data, by applying what it had learned in
  one situation to a new one.
- **[04:55–05:49]** Crume argues hallucinations are a giveaway that AI does not
  really understand, since a genuinely comprehending reasoner would not
  confidently produce such answers. He adds that AI has not experienced joy or
  sadness — lived experience it can only imitate.
- **[06:38–07:31]** Keen explains prompt injection as hiding an instruction
  inside the context window (for example in the system portion) so the model
  processes a poisoned context, and notes that filtering the context window
  before it reaches the model is one mitigation. He claims more advanced
  frontier models are far less gullible and will not fall for obvious
  injections even without a filter, so the problem will matter less over time.
- **[07:59–09:22]** Crume argues models still poorly distinguish instructions
  from input, illustrating with a system rule against explaining how to build a
  bomb that is defeated by a chemistry-student question about chemicals that
  explode when mixed. He claims the vagaries of human language make it
  impossible to write enough filter rules to cover every case, and adds
  indirect prompt injection — instructions hidden in a document or web page the
  AI reads — as a further unsolved vector.
- **[10:13–11:10]** In the bonus round, Keen argues AI should always disclose
  itself because users have a right to know who they are dealing with and
  whether it is reliable; Crume counters that AI is already everywhere, such as
  grammar checkers and phone cameras, and constant reminders would be
  unwelcome. On whether AI makes us dumber, Crume argues the brain is a muscle
  that weakens without exercise, while Keen argues a frontier model lets him
  work on projects he could not have done alone and is empowering rather than
  diminishing.

## Concepts

- Artificial narrow intelligence, AGI, and artificial superintelligence
- The "jagged frontier" of uneven model capability
- Scaling model size versus adding reasoning
- Humanity's Last Exam as a capability benchmark
- Internal world models and generalization to unseen software versions
- Hallucination as evidence against comprehension
- Prompt injection via the context window, direct and indirect
- Instructions-versus-input confusion and rule-based filtering limits
- AI disclosure and anthropomorphism
- Cognitive offloading and AI as capability amplifier

## Relevance to the book

This debate maps directly onto Chapter 02's discussion of model capability and
reasoning, and onto Chapter 05's treatment of context engineering and
evaluation: the context window is the attack surface, and benchmark scores are
the speaker's cited evidence rather than settled fact. Crume's
instructions-versus-input argument is a useful framing for harness design in
Chapter 04, where system prompts, retrieved content, and user input must be
kept distinct. The disclosure and cognitive-offloading segments are good
discussion prompts for the ethics and human-in-the-loop material.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_jWO6xPTQ2ac.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
