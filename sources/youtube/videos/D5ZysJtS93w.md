---
video_id: "D5ZysJtS93w"
title: "They Don't Want You Downloading AI Models Anonymously"
channel: "Kai"
speaker: null
published: 2026-12-14
url: "https://www.youtube.com/watch?v=D5ZysJtS93w"
duration: "PT28M"
topics:
  - policy
  - open-weights
  - security
  - local-inference
  - provenance
---

# They Don't Want You Downloading AI Models Anonymously

## One-sentence summary

Reading the TRACE Act's definitions and safe harbor rather than its headlines, Kai argues it is not a ban but a registration and liability regime that keys off model-card metadata—so it burdens the hobbyists and companies who produce quants and fine-tunes, misses API-based abuse entirely, and rewards stripping lineage labels.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:35]** The TRACE Act, filed December 9 by Josh Gottheimer (D-NJ) and John Moolenaar (R-MI), is a public 11-page PDF posted beside the press release. Kai's central reframe: the bill sorts files by what their label says, not by who downloads them, so honestly labeled weights get the identity check while identical unlabeled weights pass until reported.
- **[01:35–03:10]** Downloaders of a covered model would supply name, country, affiliation, verified email and phone, and payment details; uploaders a government ID, and companies formation documents, tax ID, and beneficial owners. Every download is logged with date, time, IP, and model, retained until two years after last login and available to police by warrant, court order, or subpoena. Fines reach $50,000 per platform violation and $10,000 for a lying user. Data use is fenced: compliance only, no sale, ad targeting, profiling, or model training, with encryption and 30-day breach notice. "Download" covers website, CLI, and API transfer of weights, but the text neither lets platforms deny registered users nor requires pre-approval—it is a form, not a ban.
- **[03:10–05:37]** The stated motivation is the FBI's November 13 alert on the Artex hacking agent, whose 1,600+ exposed control panels reportedly ran mostly Chinese models. But Artex calls model APIs and transfers no weights, so its operators never see the form; the person who does is the one pulling a 32 GB file for fully local inference, where no prompt leaves the machine.
- **[05:37–07:23]** Coverage requires two tests. Origin means developed or provided by a foreign entity of concern (China, Russia, Iran, North Korea), which in practice captures Qwen, DeepSeek, GLM, Kimi, MiniMax, and Tencent; "derived from" explicitly includes fine-tuning, distilling, merging, and quantizing, so origin follows every copy. Size means total parameters at or above a line Commerce has a year to set and must revisit annually, plus two other doors: Commerce can designate a model by name, or an uploader can declare it was trained, tuned, or marketed for offensive cyber or CBRN use.
- **[07:23–09:48]** "Total" parameters defeats the usual local tricks. Qwen 4 35B's own repo files count 56.82 billion parameters, 62% more than the product name; a 4-bit GGUF shrinks bytes by roughly 70% (about 32 GB versus 114 GB in BF16) without removing a single parameter, so the Q4 is measured exactly like the lab release. Adapters and merges are counted in, blocking the "bring your own base model" route, while much larger American models (a 116.8B GPT-OSS, Llama 3.1 405B, Gemma 4 31B) need no form at all.
- **[09:48–11:38]** Agents and tools get the origin test with no size line at all. Alibaba's open-source Qwen Code CLI saw 336,876 npm downloads in the week of December 5–11 with about 31,000 GitHub stars, so Microsoft's own registry would need verified phone numbers to serve it—against 12.2 million for Claude Code, 30.9 million for Codex, and 621,000 for Gemini CLI in the same week. Kai contrasts this with Brad Smith's December 8 post, which asked for KYC at cloud providers and warned that extending frontier rules to open weights would encumber developers. "Tools" means anything built to remove or circumvent a Chinese model's safety training, i.e. obliteration utilities, again with no size test.
- **[12:09–14:01]** The ID burden lands on the copy makers, not the labs. Qwen's own BF16/FP8 repos for Qwen 4 35B did 455,514 downloads in 30 days while 2,159 repos naming it as parent (1,518 quants, 472 fine-tunes, 148 adapters, 21 merges) did about 67 million—147 to 1. Unsloth's GGUF alone did 26.3 million, 58 times the lab. Across the 1,000 most downloaded text models (about 728 million downloads), roughly 70% trace to Chinese labs, split about 30% lab repos and 41% other people's copies.
- **[14:01–16:54]** American firms are major covered uploaders: 153 of Nvidia's 1,093 public Hugging Face repos (about 14%, 5.3 million monthly downloads) derive from Chinese models, with Red Hat at 292 of 821, AMD 367 of 989, Intel 71 of 258, and Microsoft 27 of 572 including its DeepSeek R1 derivative—about 9 million downloads a month combined. Google and Meta's Llama org have none. Kai notes Nvidia agreed in September to buy Hugging Face for about $11.9 billion, expected to close in the first half of 2027, and that its own quarterly filing warns of lobbying to restrict open models.
- **[16:54–18:34]** The safe harbor is what makes metadata decisive. A platform avoids liability for a covered model it reasonably failed to identify if it keeps a written compliance program, requires registration for covered models, relies in good faith on user statements, and—within 10 business days of a user report or a model card that "clearly indicates" coverage—gates or removes the model. The trigger is the text next to the weights, not the weights, so byte-identical files diverge on the card; and once the clock starts, removal is a button while gating is a compliance project.
- **[18:34–21:12]** Real December uploads show the arbitrary edges. Qwen 4 35B Cyber's unusually honest card (reduced refusals on offensive security prompts, refusals reportedly 98.1%→9.6% after editing 84 of 1,466 tensors, 681,873 GGUF downloads) comes close to declaring a covered use, while the same account's Inkling 2 Mini Cyber does the same job on an American base and is untouched. CyberTeilCoder's lineage trail stops at a Hornet repo that declares no base model, even though its prose mentions Qwen and Gemma; other cyber-tagged GGUFs of Qwen 3.8 27B and GLM 5.3 Flash sit openly on Chinese parents.
- **[21:12–22:36]** The unlabeled corner is currently small but measurable: of 3,489 repos matching Qwen 4 35B, 312 declare no base model (67,594 downloads, about a tenth of a percent of family traffic), and the top 1,000 already includes 50 Chinese-derived repos with no declared base model at 33.5 million monthly downloads. Today there is no incentive to strip labels; under this bill the label is what gets a file gated. That undermines the provenance check—who uploaded it and what it came from—that his earlier malware-in-GGUF coverage relied on.
- **[22:36–24:36]** Extraterritorial reach is explicit: a covered platform is any service based in the US or serving US users, and the form asks for country without exempting foreigners. Hugging Face, GitHub, npm, and Ollama all qualify; Ollama shows about 248 million all-time pulls across just five Chinese model families while Llama 3.1 beside them needs no form. Torrents, personal mirrors, and handed-over drives sit outside. Timing is distant: the 119th Congress ends January 3, killing unpassed bills, and even after passage Commerce gets up to a year of rulemaking before any form exists.
- **[25:08–27:00]** He concedes what works: designation by name does not depend on anyone's honesty and fits an agent-shaped threat like Artex, compliance is cheap for large uploaders, and warrant-backed logs help investigators after an intrusion. The open legal question is whether weights are protected speech—Junger v. Daley covered source code in 2000, no court has ruled on weights, and Coin Center has called the bill constitutionally suspect.
- **[27:00–27:26]** His practical advice for local users is preservation, not hoarding: save the README, declared base model, uploader name, and file hash beside every GGUF so provenance survives a takedown, and keep downloading from uploaders who label lineage even if they get gated first, because those are the only files you can check.

## Concepts

- Origin and derivation tests applied to weights, quants, fine-tunes, and merges
- Total parameter count versus product names and quantization
- Parameter thresholds versus size-independent coverage of agents and tools
- Safe harbor, actual knowledge, and notice-and-takedown clocks
- Metadata provenance as a security control
- Jurisdiction through platform location rather than user location
- Rulemaking timelines versus headline-driven urgency

## Relevance to the book

Chapter 03 (Running a Model) gains a concrete explanation of why quantization changes bytes but not parameter counts, and a practical provenance checklist—card, base model, uploader, hash—for a local model library. The security and supply-chain discussions can use the quant/fine-tune download ratios and the labeled-versus-unlabeled analysis to show why lineage metadata is a safety control rather than bookkeeping, and why agents and API-only tools fall outside weight-centric regulation.

## Transcript

The full transcript is
[`transcripts/transcript_D5ZysJtS93w.md`](transcripts/transcript_D5ZysJtS93w.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
