---
video_id: "QBh_h_D_E24"
title: "Agent Zero 🤖 On Your Phone! 📱"
channel: "Agent Zero"
speaker: null
published: 2025-05-18
url: "https://www.youtube.com/watch?v=QBh_h_D_E24"
duration: "PT4M36S"
topics:
  - remote access to local agents
  - tunnels for public urls
  - authentication for exposed agent uis
  - mobile use of agents
---

# Agent Zero 🤖 On Your Phone! 📱

## One-sentence summary

The developer shows how to reach an Agent Zero instance from a phone by
creating a Cloudflare tunnel with a public URL, stressing that a login and
password must be set first.

## Key claims

These are the developer's explanations and demonstrations, taken from the
timed transcript.

- **[00:02–00:50]** Agent Zero lives in its own operating system inside Docker
  and cannot run natively on a phone, but it can be used from one through a
  Cloudflare tunnel in external services, which creates a public URL with one
  button.
- **[00:50–02:16]** A warning appears when no authentication is configured. He
  says anyone with the Cloudflare URL could misuse an unprotected instance, so
  a login and password should be set first. After setting them, the UI
  requires login and the tunnel is created.
- **[02:16–03:16]** A service inside the container communicates with
  Cloudflare and routes traffic from the public URL to the local instance,
  forwarding only the web UI port, so the container and host are not entirely
  exposed. He warns that access to the instance can be dangerous, especially
  with history or shared folders with the host.
- **[03:16–04:30]** He shows a phone and desktop connected to the same chat
  and asks about a photo taken on the phone. The UI is mobile friendly.
  Stopping or restarting the tunnel, or restarting the container, assigns a
  new public address, while restarting the Python process keeps the tunnel.

## Concepts

- Remote access to local agents
- Tunnels for public URLs
- Authentication for exposed agent UIs
- Mobile use of agents

## Relevance to the book

The video covers exposing a locally running agent harness to other devices
and the need to protect it, relating to the working-stack discussion in
Chapter 05.

## Transcript

The full transcript is
[`transcripts/transcript_QBh_h_D_E24.md`](transcripts/transcript_QBh_h_D_E24.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
