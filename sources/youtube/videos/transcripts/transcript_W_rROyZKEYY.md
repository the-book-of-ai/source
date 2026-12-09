---
title: "This Could Change Local AI Forever"
channel: "Kai"
channel_id: "UCgUfJoPtkt7-RiiuYh4vmGA"
published: 2026-07-20
url: "https://www.youtube.com/watch?v=W_rROyZKEYY"
language: en
caption_source: auto
method: yt-dlp
---

**This Could Change Local AI Forever**
(by Kai — full transcript)

[00:02] A 27-billion parameter AI model normally needs about 54 GB of memory. Prism ML just squeezed it into 3.9, not a smaller model. The same architecture, the same 27 billion weights compressed until it fits on a phone. That claim sounds impossible, and the honest answer is somewhere between real and reckless. Because 3.9 GB does not mean the same model in a smaller box. It means a different approximation of the same model, and the difference matters more than the headline wants you to believe.

[00:30] The project is called Bonsai 27B. It shipped July 14th, built on top of Qwen 3.6 27B, Apache 2.0 licensed, and it comes in two variants. A 5.9 GB ternary build and a 3.9 GB one-bit build. Prism ML says the one-bit version is the first model in its class to run on a phone.

[00:52] That is the headline. Here's what the headline leaves out. So, the plan, how the compression actually works, where the quality breaks, and whether you should swap your current local model for this one. Start with what ternary and one-bit even mean. A normal model stores each weight in 16 bits. 16 bits gives you 65,536 possible values per weight. Fine-grain precision, and it costs 54 GB for 27 billion weights. A good four-bit quantization, the kind most local runners use today, cuts that to roughly 18 GB. 16 possible values per weight instead of 65,000. You lose some detail, but the model still works remarkably well. That is where most people stop.

[01:34] Still workstation territory, still too heavy for a phone. Bonsai goes further, much further. The ternary build reduces every weight to three possible values, -1, 0, or +1. Three values to represent a number that used to have 65,000 options. Obviously, that destroys information on its own. So, Prism ML adds a trick called FP16 group scaling.

[01:57] You take a cluster of weights, maybe 64 or 128 of them, and give the whole group one high-precision multiplier. That shared scale factor restores useful dynamic range without paying per-weight storage. The result is 1.71 effective bits per weight and 5.9 GB total. The one-bit build strips it further, two values, -1 or +1, no zero. The zero mattered more than you might think because it let the network effectively Without it, every weight is always active, always pushing the signal one direction or the other. Same group scaling trick applies, 1.125 effective bits per weight, 3.9 GB. And Prism ML says this runs end-to-end, embeddings, attention, MLPs, the full language model head. No layers quietly kept at higher

[02:48] precision to cheat the headline. The whole network compressed uniformly. That uniformity is both the achievement and the risk. Partial quantization, the kind some projects use, can shrink a headline file size while quietly leaving the hardest layers at FP16. Prism ML did not do that. Everything is compressed, which means the weakest link is as compressed as the strongest. Both variants are multimodal. The vision tower ships in four-bit form, conservative compared to the language side. Both advertise 262,000 token context and speculative decoding, where a small draft model proposes tokens in batches for the main model to verify. That speeds up generation when the two agree. It does not undo the quality tradeoff underneath. Here is why 5.9 and 3.9 GB matter as specific numbers. An iPhone with 12 GB of RAM gives roughly 6 GB to

[03:38] an app. At 5.9, the ternary model barely fits that budget before generating a single token. At 3.9, you have headroom. And headroom is what decides whether your context window is real or theoretical. Because inference has roommates. KV cache stores attention state for every prior token. The longer the conversation, the fatter that cache grows. Activations hold intermediate computation. Kernels and buffers take their cut. Storage is not working memory. The model fitting on disk and the model running a real conversation are two different problems. And most phone demos only show you the first one, so the model fits. The question is whether a real conversation fits beside it. On a phone with 12 gigs, the honest answer for binary is short context only.

[04:24] Maybe 4,000 tokens of useful window before memory pressure kills speed or crashes the app. Desktop is where both variants breathe. Now, the quality. Prism ML reports 95% retention for ternary and 90% for binary compared to the full precision baseline. Those sound like small gaps. They are not. Averages hide the failures you actually care about. Here's where the shape of the loss matters more than the number on the slide. Math holds up remarkably well.

[04:52] 95.3 at full precision, 93.4 ternary, 91.7 binary. Coding is resilient. 88.7, 86.0, 81.9. For bounded generation tasks, those gaps are livable. But, agentic and tool calling performance falls from 80 to 74 to 66. Instruction following drops from 78.4 to 71.8 to 65.8.

[05:20] Vision goes from 72.6 to 65.2 to 59.6. A 4-bit vision tower still feeds into a language network running at one effective bit. The chain is only as strong as its weakest compression, and those are the categories that matter for agents. If you are building a tool calling pipeline, a multi-step workflow, anything that needs the model to follow instructions precisely and use tools reliably. The one-bit build loses 14 points on the benchmarks that define its job. That is not a rounding error. That is a different tier of capability wearing the same name. One more caveat.

[05:55] These benchmarks come from Prism ML's own launch post. They're useful evidence, but they are not independent replication. We need outside tests, real GGUF runtime behavior, and community hands-on runs before these numbers become buying decisions. Let me be fair to Bonsai. What it accomplished is genuinely new. Nobody has shipped a full 27 billion parameter model at 3.9 GB with end-to-end uniform compression before. The engineering is real, and the ternary build at 5.9 is the more interesting variant for actual work. It retains more quality on instruction following and tool use, the two dimensions that decide whether a local model is useful or just impressive on a benchmark slide. The use cases are real.

[06:37] Offline assistance on flights, private document processing that never leaves the device, local agent steps that filter, route, or handle quick actions without a cloud round trip. Fieldwork, travel, sensitive notes, anywhere the internet disappears. Those are not toy demos. Those are products waiting for the memory math to work. The hybrid play is where this gets practical. Keep private filtering and routing local.

[07:00] Send hard reasoning or long context to cloud. That cuts API calls, reduces latency for routine steps, and gives the product a useful mode when connectivity drops. Bonsai does not make cloud models obsolete. It makes local participation in the stack cheaper. On speed, Prism ML reports up to 163 tokens per second for one bit on an RTX 5090 and up to 87 on an M5 Max. Ternary comes in at 134 and 58. Fast enough for responsive local use if the runtime exploits the representation. That is a meaningful if. Existing GGUF toolchains are optimized for 4-bit and 8-bit. The kernels that make ternary and one-bit fast are newer and less battle-tested.

[07:42] Speed on a launch post and speed in your actual run time are not the same number. Most builders today still run Q4, Q5, or Q8 quantizations with well-understood quality and hardware behavior. Bonsai is the new variable in a stack that already works. Here is the honest verdict. Bonsai 27B is important. It is not an automatic migration. The one-bit build is a headline. The ternary build is a tool and

---

Source: YouTube video by Kai (<https://www.youtube.com/watch?v=W_rROyZKEYY>). Transcript from yt-dlp (auto).
