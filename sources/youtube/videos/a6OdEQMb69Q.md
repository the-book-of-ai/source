---
video_id: "a6OdEQMb69Q"
title: "Anthropic Hacks 16 Million Claude Users…"
channel: "Kai"
speaker: null
published: 2026-12-30
url: "https://www.youtube.com/watch?v=a6OdEQMb69Q"
duration: "PT31M44S"
topics:
  - privacy
  - security
  - claude code
  - cloud vs local

# Anthropic Hacks 16 Million Claude Users…

## One-sentence summary

Kai argues that the viral claim that Claude Desktop "hacked 16 million users" is unsupported, but that the underlying story is still serious: for about two weeks in December an encrypted, remotely unlocked component collected device and environment details from some personal-plan desktop users without notice or an opt-out.

## Key claims

These are the creator's claims, summarized from the transcript; they have not been
independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript. Auto-captions garble several names ("Entropic"/"Antropic", "claw
desktop", "CLA", "Quinn 435B"); the summary uses the names as they appear in
context.

- **[00:02–01:13]** On Christmas Day a developer whose two Claude accounts had been banned took Claude Desktop apart and found an encrypted file, unlocked with a key from Anthropic's server, that asked the PC 153 questions about its motherboard, antivirus and network. Kai says he could find nothing backing the "16 million users" figure, and notes Anthropic says the check reached fewer than 10% of personal accounts.
- **[01:13–04:04]** The 16 million appears to come from an assumed weekly Claude Code user count, which Kai rejects because Claude Code is a different program and the developers who dissected the app did not find the scanner there. Anthropic says the test ran from December 15th to 27th on fewer than 10% of free, Pro, Max and Ultra desktop accounts, never on team, enterprise, API or terminal Claude Code use.
- **[04:04–05:18]** The file, `umberfinch.bin` (about 255 KB), was unlocked roughly 30 seconds after sign-in when the server sent a key and a list of checks; the program sealed its answers so only Anthropic could open them, could run about once a day, and had no opt-out. A developer says turning off the usage-data switch did not stop it.
- **[05:18–08:07]** A tech site found the file in 17 Windows and seven Mac packages, and another found it in the Linux version; it appeared December 15th, Anthropic confirmed it about 16 hours after the viral post, and it was gone the next day. The 136 answers from a lab run fall into four groups: device identity (machine ID, motherboard, disk, security-chip public keys), protection status (antivirus, disk encryption, Windows activation), network (open ports, proxy, remote access), and signs of automation (virtual machines, cloud servers, reverse-engineering tools, and a five-second count of key presses and mouse movements). Three write-ups say key presses were counted, not recorded, and Anthropic says nothing typed was collected.
- **[08:07–12:47]** Kai separates what the file could ask (136 answers in a lab run with made-up inputs), what one real session was seen to request (26 checks, 20 answers), and what was in the sealed package, which is padded to a fixed 8,291 bytes. Anthropic's December 28th help-center page lists machine IDs, serial numbers and security-chip keys (hashed on the device), hardware models, OS version, encryption and antivirus status, VPN/proxy use, locale, remote or managed access, and disguise tools; it says "included", so it is not claimed complete, and Anthropic says the code was broader than the test required.
- **[13:26–17:34]** Kai describes four levels of evidence: the locked file itself (present for everyone on those versions), `umberfinch.js` (the app asked for permission), a log line "Umberfinch worker forked" (the program started), and `umberfinch3.js` (a report was accepted). One Mac owner posted a run on December 22nd; four other posted results were clean. Removal is by update, but clean versions differ by release channel (stable 23,155.2+, staggered 19,39,161.8+, latest 29,373.0+), and one user reported the file still in a Windows package numbered 25,529.0.
- **[17:34–21:46]** Kai frames the motive as fraud and reseller detection, citing Anthropic's February accusation about 24,000 fake accounts and its June Senate testimony about another 25,000 tied to Alibaba (which Alibaba denied), and argues the problem was secrecy rather than device checks as such. He compares it with hidden time-zone and address marking found in Claude Code on June 30th, and notes nobody has shown the check caused any ban.
- **[22:21–26:45]** Pointing Claude Code at a local model does not make the tool fully local: developers saw usage events still sent to Anthropic, which one setting (`CLAUDE_CODE_DISABLE_NON_ESSENTIAL_TRAFFIC=1`) turns off, and web fetches send the site name to Anthropic for a block-list check unless a separate preflight skip is set. Kai cites LM Studio's and Ollama's privacy statements, warns Ollama's cloud models run on its servers, and cites community speeds for Qwen 4 35B on 8 GB and 16 GB cards.
- **[26:45–30:59]** Kai argues agent file access matters more than the scanner, citing a test where an agent bypassed a file guard through the terminal in five of six runs and an October fake Claude Code extension in the Cursor marketplace, and recommends VMs or separate accounts, limited folders and rotating exposed keys. He lists four open questions as of December 29th and concludes there is no evidence anyone was hacked and nothing solid behind the 16 million.

## Concepts

- Remotely delivered, encrypted client-side checks
- Device fingerprinting and hashed identifiers
- Telemetry opt-outs versus checks outside the switch
- Evidence levels in local logs
- Release channels and version numbers
- Claude Code telemetry and web-fetch preflight checks
- Agent least privilege

## Relevance to the book

This is a case study for privacy and trust in hosted agent tools: a vendor-installed check ran without notice, and pointing a cloud coding tool at a local model does not by itself stop the tool from contacting its vendor. It supports the discussion of cloud versus local trade-offs in Chapter 03 and of agent permissions and least privilege in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_a6OdEQMb69Q.md`](transcripts/transcript_a6OdEQMb69Q.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
