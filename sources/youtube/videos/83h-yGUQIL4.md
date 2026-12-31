---
video_id: "83h-yGUQIL4"
title: "Access your Private AI Agent from Anywhere, here's how"
channel: "Agent Zero"
speaker: null
published: 2026-02-05
url: "https://www.youtube.com/watch?v=83h-yGUQIL4"
duration: "PT13M17S"
topics:
  - hosting agents on a vps
  - persistent docker volumes
  - docker compose configuration
  - authentication for exposed agent uis
---

# Access your Private AI Agent from Anywhere, here's how

## One-sentence summary

A walkthrough of running Agent Zero on a low-cost VPS so it can be reached
from anywhere, then hardening it with login credentials, Tailscale, SSH key
authentication, and a firewall so the web UI is not exposed to the public
internet.

## Key claims

These are the presenter's demonstrations and recommendations, taken from the
timed transcript. The captions often render Agent Zero as "agency". Prices are
as stated in the video.

- **[00:01–00:33]** Running Agent Zero on a VPS isolates it from the local
  machine and makes the same instance reachable from other devices, including
  phones. He uses Hostinger but says any VPS with SSH access works similarly.
- **[00:33–02:11]** He picks the smallest plan, which he says starts at $5 a
  month with one CPU core, 4 GB of RAM, 50 GB of NVMe storage, and 4 TB of
  bandwidth, running Ubuntu. He adds an SSH key so password authentication can
  later be disabled, and installs Docker manually.
- **[02:11–03:49]** He removes an unsigned package repository he did not
  recognize, updates the system, and installs Docker from its documentation.
- **[03:49–05:29]** He pulls the Agent Zero image and uses the run command
  with persistence, mapping a host folder to the user folder, rather than the
  ephemeral option that loses data when the container is deleted. He maps the
  web UI to port 5080.
- **[05:29–07:13]** He converts the run command into a Docker Compose file.
  Agent Zero does not allow using the web UI on a VPS without a username and
  password, so he adds login and password environment variables and restarts,
  keeping the mapped user data.
- **[07:59–09:14]** He adds an OpenRouter API key and sends a test message.
  Because the instance is exposed to the public internet and vulnerable to
  brute-force attacks, he sets up Tailscale, which has a free tier, so the VPS
  can be reached over a VPN.
- **[09:14–11:16]** He installs Tailscale on the VPS and accesses Agent Zero
  through its Tailscale address. He then changes the Compose port mapping to
  bind only to the Tailscale address, after which the public address times
  out.
- **[11:16–12:46]** He mentions moving SSH to a non-standard port and disables
  SSH password authentication. He configures UFW to deny incoming connections
  by default and allow only SSH and the web UI port, and notes the web UI is
  then reachable only through Tailscale.

## Concepts

- Hosting agents on a VPS
- Persistent Docker volumes
- Docker Compose configuration
- Authentication for exposed agent UIs
- VPN access with Tailscale
- SSH hardening and firewalls

## Relevance to the book

The video covers deploying an agent harness on a server and limiting who can
reach it, which fits the working-stack discussion in Chapter 05 and supporting
infrastructure in Chapter 06.

## Transcript

The full transcript is
[`transcripts/transcript_83h-yGUQIL4.md`](transcripts/transcript_83h-yGUQIL4.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
