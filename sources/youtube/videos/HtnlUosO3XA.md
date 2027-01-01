---
video_id: "HtnlUosO3XA"
title: "Agentic Runtime Security Explained: Securing Non‑Human Identities"
channel: "IBM Technology"
speaker: "Bob Kalka and Tyler Lynch"
published: 2026-03-15
url: "https://www.youtube.com/watch?v=HtnlUosO3XA"
duration: "PT12M25S"
topics:
  - agentic AI security
  - non-human identities
  - identity and access management
  - least privilege
  - zero trust
  - runtime observability
---

# Agentic Runtime Security Explained: Securing Non‑Human Identities

## One-sentence summary

Bob Kalka and Tyler Lynch argue that agentic AI deployments expose identity and access management gaps around accountability, overprivilege, delegation, impersonation, and last-mile access, and propose registration, just-in-time privileges, intent binding, point-of-use enforcement, auditability, and orchestration, governance, and observability as the controls needed to address them.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[00:25–00:51]** They claim roughly 80% of cyber attacks involve compromised identities on the human side, and that there are 45 to 90 non-human identities for every human identity, with agentic AI being a dramatic form of non-human identity.
- **[01:44–02:19]** They argue traditional human-centered static identity and access management protects only up to the first agent, while embedded agents calling back-end resources introduce four major holes.
- **[02:19–03:23]** They describe accountability as requiring a unique identifier for each agent instance and traceability of its actions, and overprivilege as agents accumulating broad privileges without auditing; they recommend just-in-time, session-scoped privileges for the request and action.
- **[03:23–04:14]** They say delegation must carry intent and audit logging, while impersonation—such as co-work agents acting as the user—loses accountability because security cannot tell whether the agent or the user performed an action.
- **[04:38–05:33]** They describe the last-mile problem as standing or shared database credentials and the difficulty of revoking access at machine speed, and claim that no one checks whether an agent's access is still appropriate for the current context and risk factors.
- **[05:33–06:35]** They present five imperatives: register agents, strip privileges and grant them dynamically just in time, tie actions to intent, enforce at point of use, and provide proof of control through auditability.
- **[06:35–08:31]** They argue actions must be tied to the human's intent, enforcement must happen at the last hop in near real time, and auditing must cover the full continuum from human identity to non-human identity to actions and response.
- **[08:59–11:50]** They say three technologies must work together across human and non-human identities—orchestration, governance, and observability—with observability split into posture management and threat management, and they note organizational collaboration among CISO, IT, and development as a recurring obstacle.

## Concepts

- Non-human identities
- Agentic AI runtime security
- Identity and access management
- Least privilege and just-in-time access
- Delegation and impersonation
- Last-mile or last-hop enforcement
- Zero trust
- Auditability and proof of control
- Orchestration, governance, and observability
- Posture management and threat management

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses, tool permissions, and execution traces, and Chapter 06's treatment of security, governance, and production deployment. It is especially useful for framing agent identity, least privilege, delegation, and runtime enforcement as separate controls rather than assuming traditional IAM covers autonomous agents.

## Transcript

The full transcript is
[`transcripts/transcript_HtnlUosO3XA.md`](transcripts/transcript_HtnlUosO3XA.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
