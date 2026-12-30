---
title: "Agent Zero 🤖 MCP!"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2025-06-06
url: "https://www.youtube.com/watch?v=pM5f4Vz3_IQ"
language: en
caption_source: auto
method: yt-dlp
---

**Agent Zero 🤖 MCP!**
(by Agent Zero — full transcript)

[00:02] Welcome back. We have a big update for Agent Zero today. It's a long requested feature, the MCP. But first, big thanks to anyone who gave us a star on GitHub. We are now slowly aiming for 10,000. So, wish us luck. Agent Zero is completely free and open source. You can use it for whatever you want. You can learn more about the project, its goals, and how to get started on our official web, agent-.ai. You can also find links to our social media here, so you can join our community. The MCP or model context protocol by Anthropic is a standard communication protocol for AI agents to use thirdparty tools. This way, AI agents such as agent zero can now use thousands of MCP tools created by other developers just by importing their configuration into the

[00:52] settings. But it works the other way as well. You can expose agent zero as an MCP tool to be used by other AI applications such as Cursor or Windsurf for example. For most use cases, Agent Zero doesn't need any MCPS because agent zero can write and execute its own code. It can install the software it needs. So for example, here for working with git, it doesn't need any tool. It can use the git tool inside Linux. But for more complex tasks for services like perplexity etc it might be handy to have dedicated MCP tools. You can import additional MCP tools in settings on the MCP tab. Here we have two sections. External MCP

[01:40] servers. These are external tools that agent zero can use. And agent zero MCP server meaning exposing agent zero as an MCP server to another AI application. So here in external MCP servers we can open the configuration file and here in the JSON we can define our third party MCP service. This is a standard MCP configuration JSON known from many other applications cursor claw etc. All the MCP tools provide a configuration example like this on their repositories.

[02:17] So I can just copy the configuration of the fetch MCP server, put it here, click apply and this server should automatically be installed and ready to use with a single tool inside. You can also see examples. There are more things you can do with custom parameters. You can for example disable an MCP server without removing the config. You can provide custom description for the AI agent if you want to give him additional instructions. You can edit timeouts, etc. Here I have a bigger config to demonstrate how it works with multiple MCB servers. The initialization will take a few seconds and I should see a list of servers. Some of them will

[03:06] connect, some of them will be disabled and some of them will fail in this example. So here I can see the list of servers from the configuration file. I can see that deep wiki file system and sqite are all connected and I can see their descriptions. Fetch and sequential thinking are currently disabled in config using the disabled parameter. And perplexity has an error. I didn't provide my perplexity API key here on purpose to show the error. We can always check the log produced in the terminal when running the MCP2. So here we get the output Plexity API key is required. I'm going to provide my temporary perplexity API key. Click apply again and perplexity should now be connected. So let's see how the agent can actually use it. Let's

[03:56] say ask perplexity about agent zero. Now for the agent the MCP tool is like his regular tool. So he can call perplexity ask perplexity get response from the remote perplexity server and respond to me. Agent zero is an open source AI framework. And this is how it looks inside the context window of the agent at the end of a system prompt.

[04:34] There is a section for remote MCP servers. Here the agent can see all the tools descriptions and their input schemas. Most MCP servers are built as executable modules like NPX or UVX in Python. So they don't require any installation beforehand. They can be executed on the fly. I didn't have to install any of these MCPS. It was executed automatically for me.

[05:03] Some MCPs like the deep wiki are exposed on the internet on a remote server. So they don't require any installation at all. But some MCPs may be complex and may require installation, cloning a GitHub repository, etc. And this is something agent zero can actually help you with. You can tell agent zero clone this repository, install the requirements, uh do all the steps you find in the readme of the GitHub repository and then you just provide the config.

[05:29] All the local MCPs run inside AgentZero's Docker container. So they obviously have to be installed inside that operating system, which is something Agent Zero can do for you. Now for the other direction, exposing Agent Zero as an MCP server. That's actually very easy. You can see the connection example. It shows you a config JSON you can copy paste to your other AI application. I'm going to use my IDE Windsor for this example. So I can open the configuration JSON inside windsurf.

[06:02] It is exactly the same like the configuration inside agent zero. I can provide my agent zero server. And when I refresh, I should see agent zero server. Yeah, one thing you don't want to forget is to enable the MCP server and save it. So now my agent zero mcp is connected to my windserve and I can tell windsurf ask agent zero for a joke and we should see the communication between the windsurf agent and agent zero. So this message was sent from windsurf to agent zero.

[06:46] This message was sent back from agent zero to windsurf and windsurf actually closes the chat when it finishes. There are two options. It can open a persistent chat if it wants to continue in the conversation. The context will be preserved inside agent zero's history or it can skip this parameter and it will send an ad hoc message that will remove the chat automatically.

[07:14] In this case, it opened a persistent chat and closed it afterwards. We can see here that the MCP server is running on the same URL and port as the web UI. So any client that is capable of accessing the web UI can access the MCP server. Right now both the Docker container and my Windsorf are running on my host machine. So they have no problem communicating with each other. If I need to access my MCP server over the internet, I can enable the built-in flare tunnel in external services. This will give you a public URL you can use remotely. But before you do that, you don't want to ignore this warning. You want to first set login and password. So I'm going to do dummy and

[08:04] dummy here. You do better. I will say first to apply the username and password. Now I'm required to enter it. And when I enable my tunnel now the tunnel is HTTPS so it's encrypted and it's password protected. Like this I can access my agent zero instance over the internet securely and it also secures my MCP server with a token embedded into the URL.

[08:40] This part of URL is encrypted inside HTTPS and this hash is generated based on your username and password. So if you change your username and password into web UI, it will automatically invalidate any previous MCP URLs. So now I should be able to connect to my agent zero instance remotely over the internet. So this is it. This is MCP inside agent zero. Big thanks goes to our developers. Multiple people have been working for weeks on this feature, so I'm sure you'll enjoy it. Let us know about your use cases. Let us know about your experience. And stay tuned for more updates.

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=pM5f4Vz3_IQ>). Transcript from yt-dlp (auto).
