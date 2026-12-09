---
title: "AI avatar beats HeyGen, 1-min 720p video, video timestamps AI, lip sync model: AI NEWS"
channel: "Kai"
channel_id: "UCgUfJoPtkt7-RiiuYh4vmGA"
published: 2026-05-29
url: "https://www.youtube.com/watch?v=MYzITZG4c4M"
language: en
caption_source: auto
method: yt-dlp
---

**AI avatar beats HeyGen, 1-min 720p video, video timestamps AI, lip sync model: AI NEWS**
(by Kai — full transcript)

[00:03] AI never sleeps and this week has been absolutely insane. Genesis dropped a full robotic simulation stack that replaces months of realworld testing with compute. Tencent open- sourced a translation model that fits on a phone at 440 megabytes. A tiny 2B model that can watch any video and tell you exactly what happens and when. An open-source avatar model that beats Hey Genen at lipsync. A $2,500 humanoid robot you can 3D print and build at home. A world model that generates a full minute of $720p video with camera control. A realtime transformer that beats YOLO at detection and segmentation. Bite Dance dropped a

[00:53] single model that does image and video generation, editing, and understanding and an uncensored video model you can run locally. So, let's jump right in. First up, this is a big deal for robotics. It's called Genesis World 1.0, and it's a complete simulation infrastructure from Genesis AI, built to make robot training faster and more reliable. Most people assume simulation is just for generating fake training data. Genesis World takes a different approach. They use it primarily as an evaluation engine. Instead of running realworld robot experiments every time you want to test a model checkpoint, you run a sim and get a reliable signal instantly. More GPUs means faster research. Genesis World 1.0 ships three

[01:45] components. First is Nyx, a realtime path-raced renderer for photorealistic simulated scenes. Second is the Genesis World physics platform with a penetrationfree contact solver for rigid and deformable objects. Third is Quadrants, a Python to GPU compiler that lets you run thousands of parallel environments at once. The key result, their simulationbased evaluation strongly correlates with real on hardware rollouts without relying on any simulated training data. Compared to Isaac SIM or Mujoko, this is more holistic rendering, physics, and GPU compilation all in one stack purpose-built for robotics foundation models. It's already open sourced on

[02:33] GitHub. If you're interested in reading further, I'll link to this main page in the description below. Also this week, Tencent open-sourced HighMT2, a family of fastthinking, multilingual translation models, three sizes, 1.8 billion, 7 billion, and a 30 billion mixture of experts. All three support 33 languages. The 1.8 billion model quantized is just 440 megabytes. Fully offline on a phone, no cloud call needed. The fast thinking approach means it reacts like a professional human translator instead of deeply reasoning through semantics before generating output. Faster, more direct, no unnecessary overhead. You can give it terminology consistency rules, specify formal versus casual tone, define style constraints, and it follows all of that

[03:23] across the full translation. In benchmarks, the 1.8 8 billion version rivals Gemini at translation tasks, which for a 440 megabyte model is genuinely impressive. All three sizes are already on hugging face and model scope. If you're interested in reading further, I'll link to this main page in the description below. Open BMBB and Ching Hua University released Bit CPM-CN, the first 1.58bit LLM trained entirely on Huawei's Ascend NPU, not Nvidia. 1.58bit means every weight is compressed to one of three values: -1, 0, or one. That's roughly 90% bit width reduction, giving

[04:14] you about six times less memory at inference time. The 8B model retains 95.7% to 97.2% of full precision mini CPM4 performance across 11 benchmarks. Almost no quality loss for a six times memory saving. Training overhead was also minimal. Only 5% throughput degradation versus full precision runs on the Ascend 910B.

[04:44] That's the real story here. This proves you can train a competitive 8B model at extreme compression on domestic Chinese NPU hardware entirely independent of Nvidia. The full family 0.5B, 1B, 3B, and 8B is on HuggingFace under Apache 2.0. If you're interested in reading further, I'll link to this main page in the description below. This is really useful for anyone working with video. It's called Maron 2B, a 2B video language model that answers two very practical questions about any video.

[05:23] What is happening and when? You give it a video and it outputs a scene summary plus a list of events with second precise timestamps. Event A from 0.0 to 4.2 seconds. Event B from 5.1 to 11.3 seconds. Fully machine readable. There's also a find mode where you write a natural language query. When does someone walk into the room? And it returns a start end time span. It runs on a single consumer GPU at 2 billion parameters. It's the strongest open model in its weight class on both Dream 1K dense captioning and time lens bench temporal grounding competitive with Gemini 2.5 on those tasks at a fraction of the cost available on Hugging Face from Nemo Station. If you're interested

[06:11] in reading further, I'll link to this main page in the description below. Also, this week, Mtoan's Longat team open- sourced Long Cat video avatar 1.5. Give it a portrait image plus an audio clip and it generates a video of that person speaking with stable identity, accurate lip sync and consistent motion throughout.

[06:35] &gt;&gt; First time I went I went with a film, an Australian film that was in the marketplace. So I got in to see the ice storm and &gt;&gt; the biggest upgrade is the audio encoder. They swapped Wave 2 VEC 2 for whisper large V3 and the lips sync improvement is immediately noticeable even on fast or complex audio. Multi-segment rolling inference keeps the person's face consistent across longer videos without identity drift.

[07:05] Inference now runs in just eight steps via DMD distillation, about 15 times faster than before. They tested on 58 image audio pairs with 770 human evaluators and it outperforms both Hey Genen and Cling Avatar 2.0 supports realistic and stylized domains including anime animals and multi-person scenes.

[07:38] MIT licensed full code and model weights on HuggingFace. If you're interested in reading further, I'll link to this main page in the description below. Hugging Face released Lar Robot Humanoid, an open-source 3D printable bipeedal humanoid robot you can build for around $2,500 in parts. That's the key number. Lab humanoids cost hundreds of thousands of dollars. This one is designed for builders and researchers who want a real humanoid they can modify, break, repair, and run actual experiments on. What makes it different from other open-source robot projects is the full stack release, not just hardware files.

[08:23] They shipped the 3D print files, complete assembly docs, a runtime, identification tools, and training environments all together. You can go from building the robot to simulating it to collecting training data to deploying a trained policy on hardware all within one pipeline. It's already on GitHub. If you're interested in reading further, I'll link to this main page in the description below. There's a new open-source world model worth knowing about. It's called SAW WM Birectional, a 2.6 6 billion parameter imagetovideo diffusion transformer that generates 720p videos up to a full minute long with precise 6DF camera control. 6F means full position and orientation in

[09:15] 3D space where the camera is, where it's pointing, how fast it moves. Most open-source video models give you no camera control at all. This is a significant step up for virtual production, cinematic generation, or any use case where camera movement matters. Apache 2.0 works with the standard diffusers library available on HuggingFace right now. If you're interested in reading further, I'll link to this main page in the description below. Supertone released Supertonic 3, a lightweight ondevice TTS system that runs entirely locally via NNX runtime with no cloud call required. 31 languages, no GPU needed, compact enough for mobile deployment. The reading

[10:02] accuracy upgrade in version 3 is meaningful. It handles complex names, numbers, abbreviations, and mixed language text much better than version two, which is exactly where lightweight TTS models usually break in production. If you need fast, reliable offline speech synthesis for a voice assistant, accessibility tool, or embedded product, this is one of the cleanest solutions available right now. Available on HuggingFace and GitHub with a Python SDK under the Open Rail license. If you're interested in reading further, I'll link to this main page in the description below. Rooflow expanded RFDR to include full instance segmentation.

[10:45] RFDR is a realtime object detection and segmentation model accepted at ICLR 2026 built on a Dino V2 vision transformer backbone. Instance segmentation means pixel level masks for every object, not just bounding boxes. On the Microsoft Coco segmentation benchmark, it's three times faster and more accurate than YOLO 11L.

[11:16] The 2XL model hits 60.1 AP 50 to 95, which is state-of-the-art for realtime inference. The family runs from nano at 2.3 milliseconds per frame. Fast enough for live video up to 2x large for high accuracy server deployment. Requires a CUDA GPU with at least 8 GB VRAM.

[11:42] Core models nano through large are Apache 2.0 on HuggingFace right now. If you're interested in reading further, I'll link to this main page in the description below. Also this week, Bite Dance Research released Lance, a single any to any multimodal model that covers text to video, text to image, video editing, image editing, multi-turn consistency editing, video understanding, and image understanding.

[12:17] The multi-turn consistency editing is the standout. Most generation tools reset context on every edit, so iterating on a scene gets messy. Lance maintains consistency across multiple rounds. Change the background, adjust the lighting, tweak a character, and everything still coheres.

[12:40] The understanding capability also sets it apart. You can ask questions about a video or image and get intelligent answers back. So this is not just a generation model. Benchmarks are competitive across most tasks making it practical for media workflows where you want one unified model deployment. Apache 2.0 full weights on hugging face.

[13:07] If you're interested in reading further, I'll link to this main page in the description below. Also this week, there's a communityf funed open-source video model called Sulfur 2. It's a 9 billion parameter uncensored video generation model built on LTX2.3 made possible by two anonymous funders. The focus is removing the content restrictions of mainstream video models for creative use cases. Commercial platforms reject adult animation, horror, experimental art. This fills a real gap. GGUF quantized versions run at around 9.5 GB in Q8, which fits on most mid-range consumer GPUs. The community has already built merges and variants on top of it, including a well- reggarded imagetovideo merge from 10strip. In

[13:57] terms of raw quality, it won't replace Cance 2.0 or cling. But for uncensored local video generation, it's currently one of the most accessible options available. It's on HuggingFace. Now, if you're interested in reading further, I'll link to this main page in the description below. Anyways, that sums up all the highlights in AI this week. Let me know in the comments what you think of all this. Which piece of news was your favorite? And which tool are you most looking forward to trying out? As always, I will be on the lookout for the top AI news and tools to share with you.

[14:32] So, if you enjoyed this video, remember to like, share, subscribe, and stay tuned for more content. Also, there's just so much happening in the world of AI every week. I can't possibly cover everything on my YouTube channel. So, to really stay up to date with all that's going on in AI, be sure to subscribe to my free weekly newsletter. The link to that will be in the description below.

[14:56] Thanks for watching and I'll see you in the next

---

Source: YouTube video by Kai (<https://www.youtube.com/watch?v=MYzITZG4c4M>). Transcript from yt-dlp (auto).
