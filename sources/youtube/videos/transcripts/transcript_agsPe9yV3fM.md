---
title: "Agent Zero 🤖 Local with Ollama"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2025-07-11
url: "https://www.youtube.com/watch?v=agsPe9yV3fM"
language: en
caption_source: auto
method: yt-dlp
---

**Agent Zero 🤖 Local with Ollama**
(by Agent Zero — full transcript)

[00:02] Welcome back. I'll be making a quick tutorial today. A lot of people have been asking for how to run agent zero with OAM. First, I need to warn you, you're probably going to be disappointed with the performance, especially if you want to run something like an 8 billion parameter model. Cloud-based models usually have over a trillion parameters. So, you really cannot compare the quality and not even the speed. And in this video I will also compare Ola to models from open router that you can run completely for free which are much better fit for agent zero. Agent zero is completely free and open source. It is being built for you. You can use it for whatever you want. Check our web agent-.ai where you can learn more about the project. You can find links to our socials here. You can join our community. And thank you very much for your subscription, for your likes, and

[00:49] for your GitHub stars. That being said, the first thing you want to do to run AgentZero on OAMA is go to.com, download the installer and install on your machine. Then you want to go to models section on their web and find a suitable model. Today I'll be using Gemma 3 with 12B variant.

[01:15] It supports vision and it's it's enough to run agent zero at least. So here I'm going to copy the model name including the 12B tag and I'm going to open my terminal and type pool GMA 3 12B because my model is already downloaded. It's fast. You're going to have to wait a while.

[01:39] So now with Ola installed and the model downloaded, I can test it with run GMA 312B. and I can see it works in terminal.

[02:00] One more thing I want to check here is Olama serve. This will tell me the IP address and the port that Ola API is running on. Especially the port is important. I'm going to need it for agent zero. So right now I have Ola API server running on the host machine on my MacBook and inside docker container in docker desktop I have agent zero instance running. This is the web UI of agent zero. And now I'm going to connect these two together. One more thing you should check is that you are running the latest version. Currently it's 0911. You can see the latest version on GitHub repository. So in agent zero settings in agent settings section there are four models you can configure. Let me explain how they work so you get a better

[02:49] understanding how agent zero operates internally. The first model is the main chat model. This model controls the AI agent itself. So this is the model you are chatting with. This model should be large and have good quality output something like GPD4.1 or code force set ideally. Then there is the utility model and its role is to be smaller, faster and cheaper. This makes the whole system much faster, more responsive and more cost efficient because all the utility tasks in background like organizing memories and summarizing the message history can be done with the cheaper and faster utility model.

[03:31] Then there is the web browser model. This controls the browser agent. You can set this to the same model as the mainet mainet model. And lastly, there is the embedding model that converts text into vectors for memory. And you don't need to change this model. By default, it is set to hugging face sentence transformers. And this model runs locally. It is pre-built in the Docker container. So there's no reason to change this unless you have some special requirements for embeddings.

[04:01] So the models we want to change are these three. The chat model, utility model, and web browser model. We can set the web browser and chat model to the same model. We should set utility model to something faster. But unfortunately, this can be problematic in Olama because then needs to load two models into the memory at the same time and uh it might not fit into your GPU memory and uh if you set it to the same model as the chat model, you will either hurt the performance in terms of speed or quality. So, I'm going to start with the chat and web model. I'm going to change my provider to change the model name to Java 312B.

[04:45] And I'm going to need to provide an API based URL. By default, Olama uses local host, but right now we are running in a virtual computer inside Docker container. So local host here means the local virtual computer inside docker container not my host machine not my MacBook. So I have two options here. I can either expose my host machine on my local network so that docker desktop would be able to access it or I can use a little trick that docker desktop allows me to do and that is using host.doccker.in.

[05:20] This URL points to the host of the docker container which is my MacBook. So on this URL I can connect to my Oola API if the port is correct. I'm going to do the same web browser. And for the utility model I'm going to try to pull Jimma 3N. That should be smaller and more efficient model. I should have something like 25 gigs of VRM available.

[05:51] So hopefully it can fit two models inside. And there's one more very important thing you need to set up when running and that is the context window size. Because by default, Olama for all of its models in the terminal and via API sets the context window size to just 2,000 tokens. For comparison, just the system prompt of agent zero is about 5,000 tokens. So with this limit, we wouldn't be able to operate the framework.

[06:21] You can set your limit with uh the terminal, but it's actually easier to provide the parameter in your model settings in the additional parameters. The parameter is called nump ctx. And we should set it to something decent like 30,000 tokens. That should probably be enough. I'm going to lower my context length in agent zero to the same amount so that the chat history is automatically compressed when it's getting close to the context length and I need to set the same parameter for all the models utility and web browser. Okay, I believe I

[07:11] believe that's it. So we can save the settings and give it a try. So my model is being copied to the memory and now my GPU Usually the time to first token is very bad with local models because they first need to be copied to the GPU memory.

[07:44] And I can see Oola is already eating up like 18 gigabytes of my VM. Okay, so I had to wait for about a minute, but then it's generating tokens. It might have been slowed down by the utility model prep-processing memories, but yeah, I have a response from agent zero. So technically it works. Let's see in practice.

[08:18] As you can see, even though the text generation itself is not that slow, it takes a lot of time to get to the first token because the model needs to be loaded with the context with the system prompt and message history and there's a long delay. So yeah, technically it works but I can see immediately that the wall fails to get relevant information from the terminal.

[08:51] Maybe it will be able to fix itself. We'll see. No, it just gives me a completely irrelevant output. And if you wonder why your Olama seems to respond fast in the terminal but slow in agent zero, the answer is context. Right? This is an empty conversation history with no system prompt, nothing before my message.

[09:19] But if I copy the system prompt of agent zero and the message history of agent zero into our terminal, it will be equally slow. All this context needs to be processed by the LLM before generating the first output token. Okay. Now let's compare this to some free models from open router. The top two used models are deepseek non-reasoning and reasoning.

[09:44] I'm going to use older versions of these two models because they will probably be less used and there will be better rate limits. So I'm going to take the reasoning one for the mainet model and browser model and the non-reasoning one for utility. Let's try the same task again.

[10:08] I should still expect longer time to first token than with paid models, but it shouldn't be that dramatic. I can see the model is already doing reasoning. And now we finally get relevant information from the system.

[10:56] So if your reason to use Olama is price, there are much better ways to run agent zero. There is a lot of free models on open router and grog. You get much better output and you get much better speeds. Of course, if your concern is data privacy, then you should stick to but you need the hardware for that. Okay, that's it for today. I hope it helps. Please keep in mind that size does really matter. You cannot really compare 8B to 600B or trillion. And uh your AI tools cannot really be reliable and helpful if you will optimize them by an 8B model quantized to four bits. As always, thank you very much for your time and see you next

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=agsPe9yV3fM>). Transcript from yt-dlp (auto).
