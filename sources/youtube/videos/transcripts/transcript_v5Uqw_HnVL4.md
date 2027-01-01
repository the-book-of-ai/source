---
title: "What Is Harness Engineering?"
channel: "ByteByteGo"
channel_id: "UCZgt6AzoyjslHTC9dz0UoTw"
published: 2026-12-22
url: "https://www.youtube.com/watch?v=v5Uqw_HnVL4"
language: en-US
caption_source: manual
method: yt-dlp
---

**What Is Harness Engineering?**
(by ByteByteGo — full transcript)

[00:00] OpenAI says harness engineering helped a small team ship about a million lines of code in five months, without writing any of it by hand. Anthropic and Google have published their own write-ups on harnesses too. When a coding agent like Codex quickly fixes a bug that breaks the checkout button on a website, the LLM is only part of the reason. The harness is the other part.

[00:23] By the end of this video, you will know what harness engineering means and you will learn the six components of a harness. What is a harness? LLMs can only read or write text on their own. They can't open a file or book an appointment. To make them capable, we need a system around them. Even a simple chat app needs that system. Say you ask for the capital of France, then follow up with "What's its population?"

[00:50] The model doesn't remember your first question. The system around it sends both messages together, so the model knows "its" means Paris. That system is the harness. Harness engineering is the work of designing and improving that system so it gets the most out of the model. To design and improve a harness, you need to understand its components. A typical harness has six core components, each with its own purpose.

[01:16] Today's video is sponsored by Google Antigravity, Google's agentic development platform for the agent-first era. One thing we wanted to improve in our engineering workflow was keeping track of open PRs. We asked Antigravity to build a simple internal dashboard that shows which PRs need attention and sends daily reminders. While one agent was building and testing the dashboard in the browser, we had another go through our open PRs and prioritize them for review.

[01:44] We could review the changes and adjust the implementation along the way. Getting started is free. Download it at antigravity.google, link below. Terms and rate limits apply. One. Agent loop. The agent loop moves the task forward one step at a time. The model decides the next step and writes a tool call, a short request that names a tool and what it should do.

[02:10] Its first call might ask to search the code for "checkout." The harness runs the search and adds the results to what the model can see. Then the model decides what to do next. This loop continues until the task is complete. Two. Context management. The model only knows what's in its context window, the text the harness sends with each request. That window has a size limit.

[02:34] Instead of loading the whole repo, the harness loads only what the model asks for, like the checkout code or the error log. It also loads markdown files like CLAUDE.md that are relevant to the task, or retrieves documents that help with a step. On long tasks, it also replaces older steps with a short summary. Three. Tools.

[02:57] Tools allow the model to act. By giving the model a list of tools and writing the software that runs them, the harness lets the model make tool calls and get the results back. For example, two common tools in coding agents are read file and edit file, because the model needs those actions often. A shell tool runs commands, like the test suite.

[03:19] Many harnesses can also connect the agent to apps like GitHub or Slack through MCP servers. Four. Memory. Memory carries information across sessions. It's made of notes saved from your past conversations. When you open a new session, those notes get loaded into the context, so the model already knows things like your preferred coding style. Five. Permissions.

[03:44] Permissions determine what the agent can reach and what needs your sign-off. The agent can edit files in a sandbox, an isolated copy of the code, so a bad edit stays there until you review it. It still has to ask before it pushes anything to the main branch. Six. Verification. Verification checks the work before it reaches you. Some checks are fixed rules, like tests that pass or fail the same way each time.

[04:11] Others ask a second model to review the work, which catches problems that are hard to write as a rule. When a check fails, the harness adds the error to the context window and sends the task back through the loop. Our agent keeps adjusting its fix until the tests pass. The six components also show how harness engineering relates to two terms you've likely heard.

[04:34] Prompt engineering is about writing one good request, like "fix the checkout bug and add a test for it." Context engineering is about choosing what the model sees, which means context management and memory. Harness engineering is about the system the model works inside, so it covers all six components. In practice, harness engineering is a loop on its own.

[04:58] You watch where the agent fails, then fix the part of the harness that caused the failure. If the agent keeps running the wrong test command, add a line to its instructions file. If it hallucinates, revisit the retrieval step. If you've written a CLAUDE.md file and chosen which commands need approval, you've already done some harness engineering. Next time your agent gets something wrong, identify which component is causing the problem and fix it.

---

Source: YouTube video by ByteByteGo (<https://www.youtube.com/watch?v=v5Uqw_HnVL4>). Transcript from yt-dlp (manual).
