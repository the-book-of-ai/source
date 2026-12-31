---
title: "Agent Zero 🤖 v0.9.3"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2025-08-05
url: "https://www.youtube.com/watch?v=-LfejFWL34k"
language: en
caption_source: auto
method: yt-dlp
---

**Agent Zero 🤖 v0.9.3**
(by Agent Zero — full transcript)

[00:02] Welcome back. Yesterday a new version of agent zero has been released. The version now is 093 and it contains a lot of improvements in terms of subordinate agent system, agent memory, connectivity, quality of life improvements, AI providers and developer features and some more. So let's get into it. While the version 093 was in testing, we started working on 094 already. So we have a bunch of commits in development and 094 will be released to testing soon. So stay tuned for more updates.

[00:30] Just a reminder, Agent0ero is completely free and open source. It is being built for you. You can use it for whatever you want. You can see our web agent-z.ai. You can find links to our socials here. You can learn more about the project and you can learn more about our token and the community platform using it. We also have a growing school community where we host our community calls and where you can find learning resources in the classroom as well as community call recordings.

[00:57] Now for the updates, the biggest one is under the hood and it is the new extensibility of subordinate agents. In previous versions, subordinate agents were subdirectory of the prompts directory. Meaning you could redefine agents prompts. You could change its behavior. You could give it more detailed instructions regarding its role. But you couldn't redefine its tools without affecting other agents.

[01:22] You could hide extra tools from some agents by not giving them the the prompt file with the tool description, but still sometimes agents were able to dig that information out from memory or find it in the file system. And there was previously no way of implementing dedicated system extensions to individual subordinate agents. This has changed. All the agents now live inside the agents directory in the project route and they can now contain not only prompt extensions and redefinitions but also custom tools and system extensions.

[01:58] What this means is that you can now not only change how the agent behaves with the prompt files but you can also change how the framework behaves when this particular agent is being used. For example, if you need the context window of the agent injected with additional information about the current project, for example, you can create a system extension in that particular extension point and it will only be triggered on that one agent. For more detailed information about how the extensibility framework works and how to develop agent zero, you can see our GitHub in documentation. There is extensibility guide and there is also a guide how to develop agent zero locally. Last week I made a video going through these two guides showing you how

[02:44] to set up development environment for agent zero and how to use extensibility features. It is on our channel agent zero and it's called developers guide to agent zero. We are going to rework some of our existing subordinate agents with these new superpowers in mind for the future releases. But if you are a developer, the doors are open for you now as well. Just watch the development guide and you can do magic with your new subordinate agents. Another update is the memory system. It is an improvement proposal uploaded on our community platform. Now in agent settings, memory, we have a set of configuration controls for the memory system. The biggest updates here are that we improved the memory quality by utilizing AI for memory consolidation when saving memories and filtering memories when

[03:32] loading them from the vector database. Both of these features use the utility model to make it fast and cheap. You can turn them off or you can tweak their parameters if you want. The memory consolidation increases the overall memory quality over time by consolidating similar or conflicting memories when saving them. So over time the memory is being cleaned up being less fragmented while the loading filter implements the the same AI utility model to check memories before injecting them into the system prompt for relevance. So we do not only rely on the similarity search in the vector database. We actually use AI to evaluate the real relationship between the memory being loaded and the current context. Another two features are connected. That is the addition of Venice AI as an LLM provider

[04:22] and a rework of LLM providers making them configurable in a YAML file. The addition of Venice AI as a provider has been proposed by an improvement proposal on our community platform. Thank you very much for that. And it has been uploaded, accepted and implemented already. Meaning you can now select Venice as a model provider. Put in the model name and in external services API keys your Venice API key.

[04:53] Venice claims to be a private and uncensored inference provider, meaning it aligns perfectly with our project's goals and core principles. So you might want to give this one a try. To make this possible and to make addition of more model providers in the future easier both for us as developers as well as for users, we implemented a new system of AI model provider configuration. Now in the conf folder model providers file you can configure the available providers for chat models as well as embedding models. The structure of the file is pretty straightforward. Here we have chat models. This is the ID of the model, its readable name and a mapping to a supported light LLM provider. We still use light LLM under the hood. So the provider has to be supported by

[05:42] light LLM, which shouldn't be a problem as light LLM can support any OpenAI compatible provider. So for example, this is how simple it was to implement Venice AI with this new configuration system. We just specify the ID Venice name LM provider is OpenAI compatible and in special arguments we specify their API base URL. So now if you have any special requirements like for example adding the same provider twice with different parameters like maybe two instances of OpenAI Azure or if you have special requirements like extra headers being sent to your model provider. You can now edit this model providers YAML file or you can tell your agent to edit the file for you. There are no limits to these extra parameters. Everything is

[06:31] being sent to light LLM as is. So you can check light LLM documentation which parameters are supported and everything is being passed through. The next update is streamable HTTP MCP server support. Previously we only supported serverside events MCPS. Now we support both serverside events as well as streamable HTTP. So agent0 can now consume both of these service types. And in the next version 094, agent0 itself will be exposed as a streamable HTTP MCP as well as serverside event MCP. Next is a small quality of life improvement. Agent zero will now start and restart faster than before thanks to some resources being loaded at runtime instead of before starting the UI service. So if you change your Python files a lot and you

[07:19] need to restart your Python process, you will appreciate this. We have added initial agent message for new chats and this is actually more important than it sounds. I'll explain. This serves two purposes. The first is visual for the user. But more importantly for the agent, it seems like a real message generated by himself. He can see the message in the message history. And this actually makes a big difference especially with smaller models because one thing is have the model instructed in system prompt how it should respond but AI gives much more weight to its previous responses. It can see in the history. So this way we can properly instruct it how to manage its thoughts and how to format its responses.

[08:03] So just with this simple sentence, just by using markdown formatting and emojis, we show the agent the proper way to communicate. Now if I ask what's the time, I would expect a formatted output. And here we can see the result in JSON.

[08:24] The agent stick to its previous style and repeats, sends me an icon and makes the actual information bold. Let's try for example with llama 3.18b very small model and let's use it as the main chat model. Get current time in San Francisco.

[08:49] Usually 8 billion parameter models can have problems with formatting their messages, but not anymore. As we can see, everything looks just fine. We can see here that 8B models are still not awesome. It failed too many times before getting the code right. But now it can at least use the framework properly and it doesn't misformat its messages.

[09:14] That's it for today. As always, thank you very much for your time. If you like what we build, you can consider subscribing and you can join our school community and meet us on our community call. Thank you very much. See you next time.

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=-LfejFWL34k>). Transcript from yt-dlp (auto).
