---
title: "Don't use Pi, save 40% tokens with A0 Lite."
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2026-12-14
url: "https://www.youtube.com/watch?v=ekjWZNXcfCk"
language: en
caption_source: manual
method: yt-dlp
---

**Don't use Pi, save 40% tokens with A0 Lite.**
(by Agent Zero — full transcript)

[00:00] Hey everyone! Today I have a big announcement about a very small agent. This is Agent Zero Lite and this is the smallest terminal agent you can possibly make. If you just look at the first stats, it uses like 10% of the RAM that Codex uses. It saves 40% of tokens compared to Pi Agent. It has zero external dependencies. It is actually so small and clean that it can perfectly run on an iPhone. No jailbreak, no servers. It runs locally on your device with 100% functionality.

[00:32] I think the reason for creating Agent Zero Lite becomes most obvious if you look at the comparison benchmark between A0 Lite and the Pi Agent. So Pi Agent was created as this minimal agent with a minimal number of tools that can be extended by the user. So instead of having everything pre-built and a bloated agent, you can start with a minimal core and do what you need yourself.

[00:58] But then over time, the implementation of Pi Agent went in a slightly different direction. If you take a look at the size of the codebase, Agent Zero Lite has about 5% as many lines of code as Pi. And yet, Agent Zero Lite is much more extensible because we don’t use a fixed number of event hooks. We let every core function be extended. And even extensions can be extended by other extensions. And obviously, the agent can do it all on its own.

[01:33] I have also reduced the number of default tools from 4 to 1. In Pi that’s read, write, edit, and bash. In Agent Zero Lite, it’s bash. Agents don’t need dedicated tools for reading and writing anymore. You save tokens on the system prompt, on the tool description, and agents today are perfectly capable of using any available Linux tool to do the job. If you give them dedicated tools, you are limiting them to the tools. I know they still can use bash in Pi, but if you give them dedicated tools for editing files and you tell them, “Use this tool for editing files,” obviously the agent will follow that in most cases.

[02:16] That’s why our system prompt, including tools and skills list, is half the size of Pi’s. So what does this mean in practice? Most importantly, you save about 40% of the tokens on average. We did a benchmark of 25 tasks across four models. The benchmark is open. You can read the full benchmark report. There are reproduction steps, so it’s completely transparent.

[02:42] On average, Agent Zero Lite saved 40% of the tokens. And during execution, the peak RAM during a task is about 34 megabytes for Agent Zero Lite and 122 for Pi Agent. Meaning you can run more agents in parallel on the same hardware. Okay, enough talking. Let me show you. I have Tuxee Linux here with two terminals prepared, one for A0 Lite, one for Pi. So I’m going to start by installing A0 Lite from the GitHub repo using the installation command.

[03:20] It took just about three or four seconds, and it’s done. I can start Agent Zero Lite with `a0`. Now I will need to connect it to an LLM, so I’ll use my OpenAI subscription for this: OpenAI Codex. Okay, and I think we can use the new Astra for this test. Okay, so now I want Agent Zero Lite to install Pi and to extend both of these agents so that we can do a live benchmark. So we will add some tracing and token counting into both.

[04:06] So here’s the prompt: “Install the latest Pi Agent. Extend both A0 Lite and Pi Agent with a `/trace` command. `/trace start` starts the count, `/trace show` shows current stats, and `/trace stop` stops it.” This is the default output style of Agent Zero Lite. It shows you the commands it calls and their results. Actually, it doesn’t show the result, it shows the status of the command. But if you want to see more or less detail, we have different output styles as well.

[04:36] Okay, so Agent Zero Lite has reloaded, meaning it has installed an extension and reloaded the framework. As you can see, it can easily continue after reload, and now I should have `/trace start` here. All right, let’s see if we have Pi. Okay, we do, and I forgot to tell it: “Reuse the same LLM setting, same model, same reasoning effort,” so I don’t have to configure Pi and I can just start using it.

[05:08] And notice this: right now I have just 22,000 tokens in the context window. Nothing has been compacted yet. The framework is just so efficient and the agent is instructed to be efficient with its calls and read filtered data, etc., so the context grows so slowly that you will hardly reach the compaction point during a task. Okay, so Pi is configured, meaning if I restart it, I should have Astra. Let’s see.

[05:42] Nice. Okay, `/trace` is running and the task is: “Create a nice landing page for agent0ai/tuxee.” That’s the Linux I’m running here. “Verify a good Core Web Vitals score. Provide a screenshot.” And now both agents are running. You can see the difference in the output. Like, I don’t know how many people are actually interested in seeing all the tool output, especially if it’s combined commands like this. And if I wanted to change this in Pi Agent, I had to extend Pi Agent quite heavily. It took a lot of work to achieve something more similar to this. But to be fair, that was on an older version.

[06:21] Maybe in the latest that’s already solved. I don’t mean to be unfair. Maybe that’s fixed. Okay, so both agents are done. And here it is. On the left, that’s Agent Zero Lite. On the right, that is the Pi Agent. They look very similar in style, which is about what you would expect with the same model and two harnesses that don’t give any extra instructions on how to do design.

[06:49] So, yeah, I think design-wise it’s a tie. Now, let’s look at the stats. Now, both seem to have checked the Core Web Vitals properly. So, I think that’s good on both sides. And here’s the comparison. So, Agent Zero Lite: 17 LLM calls, 22 LLM calls for the Pi Agent. Tokens out are almost the same. And tokens in: 156,000 for Agent Zero Lite and 220,000 for the Pi Agent.

[07:28] So I think here we can round it up to something like a 25% reduction on this benchmark. If you’re interested in the other benchmarks we have conducted, like I said the full report is here in the repository. 25 tasks across debugging, development, everyday work, OS administration and server management. The models were GPT-6.3 Astra, GPT-6.2 Sol, Kimi K3.1 Pro and DeepSeek V4.1 Flash.

[07:55] And as you can see, Agent Zero Lite used fewer tokens in 94 of 100 tests and the average is 39.7% token reduction. There are reproduction steps here. All the scripts are included in the repo, so you can verify it all. But it’s not just about being efficient. It’s also about being capable, and being capable in terms of minimal agents means extensibility.

[08:24] So let me try: “Build a memory system for yourself and test it. I want to start using it just like that.” I don’t give it any instructions on what technology it should use. I just want a memory system, fast. So Agent Zero Lite starts by reading a skill about its own documentation. It checks its current status and it’s already building.

[08:51] So Agent Zero Lite has configuration available on multiple layers. You have the global user configuration where you can put your config settings, extensions, plugins. And then you can do the same on a directory level. So you can have different settings, different extensions and plugins for your different projects. And it’s a hierarchy. So it’s inherited from top to bottom. So your user settings can be overridden by projects, but they inherit as defaults.

[09:23] And this way the agent can extend itself on the global level or per project. Extending per project or per directory also doesn’t mean it has to write files into that directory, which you then would have to exclude via `.gitignore` or ship with your projects. But it can store them in your user’s folder, but with a link to that directory. So it can still be your personal settings, but for this project, without shipping the files with the project. But it can also do it the other way. If you want to ship some extensions with your projects for other developers to work on using the same skills, for example, it can do it physically in the target folder as well.

[10:04] Another thing I didn’t mention yet is the plugin system. You don’t need to put extensions unorganized into a global folder. They can be organized as plugins. And plugins can have their own extensions, code, prompts, whatever they need. And you can install plugins with the `/plugins` command. Right now there are a few plugins built into Agent Zero Lite, like Anthropic LLM Connector, Gemini LLM Connector and OpenAI Codex, because these are different to the standard Chat Completions API endpoints.

[10:41] The goal functionality is built as a plugin. There’s a healing system, meaning if the connection to the LLM breaks, for example, because it’s not an image model and you provided images, then the framework should be able to heal most of these cases on its own, removing things from the context window and trying again. Image reading is a plugin, etc. And you can install them from any repository using `/plugins install`, providing the repository name and they will be downloaded and the framework reloaded. It takes just about a second.

[11:18] Just be careful, there can be extensions that run the code right away and if malicious they can immediately steal all of your data or format your drive or whatever. So always be cautious with extensions from third-party sources because there is no real way to protect you other than telling Agent Zero to scan the repository first and see any hidden malicious intents. Okay, so the memory system has been built. It took just a few commands and then one reload. So memory system is built, tested and active. “Just talk to me naturally.” “Remember that my name is Alex.”

[11:58] Persistent memories survive conversations, automatic recall. Okay, let’s try in two windows now. Okay, seems to work. Very simple but working. We also have the recommendation on how to proceed with a more sophisticated system, so we might do that next, but not in this video. So that’s Agent Zero Lite in a nutshell.

[12:25] Give it a try if you want to have a small, efficient, and fully extensible agent if you want to save tokens. Let us know in the comments how it went. What would you like to change? If you make plugins, please share. And if you like what we built, please give us a star on GitHub. It helps a lot. Thank you, and see you next time. If you like it, please give us a star. It’s one of the few things that matter these days.

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=ekjWZNXcfCk>). Transcript from yt-dlp (manual).
