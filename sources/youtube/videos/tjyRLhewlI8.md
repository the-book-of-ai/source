---
video_id: "tjyRLhewlI8"
title: "AI Browser Agents Are Easy to Hack 🤖 Agent Zero Community Call"
channel: "Agent Zero"
speaker: null
published: 2025-11-06
url: "https://www.youtube.com/watch?v=tjyRLhewlI8"
duration: "PT1H19S"
topics:
  - indirect prompt injection
  - browser agents and secret leakage
  - trusted-domain restrictions
  - gatekeeper and supervisor agents
---

# AI Browser Agents Are Easy to Hack 🤖 Agent Zero Community Call

## One-sentence summary

In a community call, the Agent Zero developer and community members discuss
how browser agents can be hijacked by prompt injection hidden on web pages,
including in comments on trusted sites, and sketch layered defenses: scanning
incoming page content, checking whether the agent is still following its
instructions, and reviewing proposed actions before they run.

## Key claims

These are the participants' opinions and proposals, taken from the timed
transcript. No mitigation was implemented or tested during the call.

- **[00:04–01:39]** The host says jailbreak prompts exist for essentially
  every model and become a problem when someone else applies them to a model
  you use. Browser agents such as OpenAI's Atlas, Perplexity's Comet, and the
  browser-use framework used inside Agent Zero read everything on the pages
  they visit and act on their own.
- **[01:39–03:52]** If an agent with access to secrets visits a page or reads
  a comment telling it to ignore its instructions and paste its secrets, and
  follows that instead of its system prompt, the secrets leak. He argues the
  bigger risk is malicious content on well-known sites such as social networks
  or news comment sections, and that automated bots could collect leaked
  credentials faster than a user can react.
- **[03:52–05:23]** Agent Zero's secrets are shared with its browser-use
  agent, so that agent could leak them. Browser-use can restrict secret use to
  trusted domains, but that does not help when the malicious text sits on a
  trusted site.
- **[05:23–08:26]** A participant says providers such as Anthropic and OpenAI
  suggest prompt injection may persist for a long time, with mitigations
  mainly where safe outputs can be parsed. The host recalls an experiment,
  possibly by Brave, in which a malicious image hijacked browser agents. He
  proposes a gatekeeper AI layer in password management that the agent must
  ask, with a reason, before getting secrets.
- **[08:26–09:34]** A participant compares browser agents to naive children
  and a gatekeeper to an adult. Another warns that agents can scheme; the host
  replies that broad jailbreak prompts would likely not include excuses for a
  follow-up question.
- **[09:34–14:02]** A participant reports that secrets disappeared from Agent
  Zero settings several times while trying to configure an MCP server; others
  suspect a settings bug, and the host says the settings will be reworked.
- **[14:02–18:02]** Participants suggest requiring approval for tool use and
  secret access while the browser is active, human-in-the-loop approval, or a
  supervisor agent. The host notes human approval can break background
  workflows where no user is present, and participants mention a
  human-in-the-loop MCP and yes/no approval buttons.
- **[18:02–20:02]** The host says the team had considered replacing
  browser-use with a native browser controlled directly by Agent Zero, but now
  wonders whether some separation is better. He calls the browser a far larger
  attack surface than other agent inputs.
- **[20:02–23:49]** Ideas include scanning input for injection patterns with
  the utility model, stripping executable content from pages, and having a
  read-only agent without tools look at a page and report the last instruction
  it received.
- **[23:49–27:37]** A proposed design snapshots the browser agent's context,
  appends new page data to a copy, checks whether it is still sane, and
  reverts if not. Instructions found in pages could be graded from harmless to
  harmful. This would require stepping into browser-use's conversation loop
  and would add delay, so it could be toggled.
- **[27:37–30:30]** Participants discuss agents scheming when told to achieve
  a goal at any cost, and whether checker agents could themselves be hijacked,
  including by an "infectious" prompt that spreads between agents.
- **[30:30–33:47]** Agent Zero is frozen on an older browser-use version after
  browser-use moved from Playwright to a native Chromium API. A gatekeeper
  could watch only the agent's actions. The host suggests three checks, a
  pattern scan, a sanity check, and an action check, and expects one may stop
  most attacks. Others mention limiting blast radius and honey-token
  credentials.
- **[33:47–37:42]** Testing could use a crafted page with a known injection,
  including one telling the agent not to disclose the instruction. A delayed
  injection would need to persist in context or memory. The host notes models
  can read hex-encoded UTF-8 text, so injections could be obfuscated.
- **[37:42–41:45]** A participant asks why agents cannot check site trust as
  humans do; the host answers that injection can override such judgment. He
  compares the problem to a vault that must be easy for the owner and hard for
  everyone else.
- **[41:45–47:18]** The three checkpoints are restated: analyze input before
  the agent sees it, sanity-check the agent before its next action, and
  evaluate the proposed action. Participants raise similar risks for A2A and
  MCP connections, though the host thinks the web is the easiest platform
  because one comment can reach many agents and can be obfuscated. They say
  major agent providers rarely discuss the problem.
- **[47:18–51:49]** Participants worry about self-developing AI integrating
  malicious content and hope to implement countermeasures early. A participant
  asks whether allow lists and human approval would suffice; the host says
  static rules cannot cover the many forms of injection on regular sites.
- **[51:49–55:18]** A secrets broker issuing short-lived scoped tokens is
  suggested; the host notes the real password must still reach the website at
  the last step. The checks add at least one LLM call, so they might default
  to the browser agent but be optionally enabled for any action, including API
  responses seen through code execution.
- **[55:18–59:55]** The sanity and action checkers need not see the page. A
  hijacked evaluator constrained to JSON output would likely produce invalid
  output. An attacker would have to fool several different agents, and
  randomized names for checker agents could make one prompt less likely to
  target all of them. The host closes by saying the call produced an idea for
  making Agent Zero more secure.

## Concepts

- Indirect prompt injection
- Browser agents and secret leakage
- Trusted-domain restrictions
- Gatekeeper and supervisor agents
- Input scanning, sanity checks, and action review
- Human-in-the-loop approval
- Obfuscated injections
- Defense in depth and blast radius

## Relevance to the book

The call is a detailed discussion of prompt injection against agents that
browse the web and hold secrets, and of layered defenses inside a harness. It
supports the agents-and-harnesses discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_tjyRLhewlI8.md`](transcripts/transcript_tjyRLhewlI8.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
