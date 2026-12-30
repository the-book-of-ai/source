---
video_id: "l0qpK3Wt65A"
title: "Agent Zero 🤖 Merge & Update"
channel: "Agent Zero"
speaker: null
published: 2025-06-13
url: "https://www.youtube.com/watch?v=l0qpK3Wt65A"
duration: "PT5M57S"
topics:
  - merging specialized agent editions
  - prompt profiles for specialized behavior
  - kali linux for agent environments
  - browser agent integration
---

# Agent Zero 🤖 Merge & Update

## One-sentence summary

The developer presents an Agent Zero update that merges the Kali Linux-based
hacking edition into the main branch as a selectable hacker prompt profile,
upgrades and refactors the browser-use integration, and adds a choice of
tunnel provider.

## Key claims

These are the developer's claims and demonstrations, taken from the timed
transcript.

- **[00:02–00:53]** The update finishes merging the main branch with the
  hacking edition and upgrades browser-use with a more stable integration.
- **[00:53–02:11]** The hacking edition was a spin-off for cybersecurity
  tasks, based on Kali Linux instead of Debian, with adjusted prompts so
  commercial models would be less hesitant about penetration testing. Keeping
  two branches on different distributions was hard, so the main branch is now
  based on Kali Linux, and the hacking edition's changes live in a hacker
  prompt subfolder selectable in settings.
- **[02:11–03:21]** He says there is basically no downside because the agent
  can install anything it needs in Kali Linux and custom instruments are
  nearly unlimited. Prompt files can be redefined by the user or by the agent,
  and prompts load before every message without a restart. The hacking branch
  and image will be removed. The build now uses a Kali-based base image plus a
  run image, making builds faster and allowing frozen software versions.
- **[03:21–05:05]** Browser-use, which uses Playwright, was updated and its
  integration refactored for stability and more relevant output. In an
  example, it passed a captcha on Amazon and found a requested book, and he
  shows it on eBay. Agent Zero sends instructions to the browser agent, which
  reports progress. He says the browser agent is only as capable as
  browser-use, which he describes as fully funded.
- **[05:05–05:49]** Users can choose Servio or Cloudflare for a public tunnel;
  he recommends Servio as faster and supporting SSE MCP, so Agent Zero can be
  exposed as an MCP server on a public URL.

## Concepts

- Merging specialized agent editions
- Prompt profiles for specialized behavior
- Kali Linux for agent environments
- Browser agent integration
- Public tunnels and MCP exposure
- Docker image layering

## Relevance to the book

The video shows how a harness offers specialized behavior through prompt
profiles and integrates a browser agent, supporting the agents-and-harnesses
discussion in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_l0qpK3Wt65A.md`](transcripts/transcript_l0qpK3Wt65A.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
