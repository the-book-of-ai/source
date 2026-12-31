---
video_id: "vUX_0iZfK9Y"
title: "Browser Use + Agent Zero 🤖 Community Call"
channel: "Agent Zero"
speaker: null
published: 2025-08-23
url: "https://www.youtube.com/watch?v=vUX_0iZfK9Y"
duration: "PT1H1M54S"
topics:
  - browser agents and browser use integration
  - subordinate agents and context separation
  - user takeover of agent-controlled browsers
  - credential masking
---

# Browser Use + Agent Zero 🤖 Community Call

## One-sentence summary

A recorded Agent Zero community call with Magnus Müller, co-founder of
Browser Use, and Jan, developer of Agent Zero, covering how Agent Zero
integrates Browser Use, user takeover of the browser, credentials, memory and
context management, speed and cost trade-offs, generated user interfaces, and
community use cases.

## Key claims

These are the participants' accounts and opinions, taken from the timed
transcript. Some passages are garbled by connection problems. Performance and
growth remarks are the speakers' own.

- **[00:02–02:04]** Josh, host of the weekly community call, introduces Magnus
  Müller of Browser Use, described as an AI browser agent for automating
  repetitive online tasks.
- **[02:52–05:20]** Magnus says he began with web automation about ten years
  ago, recording mouse macros to upload thousands of T-shirt designs before
  moving to Python and Selenium, then studied cognitive science and machine
  learning. With a co-founder he met at ETH Zurich, he built a prototype in
  four days that combined AI with web automation, launched it on Hacker News,
  and says it grew into one of the largest repositories for web agents.
- **[05:20–08:18]** Magnus notes that some users want speed, others
  reliability, and others low cost. Jan says he found Browser Use while
  building his own browser agent and integrated it because it used LangChain
  models. Agent Zero was experimenting with letting users take over the
  browser, for example to solve captchas or log in, and had added credential
  sharing with Browser Use without exposing secrets to LLMs.
- **[08:42–11:08]** Jan says Browser Use masks passwords so they are not
  returned to the LLM. Magnus mentions connecting a browser agent to a local
  browser through a CDP URL, and connection problems interrupt parts of the
  call.
- **[11:32–16:19]** A participant says Agent Zero is built on Kali Linux and
  describes driving Browser Use for web application security testing against
  OWASP Juice Shop, valuing reliability over speed and noting that non-vision
  and uncensored models can be useful. Magnus says Browser Use replaced
  Playwright with direct CDP control because Playwright lowered its stealth
  score and caused errors, and that package size roughly halved. Jan describes
  running Chromium with a virtual display, connecting over CDP, and adding VNC
  so users can take over.
- **[16:19–18:16]** Agent Zero runs Browser Use as a subordinate agent through
  a browser agent tool, passing instructions like a user would, which keeps
  intermediate browser steps out of the main context. The returned output
  includes the page title, a brief description of elements, and the final
  answer.
- **[18:16–23:25]** Magnus says Browser Use tried several memory approaches
  and currently keeps only the last 40 steps, since many users need only 10 to
  20 steps, and praises Jan's compact system prompts. Jan says cutting off
  older messages worked most of the time but could make agents loop by
  repeating steps they no longer saw, so Agent Zero summarizes older messages
  instead. He says it works even with a context window of about 10,000 tokens,
  with a system prompt of about 5,000 to 6,000 tokens, especially when paired
  with long-term memory.
- **[23:25–29:50]** A participant describes co-browsing, where agents share a
  browser screen to show content during conversation. Participants discuss
  generated user interfaces, such as forms created on the fly, and mention
  AG-UI and MCP UI.
- **[29:50–35:36]** Browser Use no longer uses Mem0, which Magnus says was
  used for context rather than long-term memory. Jan says integrating Mem0
  seemed harder than implementing memory. He describes a prototype knowledge
  graph layer using FalkorDB as a Redis plugin, because users often cannot run
  Docker inside Docker, which suggests related memories without automatically
  running extra searches, since memory loading is time-critical.
- **[35:36–38:47]** Jan credits Agent Zero's extensions framework, with
  lifecycle hooks that run Python scripts from folders, for maintainability
  and speed. Memory search starts when a message arrives and runs while the
  system prompt is built, and results are awaited just before the LLM call.
  Tool results are trimmed and the system prompt compressed, which he says
  matters especially for local models.
- **[38:47–44:04]** Jan calls the separate utility model the biggest speed
  factor, recommending a cheap, fast model for background work and a smarter
  chat model. Magnus says increasing frequency penalty fixed occasional
  runaway generation with GPT 4.1 mini, and that output size drives speed.
  Jan says he moved from XML to JSON output because models produced invalid
  XML. Browser Use uses a page extraction LLM. Jan suggests having models
  return line numbers instead of rewriting content, as Agent Zero does when
  the utility model filters memories by returning relevant indices.
- **[44:40–49:46]** Magnus notes that letting the model produce thinking
  tokens before its action improves accuracy, and Jan says Agent Zero's main
  model writes a few lines of thinking, often referring to injected memories.
  Magnus says browser agents use far more input than output tokens, so input
  dominates cost; Jan says the same holds for agents generally.
- **[50:12–54:52]** A chat comment mentions agent choreography and multiple
  models. A participant describes wanting agents to help a small marketing
  agency with CRM, SEO, and ads work, and proposes a CRM consultant agent
  using MCP.
- **[54:52–58:35]** Jan describes background monitoring of a heating system,
  where reliability matters more than speed, versus interactive tasks where
  speed matters, and suggests switchable modes. A participant notes security
  testing can spawn many concurrent browser tasks. Jan compares waiting for a
  browser to finish with detecting when terminal commands finish, and Magnus
  describes agents that repeatedly check screenshots to decide whether a page
  is ready.
- **[58:35–1:01:44]** Magnus says Browser Use grew by tying itself to trends
  such as Operator and DeepSeek and by examples that sparked discussion, and
  suggests experiments such as letting an agent run without a finish function.

## Concepts

- Browser agents and Browser Use integration
- Subordinate agents and context separation
- User takeover of agent-controlled browsers
- Credential masking
- History summarization versus truncation
- Extension hooks and background memory search
- Utility models and output-size optimization
- Input-token cost in agent workflows
- Generated user interfaces
- Knowledge graphs for memory

## Relevance to the book

The call is a technical conversation between the developers of an agent
harness and a browser-agent framework about context management, tool
integration, speed, and cost, supporting the agents-and-harnesses discussion
in Chapter 04 and runtime considerations in Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_vUX_0iZfK9Y.md`](transcripts/transcript_vUX_0iZfK9Y.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
