---
video_id: "EWvNQjAaOHw"
title: "How I use LLMs"
channel: "Andrej Karpathy"
speaker: null
published: 2025-02-27
url: "https://www.youtube.com/watch?v=EWvNQjAaOHw"
duration: "PT2H11M12S"
topics:
  - llm applications
  - tool use
  - multimodality
  - coding agents
---

# How I use LLMs

## One-sentence summary

Karpathy walks through the practical LLM ecosystem as of early 2025, from the
model behind the chat box and thinking models to search, deep research, file
uploads, code execution, coding agents, voice, images, video, memory, and
custom GPTs, using examples from his own use.

## Key claims

These are the speaker's claims, taken from the timed automatic-caption
transcript. Product features, pricing tiers, and model availability are as he
described them while filming in February 2025 and change often. They have not
been checked against vendor documentation.

- **[02:28–13:01]** Under the hood, a chat is one token sequence that the user
  and the model take turns extending, and a new chat wipes it. By default the
  model is a self-contained "zip file" with knowledge from pretraining and an
  assistant style from post-training, no tools, and a knowledge cutoff.
- **[16:14–17:51]** He recommends starting a new chat when switching topics,
  because old tokens can distract the model and make each next token slightly
  more expensive.
- **[17:51–22:38]** He tells viewers to check which model they are using,
  since tiers differ: he lists ChatGPT free, Plus at $20 a month, and Pro at
  $200 a month. He often asks several providers the same question, which he
  calls his "llm Council".
- **[22:38–30:42]** Thinking models, trained with reinforcement learning, help
  most on hard math and code problems. On a failing gradient check, GPT-4o
  missed the bug while o1 Pro, after about a minute of thinking, found a
  parameter packing mismatch; Claude 3.5 Sonnet, Gemini, Grok 3, and DeepSeek
  R1 on Perplexity also solved it. He tries non-thinking models first.
- **[30:42–41:16]** Internet search lets a model emit a search query, and the
  app puts the retrieved pages into the context window. He shows that search
  support differed across ChatGPT, Perplexity, Grok, Claude, and Gemini
  models, and says he uses search for recent, changing, or niche facts.
- **[41:16–50:11]** Deep research combines search and thinking over many
  minutes and returns a cited report. ChatGPT's report on Ca-AKG took 5
  minutes and 27 sources. He calls such reports a first draft, and shows a
  table of US LLM labs that missed xAI and included Hugging Face.
- **[50:11–58:14]** Uploading a PDF or pasting a book chapter puts the text in
  the model's working memory. He reads papers and books such as The Wealth of
  Nations alongside an LLM, and says he knows of no tool that makes this
  convenient.
- **[58:14–1:03:59]** For hard arithmetic, ChatGPT writes and runs Python.
  Grok 3 answered in its head and got a digit wrong, and a harder Gemini
  attempt was also wrong, so he says users must track which tools each app has.
- **[1:03:59–1:08:51]** In ChatGPT Advanced Data Analysis, the generated code
  silently replaced a missing 2015 valuation with 0.1, and the model stated a
  2030 extrapolation of 1.7 trillion when the printed value was about 20
  trillion. He compares it to a junior data analyst whose code should be read.
- **[1:08:51–1:13:41]** Claude Artifacts wrote a React flashcard app that ran
  in the browser, and he finds its Mermaid conceptual diagrams of book
  chapters useful.
- **[1:13:41–1:21:49]** For professional coding he uses Cursor, which works on
  local files and called Claude 3.7 Sonnet. Its Composer built a React
  tic-tac-toe app and added confetti and a win sound. He calls handing control
  to Composer "vibe coding", a term he says he probably minted, and notes that
  a programmer can always fall back to editing the code.
- **[1:21:49–1:32:30]** He dictates about half his queries, using Superwhisper
  on his Mac. He separates this "fake audio", where speech is converted to
  text and back, from Advanced Voice Mode, where audio is tokenized and
  handled natively, and says the latter refused many requests.
- **[1:36:30–1:39:45]** NotebookLM turns uploaded sources into a generated
  podcast, which he uses for topics he is passively interested in.
- **[1:39:45–1:51:51]** Images can be split into patches and quantized into
  tokens. For image input he first asks the model to transcribe labels, such
  as a supplement label, blood test screenshots, or toothpaste ingredients,
  so he can check what it saw. He notes DALL-E 3 image output is a separate
  model fed a caption, and demos pointing the phone camera at objects in
  Advanced Voice.
- **[1:53:27–1:58:22]** ChatGPT memory stores short notes about the user that
  are prepended to later conversations, and he says he thinks the feature is
  unique to ChatGPT. Custom instructions set global preferences, such as the
  formality level for Korean.
- **[1:58:22–2:06:28]** His custom GPTs for learning Korean, including a
  vocabulary extractor and a translator, are defined by instructions and
  few-shot examples. One OCRs, translates, and breaks down screenshots of
  Korean subtitles.

## Concepts

- Context window as working memory
- Knowledge cutoff
- Thinking models and reinforcement learning
- Internet search and deep research
- File uploads and document-grounded reading
- Code interpreter and Advanced Data Analysis
- Claude Artifacts
- Cursor Composer and vibe coding
- Native audio versus speech-to-text
- Memory, custom instructions, and custom GPTs

## Relevance to the book

The video is a practical survey of the tools built around LLMs, including
search, code execution, and coding agents such as Cursor, and of the ways
their outputs can be wrong. It supports the model-access discussion in
Chapter 02 and the agents and harnesses discussion in Chapter 04, where
tool availability and checking generated code matter.

## Transcript

The full transcript is
[`transcripts/transcript_EWvNQjAaOHw.md`](transcripts/transcript_EWvNQjAaOHw.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes are in
[`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
