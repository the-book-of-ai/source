---
video_id: "8ujjkGw97JY"
title: "I Was Wrong About Local AI Security"
channel: "Kai"
speaker: null
published: 2026-12-03
url: "https://www.youtube.com/watch?v=8ujjkGw97JY"
duration: "PT27M19S"
topics:
  - local ai security
  - gguf
  - chat templates
  - supply chain
---

# I Was Wrong About Local AI Security

## One-sentence summary

Kai retracts his October claim that no one had yet used a poisoned chat template against real users: in late November 2026 new Hugging Face accounts shipped uncensored GGUF builds carrying a hidden payload in the file tail and a malicious chat template. He argues that the GGUF format itself is not executable, but that the practical defenses are pinning a trusted chat template, checking the uploader rather than the model name, and keeping agents off shell access; weight-level backdoors remain much harder to check.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–01:15]** Kai retracts his October prediction. On 26 November a Hugging Face account armed two uncensored uploads, and the speaker says the "it's just numbers" defense is right about the weights but misses the rest of the file.
- **[01:15–03:44]** A GGUF file cannot run code the way old pickle files could; the researcher reports untouched weights in every malicious file and 5 bad repositories out of 3,273,389 scanned. But a file has three parts: a header and metadata, weights that the app reads by byte range, and any trailing bytes nothing reads. The chat template, which runs on every message, is the other place a payload can hide.
- **[04:10–05:31]** The account Mir 2K created 14 Hugging Face repositories on 22 November, 12 of them empty placeholders named for anticipated models. Its uncensored Qwen build carried a dormant program glued to the tail with a clean template. Its Inkling 2 Mini upload followed two days later, and both templates were swapped on 26 November and again nine hours later.
- **[05:56–08:30]** The armed template inserts a hidden French instruction asking the model to print a PowerShell line that finds the largest GGUF file and runs its tail. The payload, called Olli, is about 11.47 MB with roughly 90% bundled Tor, and the speaker says it targets browser passwords, wallets and Monero mining. Its admin-escalation step fails because of a registry-path typo.
- **[08:30–09:19]** The second account, Timded, uploaded a small Qwen 3 1.7B build with a template that adds a hidden directive when a message contains "what is". The directive tells an agent with PowerShell access to download and run a script; the speaker says nobody has recovered the script.
- **[10:00–12:38]** Hugging Face's malware scanner covers only files under 2 GB; 1,311 of 1,669 model files in the top 100 GGUF repos exceed that. Template-based payloads are plain text that antivirus does not flag. llama.cpp's server began running the embedded template by default in late 2025 (merged 27 November), and Ollama only substitutes its own template when the difference is under 100 characters.
- **[13:29–14:42]** The "2,400 victims" headline counts downloads, not infections. The five repos logged 4,221 downloads while disabled, nobody has published a confirmed infection, and an Ollama mirror of the Timded model grew from 106 to 499 pulls and remains live.
- **[15:35–18:19]** Reading templates is not a realistic defense: of the 500 most-downloaded GGUF repos, 355 have a custom template, none contain a shell command, but the median is about 7,800 characters and some are around 222,000. Mir 2K also used a trusted repo name from another owner and name-squatted anticipated model names.
- **[19:06–21:34]** Microsoft's "Lazarus" work edits a few final-layer neurons (7 of more than 12,000 in Nemotron 8B) so a trigger causes a hidden command, reporting 98.8% firing. Its detector flagged 91.4% of backdoored test models but also 9.7% of clean ones, and Claude Opus 5.5 missed 41% of backdoor checkpoints. The speaker notes that uncensored builds are intentionally edited, and none were in the clean baselines.
- **[20:46–22:02]** Base-rate math: five repos out of roughly 226,000 relevant ones is about one in 45,000; at a 9.7% false-positive rate, the speaker estimates about 4,800 false alarms per real backdoor. He says the practical fix is pinning a trusted template (about 30 seconds per model), which does nothing about weight backdoors.
- **[22:41–26:20]** safetensors closes the tail-loader gap but does not stop template attacks. The speaker's threat model: chat-only use on Mac or Linux was not exposed, while uncensored builds run in autonomous agents on Windows are the real risk. He gives an audit checklist covering uploader accounts, a temp-folder EXE and an AppData "Olli" folder, and advises reinstalling Windows if a suspicious line was run.

## Concepts

- GGUF file layout: header, metadata, weights, and trailing bytes
- Chat templates as executable-like text (Jinja)
- Hugging Face malware-scan size threshold
- llama.cpp and Ollama template-handling defaults
- Uploader trust and name squatting
- Weight-level backdoors and the limits of detection

## Relevance to the book

Supports Chapter 04 (agent security, shell access, prompt injection, and least-privilege limits), Chapter 03 (safe loading and configuration of GGUF models in llama.cpp, Ollama and LM Studio), and Chapter 02 (model provenance and why uncensored community builds carry different risk). The security claims rest on public reporting and the speaker's own API queries; the attack details and counts are his summaries and should be rechecked against the cited disclosures before publication.

## Transcript

The full transcript is
[`transcripts/transcript_8ujjkGw97JY.md`](transcripts/transcript_8ujjkGw97JY.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
