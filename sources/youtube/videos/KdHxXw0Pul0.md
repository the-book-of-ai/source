---
video_id: "KdHxXw0Pul0"
title: "Qwen 4 Air: What to Expect from the next local LLM King?"
channel: "Kai"
speaker: null
published: 2026-12-15
url: "https://www.youtube.com/watch?v=KdHxXw0Pul0"
duration: "PT29M27S"
topics:
  - local-inference
  - agents
  - computer-use
  - performance
  - hardware
  - benchmarks
---

# Qwen 4 Air: What to Expect from the next local LLM King?

## One-sentence summary

Working from a deleted-but-recoverable Qwen release table, Kai argues that Qwen 4 Air's leaked computer-use score matters less than its 192 requests per task, and uses the downloadable Qwen 3.8 Flash Next as a stand-in to estimate what one such task costs in time on 16–128 GB machines—showing that system RAM, engine choice, and cache behavior decide the answer.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript. Auto-captions garble some product names; "Flash Next" below is
Qwen 3.8 Flash Next.

- **[00:41–01:25]** On December 9 a release note in Qwen's own open-computer-use repository listed an unannounced Qwen 4 Air at 80.47 on a Mac-driving test—4.27 points behind GPT-6.1 Sol and 8.75 ahead of DeepSeek V4.1 Flash—and the table disappeared about ten hours later. The same row carried the number Kai considers more important: 192.1 requests per task versus Sol's 100.
- **[01:25–03:51]** The paper trail survives in git. Pull request #9 ("release prepare 0.30") was opened at 14:14 UTC on December 9 and merged at 16:56 by the same maintainer; the PR was last edited at 02:47 on December 10 and main was rewritten into one commit seven minutes later, but merge commit `f6706209` still holds the table. A design note from the same merge says all three models also ran the full 100 tasks on the previous driver, where Air and DeepSeek fell back to 45–50 screenshots per task versus 6.5 on the new driver—evidence of real runs, not a typo.
- **[03:51–05:30]** The score is an average of 0–100 task scores, not a pass count, on Qwen's internal computer-use benchmark: 100 tasks on a real Mac inside business software. DeepSeek V4.1 Flash scored 71.72 despite a 552B-parameter backbone, and Air scored a perfect 100 on 12 of its 57 tasks against Sol's 25 of 100. "Air" implies the mid-size tier: GLM 4.5 Air is 106B, Ant's Ling 3.2 is 124B with 5.5B active, and Flash Next is 125B with 6B active, a 51B n-gram table, and a 4B draft layer—its own model card calls it an experimental preview of the Qwen 4 architecture.
- **[06:18–07:52]** Nothing about Air is officially confirmed: it is not on Hugging Face, Qwen 4 Max has no download, and the 35B card only says the open series "is now on its way." The naming precedent (open Flash Next weights first, hosted Qwen 3.8 Flash built on them) is why people read Air as the open successor, and the license is unknown—Flash Next used Qwen's community license while the 35B is Apache 2.0. Size guesses run 100–700B; Kai does his arithmetic only on the evidence-backed Flash Next size and labels it an assumption.
- **[07:52–09:30]** Three asterisks on the 80.47: the run was unfinished (57 of 100 tasks, 43 remaining, and an earlier PR revision said 80.11 on 61 tasks, so all-zero remainder would drop it to about 46); driver versions alone swung the same model 82.53 / 79.41 / 80.47, a 3.12-point range against a 4.27-point gap to Sol; and Qwen wrote the test, built the driver, and ran the grading with no paper or public task list, while DeepSeek shipped a newer model three days later that compares against GPT-6.2 Sol.
- **[09:30–12:48]** The workload numbers behind one task: Air averaged 192.1 requests (1.92× Sol) and 20.90 million input tokens per task (2.19× Sol's 9.53 million), about 109,000 tokens of conversation per request, and roughly 133,000 output tokens (532,000 characters at about four characters per token) versus Sol's 91,000. Assuming the engine caches the conversation and it grows evenly, only about 218,000 tokens are genuinely new reads per task; since prompt processing runs at thousands of tokens per second and generation at tens, writing speed sets the minutes—while the cache holds.
- **[12:48–14:49]** Sizing the stand-in with Strata's packs: the 2-bit Q2 needs 37.6 GB of RAM plus VRAM and the IQ3 pack (the one matching the full model on published tests) 54.8 GB. The roughly 29 GB n-gram table stays on SSD and is read a few rows at a time, so RAM is experts plus about 10 GB for the system—44 GB for Q2 and 60 GB for IQ3—while Unsloth's 4-bit and larger files need 72–136 GB resident. Downloads run 66–76 GB because the table ships with them, so SSD space must be budgeted too.
- **[14:49–16:37]** A mid-range GPU suffices because only about 6B parameters are active per token (512 experts per layer, 10 selected plus one shared). Two DDR5 sticks at about 95 GB/s naively imply roughly 30 tokens/s, yet an RTX 5070 with 64 GB of DDR5-5200 measured 87.3–93.0 tokens/s on the 2-bit pack. Expert caching on the card and multi-token prediction from the 4B draft layer break the RAM ceiling, with the draft layer helping most when upcoming words are predictable.
- **[16:37–19:24]** The memory ladder: 16 GB machines cannot run it (the smallest file needs 27.6 GB combined at lower quality), a 16 GB card with 32 GB RAM is limited to the coder variant with experts streamed from SSD, and 64 GB of system RAM is the real entry ticket. An RX 7800 XT with 64 GB DDR4-3200 reached 1,900 tokens/s reading and 60–100 writing on an alternative engine, putting one Air-sized task near half an hour. Strata's own RTX 5070 measurements at 128K context (Q2: 2,017 read / 73.7 write; IQ3: 1,443 / 45.5) imply about 32 minutes on Q2 and 51 on IQ3—treated as the slow end because newer engines are faster. Below 24 GB of VRAM, screenshots are read on the CPU at a few seconds each, and Air used 6.5 per task.
- **[19:24–21:48]** A 24 GB card buys speed and a better file, not entry, and the binding purchase is RAM: the cheapest in-stock 64 GB DDR5 kit was $899.95 on December 14 with a $1,259.99 median, versus about $598 in March. On Macs one program can hold about three quarters of unified memory: a 32 GB M4 Mac mini streams experts and measured 13.5 tokens/s writing and 93.6 reading, making one task about 3 hours 23 minutes; 64 GB still streams the 2-bit pack, and Strata recommends 96 GB. An M5 Max with 128 GB wrote 108.2 (Q2, draft layer on) and 94.1 (IQ3) tokens/s, giving about 23 and 27 minutes per task—faster than any PC in the video—and is the only Mac holding the 4-bit file resident.
- **[22:38–23:24]** Engine choice rivals the chip: llama.cpp wrote IQ3 at 51.1 tokens/s on the same 128 GB Mac, about half of Strata, so a video quoting a 128 GB Mac in the 40s is not lying, just using a slower engine. A 128 GB AMD Strix Halo box at 4-bit (over 1,000 read, 30–50 write) lands near an hour per task and is the cheaper route into that tier.
- **[23:24–25:49]** Every estimate depends on the conversation cache holding. Flash Next and Qwen 4 are hybrids whose gated delta layers keep a running summary, so the engine cannot truncate history and instead stores checkpoints (118 MB each on Flash Next); editing anything older than the last snapshot forces a reread. Strata's notes show a 210,528-token prompt that matched 204,349 cached tokens resuming at token 9,525 and rereading about 201,000 tokens—100 seconds on one request. If all 192 requests reread everything, the 12 GB PC needs about 3 hours 16 minutes per task instead of 32, the M5 Max about 5 hours, and the 32 GB Mac mini about 62 hours. The `prompt cache spread` setting keeps snapshots further back: a conversation rewritten six steps back resumed in 10.2 seconds instead of 40.
- **[25:49–27:05]** Renting the same work is cheap or expensive depending on caching: at OpenRouter list prices ($2/M input, $0.10/M cached, $10/M output) one Sol task costs $1.86 fully cached to $19.97 uncached. If Air were priced like hosted Qwen 3.8 Flash ($0.15/M in, $0.016 cached, $0.47 out), one task would cost about $0.40–$3.20 despite its 192 requests—possibly the strongest case for Air, but an API-scale argument rather than a desktop one.
- **[27:05–29:08]** Step counts only matter when someone is waiting: a 1,000-token chat answer takes about 14 seconds on the 12 GB PC, and overnight agent queues make the 32 GB Mac mini's three-hour task acceptable. His advice is not to buy RAM at December prices for a model with no confirmed size, since you will know within a day of the weights landing. Instead run Flash Next tonight on a real agent job, time it end to end, record that next to your hardware, watch the log to confirm the conversation restores from checkpoints rather than rereading, and when Air ships read the step count beside the score.

## Concepts

- Leak verification through git history and merge commits
- Average task scores versus pass rates, and unfinished benchmark runs
- Driver and harness versions as first-order benchmark variables
- Requests and input tokens per agent task as the real local cost
- Mixture-of-experts RAM budgeting, expert caching, and draft-layer speculation
- Prompt caching, hybrid recurrent state, and checkpoint-resume behavior
- Unified memory residency limits on Macs
- API cost per task versus local time per task

## Relevance to the book

Chapter 03 (Running a Model) gets a full worked example of sizing an MoE model: expert-offload RAM rules, SSD-resident lookup tables, memory-bandwidth ceilings, and why the engine can halve throughput on identical hardware. Chapter 04 (Agents and Harnesses) is the other half: requests per task, context growth, cache invalidation on history edits, and checkpoint-resume settings are shown to dominate wall-clock time far more than benchmark scores, with a concrete logging check (`prompt cache spread`, restore-from-checkpoint lines) readers can apply to their own agent runs.

## Transcript

The full transcript is
[`transcripts/transcript_KdHxXw0Pul0.md`](transcripts/transcript_KdHxXw0Pul0.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
