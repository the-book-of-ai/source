---
video_id: "lHt20Ink8Zs"
title: "RL is an infrastructure problem now"
channel: "Julia Turc"
channel_id: "UCMUy_WsUIYbM_hKR9drb9dA"
published: 2026-12-21
url: "https://www.youtube.com/watch?v=lHt20Ink8Zs"
duration: "PT17M47S"
language: "en-US"
caption_source: manual-subtitles
method: yt-dlp+python-regex
---

[00:00] Until recently, pushing the frontier on reinforcement learning meant coming up with better, more efficient training algorithms. But in 2026, it turned into an infrastructure problem. Take a look at these numbers. Over ten thousand NVIDIA Blackwell GPUs, a hundred million rollouts, and one point three billion sandboxes. This is a large-scale reinforcement learning run reported this October by a neo-lab called Reflection.

[00:28] Part of the reason why these numbers are so high is that we've been giving LLMs agentic capabilities. ChatGPT and Claude can clickety-clack on your browser or even control your local machine. To learn these capabilities, models need to practice them at training time in dedicated sandboxed environments, sometimes tens of thousands of them. If you're planning on post-training with reinforcement learning your own model, this video will help you appreciate the engineering and infrastructure challenges behind it.

[00:59] But luckily, you won't always have to reinvent the wheel. This video is kindly sponsored by Modal, an AI infrastructure platform that abstracts away a lot of this complexity. You'll hear more from them throughout the video. Even before agents, running reinforcement learning on LLMs was a huge engineering challenge. In January 2025, DeepSeek released their flagship R1 model, where R stands for reasoning.

[01:26] It popularized reasoning LLMs as a new class of models that verbalize their chain of thought before giving you the final answer. The RL training loop was conceptually straightforward. For example, given this math problem, a policy model generates a thinking trace followed by the actual response. That's called a rollout. Then a heuristic looks up the expected response 42 in the model output and gives it a numeric reward.

[01:54] Finally, the trainer updates the policy in a way that reinforces actions with positive rewards. So the RL loop alternates between inference and training. By the way, when I say inference throughout this video, I'm referring to the RL loop, not serving the final model. Accommodating these two different workloads in the same loop is a big engineering challenge. For now, let's assume the model fits on a single GPU.

[02:19] The simplest implementation is to share one model instance for both phases. Training does a forward pass and a backward pass, and inference does multiple forward passes, one for each output token. This technically works, but makes inference slower than it could be. Think about batching. Some rollouts might be ten tokens long, others might be ten thousand. The shorter ones finish early and sit idle in the batch until the longest one is done.

[02:47] This is the sort of inefficiency addressed by dedicated inference engines like vLLM or SGLang. They come with various optimizations out of the box, including continuous batching, which swaps out a finished rollout with a fresh one, but also smarter caching, quantization, and so on. The catch is that an inference engine needs its own copy of the LLM to modify it as it pleases, like fusing tensors or converting it to lower precision.

[03:17] With two copies of the model, you're now at a fork in the road. You can either place them on the same GPU, which is called co-location, or on separate GPUs, which is called disaggregation. These design choices come with different trade-offs. In co-location, the trainer and the inference engine usually work in lockstep. One works while the other one sleeps to release any shared resources like GPU memory.

[03:42] The handoff is straightforward. Once the trainer finishes the model update, the new weights are converted into the inference format. This is called synchronous RL. Colocation is not limited to models that fit on a single GPU. It can also be applied to a model sharded across an entire GPU cluster. Just like before, every GPU runs both a trainer and an inference engine, but this time on smaller model slices.

[04:10] Since the model is now distributed, a lot of data needs to be transferred between these GPUs, including weights, optimizer states, and activations. The default transfer method is plain TCP over Ethernet cables. But for model weights, it comes with unnecessary overhead. Every single byte goes through the host memory and kernel on both sides. Some networks, like the popular InfiniBand, support a more efficient transfer capability called Remote Direct Memory Access, or RDMA.

[04:43] The network card on one machine can directly read and write the GPU memory of another. The sender posts a request through its CPU, but other than that, the operating system and CPU are not involved on either side. Modal estimated that on average, RDMA transfers are up to a hundred times faster than TCP. Unfortunately, not all networks support RDMA.

[05:08] You can't just rent two separate 8-GPU boxes and expect an RDMA connection between them. Hyperscalers like AWS and Neoclouds like CoreWeave sell RDMA capacity as reserved blocks. You book in advance, or you sign up on a wait list if they don't have enough capacity, and when you finally get your resources, you pay a fixed cost regardless of your actual usage.

[05:32] On Modal, all you need to do is set a boolean flag in a Python decorator. This requests a set of GPU nodes placed on the same InfiniBand fabric and schedules them as an indivisible unit. You start paying only once they're all up and get billed per second. RDMA is what makes co-location scalable when the model doesn't fit on a single GPU.

[05:55] But remember, co-location is one of the two design choices. The other one is disaggregation, where every GPU runs either a trainer or an inference engine, but never both. This allows you to provision different kinds of GPUs for the two phases. For inference, you might prefer a bigger fleet of cheaper GPUs than for training. But the more meaningful difference is that disaggregation opens the door to running the two phases in parallel instead of lockstep.

[06:23] This is called asynchronous RL. For simplicity, let's say we have one trainer GPU and a bunch of rollout workers, each hosting an inference engine. They communicate through a shared rollout queue that, depending on the exact implementation, might live on the trainer itself or a separate controller. By the way, for this walkthrough, I'll cherry-pick the simplest design choices from multiple papers just to keep things simple.

[06:50] So at the beginning of training, we have an initial policy model pi zero. Every node stores its own copy of the weights, either the entire policy or a slice of it. Rollout workers start producing rollouts and place them in the queue as soon as they're finished. At some point, enough rollouts accumulate that the trainer can grab a batch and do a gradient descent step, updating the policy from pi zero to pi one.

[07:16] It then broadcasts the new weights to the workers. In the meantime, rollouts keep accumulating. Doing things in parallel is efficient, but also gets things out of sync. The second batch in the queue was produced with policy pi zero, but the trainer has since moved on to pi one. So when we train on this stale batch, we're adjusting the model version one based on its older behavior.

[07:40] In other words, the rollouts are off policy. And it gets even worse when workers pick up the new policy mid-rollout. For instance, in rollout 17, half of the tokens were generated with policy zero and the other half with policy one. Remember Reflection, the neolab that I mentioned at the beginning of the video? They're describing exactly this problem.

[08:04] We train Beam with asynchronous policy gradients. At scale, policy staleness becomes a major source of instability for these methods. Long-running rollouts have tokens that are generated by multiple model checkpoints, with earlier tokens becoming increasingly stale relative to the current policy. The solution is to tag every token by its policy version, then have the trainer re-weigh it by how much the policy has changed since and discard rollouts past a certain age.

[08:36] From what I can tell, disaggregation is becoming more popular than co-location. Beyond Reflection, it was also adopted by Cursor for their Composer 2, by Mistral for their model Magistral, and other models like GLM 4.5. So far, I mostly focused on the engineering challenge of coordinating training with inference within the RL loop. That was the main struggle for reasoning LLMs.

[09:01] But how do agentic LLMs amplify this challenge? To talk about agentic RL, let's move on to a coding task. I took this GitHub issue from a benchmark called SWE-Gym. It's a bug in moto, a library that mocks AWS services for testing. Someone stored the value 100 in a mocked DynamoDB table, subtracted 88.3, and got back a value with many decimals.

[09:27] But the real DynamoDB returns 11.7 precisely. Using Modal's platform, I did my own agentic RL post-training on top of Qwen 3.5-9B. This is a real rollout that got a reward of 1. Throughout the rollout, you'll see three types of text blocks. The first two are generated by the model, a thinking block where it reasons out loud, and a tool call.

[09:51] Since the GitHub issue doesn't blame a specific file, the model starts by listing all the Python files that mention Dynamo or table. At this point, the LLM pauses its inference. The generated command is handed off to another machine that hosts the environment. The SWE-Gym benchmark already comes with a dedicated Docker image for each task. If you're not familiar with Docker, you only need to know of two concepts: an image and a container.

[10:19] An image is really just a set of files, and a container is a runtime that treats those files as its own file system. If you poke through this issue's container, you'll find a copy of the moto repository, as well as a Python runtime with moto's dependencies already installed, and you can even repro the bug. Once this environment executes the generated command, the output is returned to the LLM and the back and forth continues until the model stops calling tools or hits the maximum number of turns.

[10:50] The rollout is now complete. In the classic RL loop, the rollout was a single turn of LLM inference, but the agentic RL loop is a multi-turn communication with the environment. This is what brings new engineering challenges because the environment needs its own container. Plus, after the rollout is complete, computing the reward requires a brand new environment since the old one cannot be trusted.

[11:16] The LLM caused side effects and might have even tempered with the tests. We're now going to shift our attention away from the RL loop and focus on the challenge of running these environments. In theory, we could simply use a Docker container, but it's typical to wrap it in a proper sandbox, mostly for security reasons. After all, we're executing commands from an LLM that's still learning and cannot be trusted.

[11:42] The problem with regular containers is that they make their system calls directly to the host kernel, which might have vulnerabilities. For example, Dirty COW on Linux let unprivileged processes write to files despite only having read permissions. And since the host kernel is shared by every container on that machine, bugs in the kernel can give the LLM access to the host or the other containers, which we obviously don't want.

[12:10] Modal sandboxes create a barrier between the untrusted code from the LLM and the host kernel. They offer two types of sandboxes. One of them uses a lightweight runtime called gVisor, originally built by Google. It's an application kernel that intercepts the container's system calls and translates them into a smaller restricted set of calls to the host kernel. So this is the default sandbox type.

[12:37] But sometimes your agent might need access to an entire machine, for example, to run a graphical environment or a mobile simulator. For those use cases, Modal offers virtual machine sandboxes built with Cloud Hypervisor. Creating a sandbox and finding a CPU to run it on doesn't sound like a huge engineering overhead, but what we haven't considered yet is the scale. We need a lot of these environments up and running at the same time.

[13:07] Take a look at these open source models that were post-trained with RL. INTELLECT-3 uses 4,000 concurrent sandboxes. Qwen3-Coder, 20,000. Kimi K2.5, 100,000. And the recent Beam model from Reflection, 110,000. One reason we need so many of them is to keep the inference GPUs busy. As you can see in my rollout, the model and the environment go back and forth multiple times.

[13:36] Tool calls can take various amounts of time, from a few milliseconds for a simple find to a few minutes for a test suite. That's a very long time to keep a GPU idle. To make up for it, we run many rollouts in parallel and let the GPU work on whichever ones are not blocked waiting. In particular, the popular GRPO algorithm from DeepSeek, which I've covered in this previous video, runs an entire group of rollouts for every task.

[14:06] That's what G stands for. Each rollout is evaluated against the rest of the group. For example, if 31 out of 32 attempts fail and one passes, that one stands out and gets reinforced. And because every rollout edits the code, it needs its own sandbox. So with a group size of 32 and a batch of 1,000 tasks, you need 32,000 concurrent sandboxes, plus another 32,000 fresh sandboxes to compute rollout rewards once they finish.

[14:38] If you opt for synchronous RL, this is not only an absurdly high number of sandboxes, but it's also very bursty because they're all brought up right after the trainer finishes gradient descent. The average training customer, I would say is in the thousands and tens of thousands range. Needless to say, this is a huge engineering challenge. The standard tool is Kubernetes, an orchestration platform originally from Google, famously dreaded for its complexity.

[15:06] But even in a highly tuned cluster, Kubernetes can't create more than a thousand pods per second, where a pod corresponds to a sandbox here. In synchronous RL, 32,000 pods keep the GPU idle for 32 seconds on every training step. Kubernetes is bottlenecked by a central database which tracks which pod is on which machine, and a strongly consistent database allows only so many writes per second.

[15:35] Modal rewrote their sandbox scheduler to remove all centralized coordination. When we decided to write the sandbox scheduler, we actually didn't wanna write a new scheduler at first. We just wanted to get to a million sandboxes. But the scheduler became the limiting factor. So we had to like, write a new scheduler, and that was like, one of the harder parts.

[15:58] The worker machines periodically push their state to a stream. Instead of a single scheduler, there are now many of them working in parallel. They periodically consult the stream and build their own in-memory view of the world. When a client asks for a new sandbox, one of the schedulers picks a worker based on its own potentially stale worldview.

[16:21] The worker accepts it if it has room or rejects it otherwise, in which case the scheduler tries another worker. By trading a bit of consistency for scale, Modal created a million concurrent sandboxes in under a minute with the median start time under half a second. Hopefully, you now appreciate the massive engineering and infrastructure challenges behind large-scale reinforcement learning.

[16:46] You need to juggle training and inference workloads in a way that maximizes the GPU utilization. Not to mention the tens of thousands of sandboxes that need to be up and running at the same time in a way that doesn't keep the GPU idle. But luckily, there's a healthy, big open source ecosystem. On top of open weights models, there are open source reinforcement learning libraries at various levels of abstraction.

[17:12] Slime from the makers of GLM, Miles from the makers of SGLang, as well as Dojo from Modal. RL has like historically been something that's scary for people to try because it's either like very costly or difficult to manage. Nowadays it's like super easy, I think, for people to kind of get started on RL if they want to. Thanks for watching, and let me know if you have any suggestions for next year.

[17:39] I wanna spice it up and try new topics, potentially new formats, so let me know. Until then, merry Christmas!
