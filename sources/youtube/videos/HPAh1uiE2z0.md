---
video_id: "HPAh1uiE2z0"
title: "HTMX Explained: The \"Dumb\" HTML Secret Replacing React"
channel: "Kai"
speaker: null
published: 2026-07-30
url: "https://www.youtube.com/watch?v=HPAh1uiE2z0"
duration: "PT7M55S"
topics:
  - htmx
  - web development
  - hypermedia
  - react
---

# HTMX Explained: The "Dumb" HTML Secret Replacing React

## One-sentence summary

Kai explains HTMX as a return to server-rendered hypermedia — plain HTML elements request HTML fragments and swap them in via four attributes — which eliminates the duplicated client-side state of a React SPA for the CRUD/forms/dashboards majority of the web, while conceding genuinely interactive client apps still belong to React.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[01:47–02:37]** HTMX is ~16 KB with zero dependencies, created by Carson Gross; its whole loop is request, HTML response, swap, driven by four attributes: `hx-post` (where), `hx-target` (what changes), `hx-swap` (how), and `hx-trigger` (when, including debounced keypresses and timers).
- **[02:37–03:18]** It removes HTML's historical limits: any element can issue a request, any event can trigger it, and all HTTP verbs work — so a delete button sends a real HTTP DELETE and the returned swap removes the row with no client state to reconcile.
- **[03:18–04:20]** Live search takes about three lines (an input firing on keyup, server returning table-row HTML); because the backend returns finished HTML it can be Python, Ruby, Go, PHP, or Node. Out-of-band swaps patch two places from one response, `hx-boost` upgrades links/forms to background requests, and a loading indicator is one attribute.
- **[04:20–04:56]** Against React + ReactDOM's ~45 KB before any app code (real SPAs ship hundreds of KB), one company ("Context") reportedly rewrote its React app in HTMX with 67% less code, JavaScript dependencies down from 255 to 9, and build times down nearly 90%.
- **[04:56–05:29]** The underlying idea is hypermedia — the server sends the next available actions baked into the HTML — which the speaker frames as REST as Roy Fielding originally defined it, plus "locality of behavior": an element's markup shows exactly what it does.
- **[05:29–06:31]** React's home turf is real and not close: spreadsheets recalculating thousands of cells instantly, real-time maps, offline apps, and thousands of interdependent widgets that cannot tolerate a server round trip per interaction.
- **[06:31–07:15]** HTMX targets "the other 90% of the web" (forms, dashboards, content, CRUD), with honest costs: every interaction is a network round trip, the server does more work per click, and dropdowns/toggles/animations still need a small partner such as Alpine.js or hyperscript — small tools instead of one framework, but not zero JavaScript.

## Concepts

- Hypermedia: server sends actions/state as HTML, not JSON data
- Locality of behavior in markup
- REST as originally defined vs JSON APIs
- Out-of-band swaps and `hx-boost`
- Duplicated client/server state as a bug source
- Round-trip latency as HTMX's core trade-off

## Relevance to the book

Supports Chapter 05's practical stack choices for web front ends (including interfaces around local models and agents) and Chapter 06's survey of smaller, single-purpose tools. The rewrite figures are one company's reported results as relayed by the speaker and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_HPAh1uiE2z0.md`](transcripts/transcript_HPAh1uiE2z0.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
