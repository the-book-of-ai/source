---
video_id: "-yhOY0S1ufo"
title: "I Ran Full Qwen 4 35B on My 8GB Laptop"
channel: "Kai"
speaker: null
published: 2026-12-29
url: "https://www.youtube.com/watch?v=-yhOY0S1ufo"
duration: "PT29M56S"
topics:
  - local inference
  - mixture of experts
  - apple silicon
  - hardware sizing

# I Ran Full Qwen 4 35B on My 8GB Laptop

## One-sentence summary

Kai argues that the full Qwen 4 35B can run on an 8 GB laptop by streaming mixture-of-experts weights from the SSD, at roughly five tokens a second on the right MacBook, with the drive's random-read speed setting the ceiling and skipping experts buying speed at a large quality cost.

## Key claims

These are the creator's claims, summarized from the transcript; they have not been
independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript. Auto-captions garble several names ("Quinn 4"/"Quen 4"/"Gwen 4", "Loen"/"low end", "zero"/"ZeroDram", "Janas"/"Janus"); the summary uses the names as they appear in
context.

- **[00:02–02:21]** A 3.5 GB build of Qwen 4 35B ran on an 8 GB MacBook Pro at half a token a second in its default mode, while an H100 reportedly managed about three and a 2022 8 GB MacBook Air 5.3 with a different file and engine. Kai revisits his December 7th claim that experts can never live on the SSD.
- **[02:21–05:18]** The 3.5 GB build, from the Look at Mquant project, keeps the 644 busiest experts in memory and leaves 9,596 on the drive, using just under 20 GB of storage; its developer reports 83.5% on 1,419 long answers versus 85.28% for the original model that needs 69 GB. Kai defines "full" as keeping every expert and using every expert the model asks for.
- **[05:18–09:07]** Qwen 4 has 40 layers of 256 experts and picks eight per layer per token, 320 experts per token, but picks repeat, so popular experts can stay in RAM. Citing a new engine's test on an M4 MacBook Air with 16 GB, reads per token rose from 126 MB at a 4 GB cap to 1.4 GB at 1 GB while speed fell from 18 to 1.5 tok/s, and the product stayed near 2.1–2.3 GB/s, so Kai's rule is drive speed divided by megabytes read per token.
- **[09:07–11:33]** The 2020 M1 MacBook Pro owner got 0.5 tok/s by default, 1.4 in the faster mode and 1.7 with the built-in guesser; another developer found an M4 build averaging only about 190 MB/s from the drive because the engine waited on the GPU after every expert (14,077 times in 60 tokens), and an unmerged fix roughly doubled speed.
- **[11:33–15:29]** An engine built for an 8 GB M2 MacBook Air (first called Pocket Titan) uses a 3-bit ISTA file and holds about 4 GB in memory, reading about 158 MB per token at 5.3 tok/s, a bit over half its 9.5 tok/s ceiling; it scored 79.4% on 1,000 general-knowledge questions versus 80% for the same file fully in memory and 70.6% for an 8B Qwen 3. A larger expert cache slowed it because macOS began swapping.
- **[15:29–17:35]** Streaming reads about 3 TB an hour at those rates, but reads do not wear SSDs; swap writes do, so Kai says to watch swap and shrink the cache or close apps.
- **[17:35–20:47]** The 3.5 GB build's engine supports only Apple chips and Nvidia cards, and the Mac engine has no Windows version; Janus (C, CPU, Windows/Linux) and Big Mo on Edge are the Windows options. Janus's "30 tok/s on a laptop with no GPU" was on a Core Ultra 9 with 32 GB; Kai found no published run on an 8 GB Windows laptop without a GPU, and estimates ceilings of about 1 tok/s on eMMC, 1–3 on SATA SSD and 4–8 on a fast NVMe drive.
- **[20:47–24:46]** The 3.5 GB build's fast mode cuts reads from 195 to 78 MB per token but dropped the developer's average from 83.5% to 71.99%; skipping low-weight experts held quality and then collapsed to 31%. At 5.3 tok/s a 128,000-token thinking allowance would take 6.7 hours; citing Artificial Analysis scores of 305 (top), 301 (low) and 267 (off), Kai recommends low thinking and corrects his earlier advice to turn thinking off.
- **[24:46–29:19]** On the 8 GB Air a 700-token prompt took 19 seconds and a 14,000-token document 6.7 minutes, while a follow-up on the same document started in about 3.5 seconds. Alternatives are a small in-memory model such as MiniCPM 5 1.5B, more RAM, or rented Qwen 4 at 18 cents per million output tokens on OpenRouter. Kai concludes the right MacBook can run it at about five tok/s, Windows maybe if the drive is fast, and retracts "never".

## Concepts

- Mixture-of-experts expert streaming from SSD
- Drive random-read speed as a throughput ceiling
- Expert skipping and quality loss
- Swap versus read wear on SSDs
- Reasoning effort and time-to-answer
- Prompt processing time for long documents and agents

## Relevance to the book

This supports the hardware-sizing discussion in Chapter 02 and the runtime choices in Chapter 03: on memory-constrained laptops, usable speed depends on SSD random-read performance, engine behaviour and thinking settings more than on the nominal model size, and speed claims need the memory, drive and mode stated.

## Transcript

The full transcript is
[`transcripts/transcript_-yhOY0S1ufo.md`](transcripts/transcript_-yhOY0S1ufo.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
