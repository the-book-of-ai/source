---
video_id: "NH0plIdqDMk"
title: "What is Agentic Security Runtime? Securing AI Agents"
channel: "IBM Technology"
speaker: "Tyler Lynch"
published: 2026-03-22
url: "https://www.youtube.com/watch?v=NH0plIdqDMk"
duration: "PT4M59S"
topics:
  - agentic runtime security
  - non-human identity
  - dynamic credentials
  - OAuth 2.0 CIBA
  - prompt injection defense
  - AI agent security
---

# What is Agentic Security Runtime? Securing AI Agents

## One-sentence summary

Tyler Lynch explains agentic runtime security as combining session-bound dynamic credentials, user identity through an IDP and OAuth 2.0, and CIBA step-up approval for sensitive actions to reduce standing privileges and limit the impact of jailbreaks or prompt injection.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:54]** Engineers are being asked to build AI applications but are not identity experts. Agents may be written in Python, TypeScript, .NET, or Java and run in cloud environments such as AWS Lambda, virtual machines, or containers, where they need external connections to databases, LLM providers, and SaaS applications.
- **[00:54–01:23]** Lynch recommends against hardcoding static credentials or API keys for these connections. He describes this as a non-human identity problem and recommends building connections dynamically at runtime per session.
- **[01:23–01:54]** His PostgreSQL example shows the risk of standing privilege: an agent authorized to read and write can do anything in the database if jailbroken or prompt-injected. He recommends stripping standing privilege and issuing dynamic credentials that are session-bound and intent-bound.
- **[01:54–02:42]** Dynamic credentials are just-in-time credentials that are time-bound and automatically revoked at the end of a session, whether that lasts minutes or seconds. Because users generally interact with agents, an IDP such as Okta or IBM Verify is layered in to establish user identity and context.
- **[02:42–03:16]** The IDP interaction is predicated on OAuth, typically OAuth 2.0 authorization code flow, which underlies single sign-on and the consent redirects users see when authorizing an application to access a profile, email, or act on their behalf.
- **[03:16–03:46]** Sensitive operations such as onboarding or offboarding employees require additional scrutiny. Lynch recommends OAuth 2.0 CIBA, Client-Initiated Backchannel Authentication, which he describes as like passkeys for agents.
- **[03:46–04:18]** With CIBA, the agent calls the IDP and prompts the user's phone outside the browser context to authorize a sensitive action. Lynch presents this as protection against jailbreaking and prompt injection because a malicious instruction to offboard all employees would generate a phone notice for each action.
- **[04:18–04:43]** The implementation ties dynamic credentials, OAuth 2.0, and CIBA together inside the agent code: it evaluates JWTs, creates and accesses dynamic credentials, and automatically revokes them. Lynch says this is how agentic runtime security is provided today.

## Concepts

- Agentic runtime security
- Non-human identity
- Dynamic, just-in-time credentials
- Standing privilege
- Session-bound and intent-bound access
- Identity provider (IDP)
- OAuth 2.0 authorization code flow
- Client-Initiated Backchannel Authentication (CIBA)
- JWT evaluation
- Prompt injection and jailbreak mitigation

## Relevance to the book

This source supports Chapter 06's treatment of security, identity, and production controls for agents, and connects to Chapter 04's discussion of agent permissions and tool access. It is a concrete example of replacing static credentials with runtime-issued, session-scoped credentials and adding user-approved step-up authentication for sensitive agent actions.

## Transcript

The full transcript is
[`transcripts/transcript_NH0plIdqDMk.md`](transcripts/transcript_NH0plIdqDMk.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
