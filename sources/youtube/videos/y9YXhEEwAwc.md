---
video_id: "y9YXhEEwAwc"
title: "Apple's Local AI App for Mac Is Coming (Harbor)"
channel: "Kai"
speaker: null
published: 2026-11-12
url: "https://www.youtube.com/watch?v=y9YXhEEwAwc"
duration: "PT25M37S"
topics:
  - local inference
  - apple silicon
  - concurrency
  - cost analysis
---

# Apple's Local AI App for Mac Is Coming (Harbor)

## One-sentence summary

Kai argues that Claris's Harbor, a private AI server app for Apple Silicon Macs that was still in private preview at the time, should be judged by how long the last of several simultaneous users waits for a first word, not by single-user speed. He also argues that the cost math alone does not favor a Mac over cloud seats; the strongest case is offices that cannot send data to the cloud at all.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–02:52]** The speaker frames the problem: recurring AI subscriptions and sending client or internal data to hosted tools. Harbor's screenshots, posted by a developer on November 10 (over 732,000 views), show a model picker, a Hugging Face model download, a server-status sidebar, and a "Copy API" button that gives other apps on the network an endpoint to query. Per the speaker, Apple listed the app and pulled it within hours, and nobody outside private preview can download it.
- **[02:52–04:41]** Harbor comes from Claris, the Apple subsidiary behind FileMaker, not from Apple's main software division. Claris's page describes turning owned Apple Silicon machines into a private AI server, with Thunderbolt 5 linking to pool memory and "higher concurrency." The speaker reads the target customer as offices with compliance needs that keep data on-site.
- **[04:41–06:28]** The speaker corrects three common misreadings: a different open-source GitHub project named Harbor (since July 2024, about 3,300 stars); a "runs on 16 GB" screenshot that shows no model loaded and 12 GB already in use; and a cluster screenshot that says "standalone" with 48 GB cluster memory and RDMA not enabled.
- **[06:28–08:35]** One Mac is already well served by LM Studio, and multi-Mac pooling is possible with the open-source Exo tool plus RDMA over Thunderbolt, which macOS 26.2 supports. Apple's tech note describes setup through recovery mode, and reviewer Jeff Gerling had to click through updates on each Mac because macOS updates cannot run over SSH. Harbor's "RDMA not enabled" line links to privacy settings, and the speaker says a one-click toggle would be the product's real value.
- **[08:35–10:19]** RDMA needs Thunderbolt 5 on every Mac in the group. Base chips (M4, M5, M6) have Thunderbolt 4; Pro, Max, and Ultra chips from the M4 generation on have Thunderbolt 5, and the M3 Ultra Mac Studio does too. The $899 M6 Mac mini has three Thunderbolt 4 ports and cannot join a cluster, while the $1,699 M5 Pro Mac mini can. No adapter fixes a Thunderbolt 4 chip.
- **[10:19–12:00]** Harbor's own description stresses concurrency, but Apple's published Qwen 3.8 27B figure (19.69 tok/s on one M5 Ultra Mac Studio) was run at batch size 1, one request at a time, and the post has no multi-user numbers. The speaker's point: that measures one person, not an office.
- **[12:00–15:25]** Decode (writing) is memory-bound, so one memory pass can serve several users at once, while prefill (reading the prompt) is compute-bound and queues. On one M5 Ultra Max Studio, Qwen 3.8 27B takes 43.7 s to the first word on a 65,000-token prompt (Apple's figure), Mistral Medium 3.5 (128B) takes 273 s, and the previous-generation M3 Ultra took over 18 minutes. The speaker's arithmetic: if ten users submit such prompts together, the tenth waits about 7 minutes on Qwen and about 45 on Mistral.
- **[15:25–17:27]** Counterpoints: short prompts batch well. LM Studio's test with four simultaneous short chats on an M3 Max and a 27B 4-bit model gave 33.97 tok/s total vs. about 15 tok/s serially (about 2.2×). A Penn State and University of Illinois benchmark found the best Mac engine roughly quadrupled total output going from one user to 16 on short prompts. But with agent-style requests on an M5 Pro with 64 GB, four users each got 1.2–1.5 tok/s and waited 11–24 s for the first token, and Apple's plain MLX server completed only 23–31 of 100 agent requests.
- **[17:27–19:31]** Clusters help queues more than model size. Splitting the work across four M5 Ultra Mac Studios cut the 65,000-token prefill from 43.7 s to 15.6 s (2.8×); two Macs gave 24.5 s. Four base M5 Ultra Mac Studios cost just under $22,000, and the cluster needs a Thunderbolt cable between each pair of machines because no Thunderbolt 5 switch exists yet. The speaker cites Apple's earlier Xgrid cluster software (2004, removed in 2012) as a precedent.
- **[19:31–23:27]** Cost: ten seats at $25 a month is $250 a month, and the cheapest M5 Ultra Mac Studio ($5,499) equals about 22 months of that, or 27 on annual billing, before electricity. Renting Qwen 3.8 27B at about $0.15 per million input tokens, a full 8-hour day of reading costs about $8.63, so the Mac breaks even in about 26 months only at full daily use; the four-Mac cluster takes about 88 months. The speaker says the math matters only where data cannot go to the cloud, as with utilities, legal, healthcare, and financial firms. As of the video, Claris had not published price, ship date, subscription model, the inference engine, batching behavior, or whether the privacy toggle removes the recovery-mode step.

## Concepts

- Prefill vs. decode: compute-bound reading vs. memory-bound writing
- Concurrency and batching under shared load
- Time to first token as the queue metric
- Batch-size-1 benchmarks vs. multi-user serving
- RDMA over Thunderbolt 5 and chip-tier requirements
- Seat-based pricing vs. hardware amortization, and data residency

## Relevance to the book

This source supports Chapter 03 (running a model locally: Apple Silicon sizing, concurrency, the prefill wall, and cluster hardware) and Chapter 06 (Miscellaneous Tools: LM Studio and Harbor as a category of local-serving apps). The break-even method and the advice to test with your own longest real document and ask about the tenth user fit Chapter 05's practical stack decisions. The figures are the speaker's arithmetic on Apple's and third-party benchmarks, and the product had not shipped as of the video's publication date (2026-11-12).

## Transcript

The full transcript is
[`transcripts/transcript_y9YXhEEwAwc.md`](transcripts/transcript_y9YXhEEwAwc.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
