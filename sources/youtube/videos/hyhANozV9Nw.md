---
video_id: "hyhANozV9Nw"
title: "Realtime voice models | Voxtral | ASR & TTS"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2026-06-22
url: "https://www.youtube.com/watch?v=hyhANozV9Nw"
duration: "PT26M37S"
topics:
  - voice AI
  - speech-to-text
  - text-to-speech
  - streaming models
  - audio tokenization
  - Voxtral
---

# Realtime voice models | Voxtral | ASR & TTS

## One-sentence summary

Julia Turc explains how Mistral's Voxtral Realtime and Voxtral TTS serve as
streaming speech-to-text and text-to-speech components in a modular voice
agent, covering delayed streams modeling and audio codecs.

## Key claims

These are the speaker's claims, taken from the timed transcript. Mistral
sponsors the video. Latency and accuracy figures are as stated in the video.
- **[00:00–01:21]** She asks what is behind new real-time voice agents and
  why they arrived years after GPT-4, and introduces Voxtral, an
  open-weights family from Mistral.
- **[01:21–03:09]** Modular voice agents chain speech-to-text, an LLM, and
  text-to-speech, which lets each stage be chosen and tuned separately and
  gives an auditable text trail. The costs are losing non-verbal cues such
  as sarcasm or hesitation and accumulating latency.
- **[03:09–05:36]** Streaming models start producing output almost
  immediately, unlike offline Whisper, which waits for the whole recording
  and uses a 30-second window. Voxtral Realtime allows a user-tunable delay
  from 80 milliseconds to 2.4 seconds, and she says its word error rate
  becomes comparable to Whisper's somewhere after 480 milliseconds.
- **[05:36–08:00]** Voxtral Realtime emits a token every 80 milliseconds,
  with padding and word-boundary tokens. This comes from Kyutai's Delayed
  Streams Modeling, where audio and text advance on a shared heartbeat and
  text lags audio; training needs word-level aligned transcripts, and a
  random delay per batch teaches the configurable delay.
- **[08:00–12:28]** Streaming existed earlier with recurrent networks; DSM
  brings it to Transformers so pretrained LLMs can bootstrap speech models.
  Whisper's bidirectional encoder needs full context, and Whisper Streaming
  simulated real time by repeatedly re-transcribing a buffer. Voxtral
  Realtime uses causal attention, adds audio embeddings to token embeddings
  inside a Ministral-3B decoder, and uses adaptive RMSNorm to convey the
  chosen delay.
- **[12:28–15:25]** Voxtral TTS takes text plus a 3 to 30 second voice
  reference for voice cloning and generates audio autoregressively, with
  time to first audio around 70 milliseconds on an H200. Modeling raw
  waveforms, as WaveNet did, needs 24,000 samples per second, so later
  codecs moved to frames.
- **[15:25–20:36]** Voxtral TTS uses 80 millisecond frames, or 12.5
  predictions per second. Codecs compress frames into a latent space and
  quantize them against a codebook; alternatives include residual vector
  quantization and finite scalar quantization, and large codebooks can
  collapse.
- **[20:36–23:03]** Following AudioLM, the Voxtral codec separates what is
  said from how it is said, quantizing the semantic latent with vector
  quantization and the acoustic latent with finite scalar quantization.
  Audio token embeddings are added to the LLM's embedding table and summed
  so they flow through a regular LLM, whose output vocabulary becomes the
  semantic codebook.
- **[23:03–25:30]** The acoustic latent is predicted by a flow-matching head
  conditioned on the LLM's last hidden state, which carries the reference
  voice, then quantized with FSQ. She notes the codec loss has five terms
  and the TTS model adds cross-entropy, flow-matching, and DPO losses,
  showing TTS has not converged on a simple solution.
- **[25:30–26:28]** She concludes that most production voice systems are
  modular for customizability and interpretability, but the text bottleneck
  in the middle LLM drops audio cues, and end-to-end streaming models are
  the subject of the next video.

## Concepts

- Modular versus end-to-end voice agents
- Streaming speech recognition
- Delayed Streams Modeling
- Causal audio encoders
- Audio codecs and codebooks
- Vector, residual, and finite scalar quantization
- Flow matching for acoustic latents
- Voice cloning

## Relevance to the book

This source explains the components of cascaded voice agents and the latency
trade-offs of streaming models, relevant to runtime and serving choices in
Chapter 03.

## Transcript

The full transcript is
[`transcripts/transcript_hyhANozV9Nw.md`](transcripts/transcript_hyhANozV9Nw.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
