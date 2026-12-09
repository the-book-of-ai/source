---
video_id: "73iY1aGFSYI"
title: "Character swap live streaming, 3D mesh generator,  Google's DiffusionGemma & More AI News"
channel: "Kai"
speaker: null
published: 2026-06-12
url: "https://www.youtube.com/watch?v=73iY1aGFSYI"
duration: "PT15M38S"
topics:
  - ai news
  - open-weight models
  - 3d generation
  - robotics
  - local inference
---

# Character swap live streaming, 3D mesh generator,  Google's DiffusionGemma & More AI News

## One-sentence summary

This weekly roundup covers open releases in 3D generation, text generation, coding models, robotics, image-quality assessment, and motion capture. Kai emphasizes what each project claims, whether code or weights are already available, and which results come from self-reported rather than independent evaluation.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:52–02:55]** Meta's MeshFlow generates clean, artist-like 3D meshes from an image or point cloud in under one second; using a mesh VAE and parallel flow-based generation, it is claimed to be 18 times faster than earlier autoregressive mesh generators, with code and a Gradio demo released.
- **[03:23–05:31]** Google's DiffusionGemma generates 256-token blocks in parallel through denoising, reaching over 1,000 tokens/s on one H100 and up to four times the speed of regular Gemma models, with self-correction during refinement; it scores below Gemma 4 on quality benchmarks, is a 26B-parameter MoE with 3.8B active, and its GGUF versions need about 18 GB of VRAM.
- **[05:31–07:55]** Cohere's North Mini Code is a 30B MoE coding model with 3B active parameters, a 256k context, and 64k output; Cohere claims 2.8x throughput and 30% faster inter-token latency than Devstral Small 2, while Artificial Analysis ranks it 18th of 127 for intelligence and 8th for speed, but it used 75M output tokens versus a 25M class median.
- **[07:55–09:35]** Oscar is a 2B world model, fine-tuned from Cosmos Predict 2.5 on one GH200, that uses unified 2D skeleton conditioning to work across four robot embodiments and a human hand without retraining for each body.
- **[09:35–11:36]** ByteDance's EvoQuality trains itself for image-quality assessment through pairwise majority voting and reinforcement learning, improving its base model by 31.8% zero-shot and reportedly beating supervised models on five of seven IQA benchmarks without human labels.
- **[11:36–13:02]** SysMocap animates 3D avatars in real time from a webcam, tracking face, hands, and body; it runs without a discrete GPU, reportedly smoothly on an i7-4790K with a GTX 770, and supports VRM, GLB, Mixamo FBX, OBS, and WebXR.
- **[13:02–13:49]** X Square Robot's XR0-G0 is an open-source dexterous manipulation robot released with full hardware designs, software, and a dataset of 3,000 demonstrations.
- **[13:49–15:11]** World String represents deformable and moving objects with structured tokens conditioned on key points, keeping token assignments consistent across a robot hand, character motion, soft objects, and a Unitree Go2; code and the data-generation pipeline are released.

## Concepts

- Diffusion text generation in parallel token blocks
- Mixture of experts: total vs active parameters
- Mesh VAEs and flow-based 3D generation
- Verbosity as a hidden inference cost
- Embodiment-agnostic world models via skeleton conditioning
- Self-supervised image-quality assessment
- Webcam motion capture without dedicated hardware

## Relevance to the book

Supports Chapter 02's coverage of new model architectures and open-weight coding models, and Chapter 03's local-running discussion through DiffusionGemma's consumer-GPU footprint and North Mini Code's single-GPU deployment. The 3D, robotics, and motion-capture tools are candidates for Chapter 06, and the roundup format itself is a Chapter 07-style news source whose claims should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_73iY1aGFSYI.md`](transcripts/transcript_73iY1aGFSYI.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
