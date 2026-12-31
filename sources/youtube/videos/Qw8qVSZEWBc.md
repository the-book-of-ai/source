---
video_id: "Qw8qVSZEWBc"
title: "What Is an API? Types, Uses, & AI Integration"
channel: "IBM Technology"
speaker: "Amanda Downie"
published: 2026-07-02
url: "https://www.youtube.com/watch?v=Qw8qVSZEWBc"
duration: "PT8M16S"
topics:
  - APIs
  - software architecture
  - AI integration
  - API security
  - interoperability
---

# What Is an API? Types, Uses, & AI Integration

## One-sentence summary

Amanda Downie defines APIs as the standardized rules and protocols that let
software systems exchange data, walks through the main API types and
architectures, and argues that APIs are the connective layer that lets AI
models act on a user's behalf rather than merely converse.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:25–00:58]** Downie defines an API — Application Programming Interface —
  as a set of rules, protocols, and tools that allows different software
  applications to communicate and interact. She frames it as more than code:
  the "invisible digital glue" holding the modern world together, and the
  standardized protocol that lets legacy enterprise systems speak to cutting
  edge AI.
- **[00:58–01:45]** Her weather-app walkthrough describes the request/response
  pattern: the app sends a request through the weather service's API to the
  server, the API retrieves the information, and the result returns to the
  phone for display.
- **[01:45–02:36]** In an AI context, she says APIs act like a straw that feeds
  a company's private information into a model so it can answer specific
  questions. More importantly, the API lets the AI do more than talk — it can
  act on the user's behalf, such as booking a flight or sending an email.
- **[02:36–03:40]** She describes four main types of web API: open (public)
  APIs with defined endpoints and request/response formats; partner APIs that
  connect strategic business partners and are typically accessed through login
  credentials via a self-service developer portal; internal or private APIs
  hidden from external users and used to improve productivity and communication
  across internal dev teams; and composite APIs that combine multiple data or
  service APIs so several endpoints can be reached in a single call, which she
  says is faster and particularly useful in microservices architecture.
- **[03:40–04:46]** Beyond web APIs, she names database and operating system
  APIs as other major categories, and identifies two key benefits overall:
  innovation (simplifying design and development of new apps and integration of
  existing ones) and collaboration (incorporating existing services rather than
  rebuilding duplicate functions, and building workflows across multiple
  platforms, apps, and systems).
- **[04:46–05:53]** She notes that APIs traditionally referred to interfaces
  connected to an application written in low-level languages such as
  JavaScript, whereas modern APIs vary in architecture and data format, are
  typically built for HTTP, and expose developer-friendly interfaces accessible
  to applications written in Java, Ruby, Python, and many other languages. The
  growth of web APIs drove the development of standardized protocols and
  frameworks, including SOAP (Simple Object Access Protocol) and RPC (Remote
  Procedure Call).
- **[05:53–06:49]** She lists further variations and alternatives: XML-RPC,
  JSON-RPC, Google RPC, WebSocket, GraphQL, and REST (representational state
  transfer). As APIs become more prevalent, she argues security is of the utmost
  importance, with best practices including authentication and authorization
  (ensuring those who need access have it and those who don't do not),
  encryption to protect data in transit, and rate limiting to prevent abuse.
- **[06:49–07:55]** She adds that developers should follow API design principles
  such as clear and consistent naming conventions, comprehensive documentation,
  and versioning to manage changes over time. She closes by arguing APIs will
  play an even more significant role in software development, enabling
  communication between billions of connected devices and driving innovation in
  AI, machine learning, and blockchain — calling them the building blocks and
  connections of the digital world.

## Concepts

- API as a contract of rules, protocols, and tools
- Request/response pattern and endpoints
- Open, partner, internal/private, and composite APIs
- Database and operating system APIs
- Innovation and collaboration as API benefits
- SOAP, RPC, XML-RPC, JSON-RPC, gRPC, WebSocket, GraphQL, REST
- API security: authentication, authorization, encryption, rate limiting
- API design: naming conventions, documentation, versioning
- APIs as the action layer for AI agents

## Relevance to the book

This source supplies baseline vocabulary for Chapter 01 (Foundations) and
Chapter 04 (Agents & Harnesses): an API is the standardized boundary that lets
one system call another, and the speaker's point that APIs let AI "act on your
behalf" rather than just talk is the conceptual bridge from chat interfaces to
tool-using agents. The four web API types and the security triad of
authentication, authorization, and rate limiting are directly applicable when
designing tool surfaces and credentials for local-first agent stacks in
Chapter 05. The protocol list (REST, GraphQL, RPC variants, WebSocket) is useful
glossary material for the appendix.

## Transcript

The full transcript is
`sources/youtube/videos/transcripts/transcript_Qw8qVSZEWBc.md`.
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
