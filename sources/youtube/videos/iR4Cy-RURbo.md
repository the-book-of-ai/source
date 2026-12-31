---
video_id: "iR4Cy-RURbo"
title: "Why AI Agents Need Sandboxes for Security & Access Control"
channel: "IBM Technology"
speaker: "Legare Kerrison"
published: 2026-11-29
url: "https://www.youtube.com/watch?v=iR4Cy-RURbo"
duration: "PT6M18S"
topics:
  - agent security
  - sandboxing
  - prompt injection
  - access control
  - secrets management
  - policy enforcement
---

# Why AI Agents Need Sandboxes for Security & Access Control

## One-sentence summary

Legare Kerrison argues that agents which can reach email, JIRA, file systems,
and the internet are powerful but exposed to prompt injection, and presents
Nvidia's open-source Open-Shell project as a way to contain them with a
default-deny policy sandbox, secret isolation through providers, a per-sandbox
supervisor, and a central gateway.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:30]** Agentic operating systems such as OpenClaw and Hermes are
  powerful because they let you orchestrate teams of agents with access to
  email, JIRA, the internet, and file systems. That same reach is what makes
  them "really capable of real harm."
- **[00:30–01:11]** Agents are non-deterministic and read everything given to
  them, so a PDF containing hidden white-text instructions can cause the agent
  to act on malicious commands, putting customer data and commitments at risk
  in production. Kerrison introduces Open-Shell, an open-source project from
  Nvidia, as a sandboxing answer to this problem.
- **[01:11–01:37]** Open-Shell has three components — a policy-governed
  sandbox, a supervisor running inside it, and a gateway — which together
  deliver two guarantees: the agent never gets your secrets, and you control
  where the agent can go.
- **[01:37–02:10]** The policy covers network egress, file system access, and
  process privileges, and anything not explicitly allowed is denied. When a
  prompt injection makes the agent try to curl credentials to an
  attacker-controlled site, the request stops because the destination is not in
  policy.
- **[02:10–03:14]** Secrets and credentials never enter the sandbox. Open-Shell
  handles them through an abstraction called providers: the agent sees only a
  placeholder, and the real key is swapped in at request time only for the
  endpoints the credential is bound to. If a placeholder is sent to an endpoint
  it is not bound to, Open-Shell rejects the request with a 403 and logs the
  mismatch.
- **[03:14–03:46]** Every sandbox contains a supervisor that acts as the
  enforcer. It starts before the agent, pulls its policy and credentials from
  the gateway, and launches the agent as a restricted child process so all
  outbound traffic passes through the supervisor's policy proxy.
- **[03:46–04:16]** From the agent's side the network connection looks normal,
  but every request is checked against policy first. Rules can name the program
  making the connection along with the destination, so a GitHub CLI can reach
  the GitHub API while curl or a Python script is blocked. The gateway is
  Open-Shell's control plane: it provisions sandboxes, tracks their state, and
  delivers policy and credentials to each supervisor.
- **[04:16–04:48]** Deploying Open-Shell mostly means configuring the gateway.
  The gateway creates sandboxes through pluggable compute drivers, so the same
  workflow can spin up a Docker container on a Mac or a pod on OpenShift.

## Concepts

- Agentic operating systems and tool access
- Prompt injection via hidden instructions in documents
- Default-deny policy sandboxing
- Network egress, file system, and process privilege controls
- Secret isolation and credential providers
- Placeholder substitution and 403 mismatch logging
- Supervisor as in-sandbox policy proxy
- Gateway as control plane and pluggable compute drivers

## Relevance to the book

This source is a compact case study for Chapter 04 (Agents & Harnesses) and
Chapter 05 (Building a Stack / Evaluation): it treats the harness as a security
boundary rather than just an orchestration layer, and it separates policy
definition (gateway) from policy enforcement (supervisor) and from credential
custody (providers). Kerrison also notes that the project supports Docker,
Podman, Kubernetes, and MicroVM-backed runtimes, that the supervisor keeps a
live connection to the gateway and pushes logs there, and that policy can be
updated live from the CLI without restarting the sandbox **[04:48–05:20]** —
while file system and process restrictions are locked in at sandbox start and
require a restart to change, which is why he recommends giving the sandbox a
persistent place to store state. He closes by pointing to the Open-Shell
quickstart, which runs a local gateway with Docker, and notes that the
OpenShift install path is currently marked experimental **[05:20–05:48]**.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_iR4Cy-RURbo.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
