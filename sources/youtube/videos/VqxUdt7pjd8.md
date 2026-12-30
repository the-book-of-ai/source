---
video_id: "VqxUdt7pjd8"
title: "Secrets Management That Protects Your Credentials - Agent Zero 🤖 v0.9.5"
channel: "Agent Zero"
speaker: null
published: 2025-09-03
url: "https://www.youtube.com/watch?v=VqxUdt7pjd8"
duration: "PT10M17S"
topics:
  - secrets management with placeholders
  - masking secrets in tool output
  - browser login with stored credentials
  - passing long outputs by reference
---

# Secrets Management That Protects Your Credentials - Agent Zero 🤖 v0.9.5

## One-sentence summary

The developer presents secrets management in Agent Zero version 0.9.5, where
agents use credentials through placeholders that are substituted just before
tool calls and masked again in outputs, and a related include syntax that lets
agents pass long tool outputs by file reference.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript.

- **[00:01–01:02]** Secrets management lets the agent handle credentials
  without exposing them to the LLM provider or the chat interface. He
  describes Agent Zero as free and open source, and mentions a planned API
  with Venice AI for token holders.
- **[01:02–02:27]** Under external services, a variable store holds
  non-sensitive values such as a mail server host and port, and a secret store
  holds sensitive values such as passwords. Secrets are visible only when
  first entered and are masked afterwards, though they can be updated.
  Non-sensitive variables are shown to the agent in plain text.
- **[02:27–03:16]** Secrets are represented to the agent by placeholders,
  replaced inside the framework just before each tool call, so they can be
  used in code execution or the browser. If a secret value appears in tool,
  browser, or other output that enters the chat history, it is masked back to
  the placeholder. Comments can explain what a variable is for.
- **[03:16–04:33]** Asked to check a test email, the agent writes code using
  the placeholder syntax and downloads messages. After adding an email address
  from the results to the secret store, the address appears masked in the code
  execution output.
- **[04:33–05:51]** Secrets are shared with browser-use, which has its own
  secret management. The browser agent logs into a home heating system using
  the passed secrets and URL.
- **[05:51–07:46]** The same replacement syntax lets agents include files in
  chat. Previously, a subordinate's long output had to be rewritten by each
  superior agent. Now tool outputs longer than 500 characters are stored as
  text files in a temp folder under chats, so agents can reference them. He
  says this saves time and tokens and preserves outputs too large for the
  context window, which can be read in chunks later.
- **[07:46–09:52]** Other changes: a global LiteLLM configuration for
  parameters such as timeouts, custom HTTP headers for the browser agent,
  community-contributed progressive web app support, JSON support in extra
  model parameters, and shorter IDs because some models struggle to repeat
  long random strings. He previews a memory dashboard and parallel tool
  calling or background jobs for version 0.9.6.

## Concepts

- Secrets management with placeholders
- Masking secrets in tool output
- Browser login with stored credentials
- Passing long outputs by reference
- Context window limits

## Relevance to the book

The video shows how a harness can let an agent use credentials without
exposing them to the model, and how large tool outputs can be kept out of
context, supporting the agents-and-harnesses discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_VqxUdt7pjd8.md`](transcripts/transcript_VqxUdt7pjd8.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
