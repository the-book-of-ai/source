---
video_id: "4vfvvzzwcwI"
title: "Kagenti’s Approach to Multi-Agent Security for AI Agents"
channel: "IBM Technology"
speaker: "Legare Kerrison"
published: 2026-06-16
url: "https://www.youtube.com/watch?v=4vfvvzzwcwI"
duration: "PT8M43S"
topics:
  - agent identity
  - confused deputy
  - multi-agent security
  - SPIFFE
  - delegation chains
  - zero trust
---

# Kagenti’s Approach to Multi-Agent Security for AI Agents

## One-sentence summary

Legare Kerrison argues that multi-agent systems cannot be secured by
authorizing request paths, and demonstrates how the open-source Kagenti
platform instead attaches cryptographic workload identity and a signed
delegation chain to every agent call so that a confused deputy can be blocked
even when it holds a valid token.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:40]** A confused deputy is an agent with legitimate authority
  that is tricked into using that authority for a request that should not have
  it. Kerrison claims this produces invisible data breaches — malicious tool
  calls and prompt injection — where protected information such as patient
  records, financial histories, or internal communications is stolen while the
  audit trail shows only normal authorized activity.
- **[01:06–01:31]** Kagenti lets you bring your own agent regardless of the
  framework used to build it, retrieving source from GitHub or deploying
  directly from a container image, and then adds a security layer around it.
  The platform has four pillars — lifecycle orchestration, networking, security,
  and observability — and the security pillar is where the confused deputy
  problem is addressed.
- **[01:57–02:32]** In the hospital patient-billing scenario, an orchestrating
  agent is granted a bearer token that provides access to patient data, and it
  calls subagents B, C, and D. Agent D is tasked only with verifying insurance,
  but it also receives the access token because the token sits in the context
  or has been passed along the chain.
- **[03:03–04:02]** Traditional applications have a defined call graph that can
  be baked into network segmentation, but agents decide what to do next, so the
  path a request takes cannot be statically guaranteed. Kerrison's prescription
  is to stop securing the path and start securing the identity: deploying an
  agent via Kagenti deploys a SPIFFE sidecar that gives the agent a
  cryptographic workload identity — an X.509 certificate called a SPIFFE
  Verifiable Identity Document.
- **[04:31–05:05]** That certificate is not a username, password, or static API
  key that can be copied out of context and reused for years; it is a
  short-lived certificate tied to a specific workload, namespace, and service
  account, and the agent proves who it is the way a server proves it is your
  bank. A second sidecar, the Kagenti client registration, registers the agent
  as an OAuth2 client in Keycloak, an open-source identity and access
  management solution, so it can request limited tokens for specific tools.
- **[05:33–06:08]** Kagenti ships a component called AuthBridge that injects a
  header on every agent call. The header does not merely say "this is agent D";
  it states that agent D was called by agent A on behalf of a specific user,
  with the full chain in order and cryptographically signed. At the patient
  record tool or the gateway in front of it, every actor and the entire chain
  can be checked for authorization, so a policy fires and blocks the call even
  if agent D holds a valid token received through the chain.
- **[06:34–07:38]** Kerrison argues this cannot be done with traditional RBAC
  because role-based access control requires knowing the path ahead of time,
  whereas this approach works because identity travels with the request.
  AuthBridge handles three things at deploy time — fetching and rotating the
  SPIFFE identity, registering the OAuth2 client in Keycloak, and standing up
  an Envoy proxy that validates inbound tokens before agent code sees the
  request, leaving the agent container untouched. On the tool side, an MCP
  gateway sits in front of tools and handles routing, rate limiting, and token
  validation in one place, so swapping a tool is one URL change.
- **[07:38–08:29]** Istio in ambient mode provides encrypted, mutually
  authenticated networking between every agent and tool with no additional
  per-pod configuration, and because everything runs over standard HTTP,
  OpenTelemetry instruments it automatically to produce a single trace ID
  across the request path. Kagenti ships Phoenix for end-to-end agent tracing
  and MLflow for experiment tracking, so failures can be traced to who
  authorized what. Kerrison states that every component in the stack is open
  source, Apache licensed, and wired together via Kagenti.

## Concepts

- Confused deputy vulnerability
- Invisible data breaches and audit-trail blind spots
- Prompt injection and malicious tool calls
- Bearer tokens and credential leakage through agent context
- SPIFFE and SPIFFE Verifiable Identity Documents (X.509)
- Keycloak and OAuth2 client registration
- AuthBridge and signed delegation chains
- MCP gateway, Istio ambient mode, and OpenTelemetry tracing

## Relevance to the book

This source is a concrete case study for Chapter 04 (Agents & Harnesses) and
Chapter 05 (Building a Stack): it shows why agent authorization must be
identity-based rather than topology-based, and it names the specific
infrastructure components — sidecar workload identity, an OAuth2 identity
provider, a signed delegation-chain header, an MCP gateway, and ambient service
mesh — that make that possible. It also reinforces the book's evaluation and
observability themes, since the speaker ties security to end-to-end tracing
that records who authorized each step.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_4vfvvzzwcwI.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
