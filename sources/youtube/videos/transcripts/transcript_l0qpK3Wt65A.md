---
title: "Agent Zero 🤖 Merge & Update"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2025-06-13
url: "https://www.youtube.com/watch?v=l0qpK3Wt65A"
language: en
caption_source: auto
method: yt-dlp
---

**Agent Zero 🤖 Merge & Update**
(by Agent Zero — full transcript)

[00:02] Welcome back. There's a new version of Agent Zero released yesterday. This time there are two major updates. We have finished merging the main branch with the hacking edition and the browser use framework powering the browser agent has been upgraded to the latest version and the integration of the browser use framework has been enhanced for better stability and reliability of the agent.

[00:26] Agent Zero is completely free and open source. You can see the easy installation guide video on this YouTube channel or on our GitHub. And you can see our official web agent-zero.ai where you can find links to our other socials. So you can join our community and you can learn more about the project, its goals and features. Here we are also approaching a milestone of 10,000 stars on GitHub. So thank you very much for your help.

[00:53] The original hacking edition was a spin-off of agent zero specialized cyber security tasks. It was based on Kali Linux instead of DBN and it had adjusted prompts so that commercial large language models would be less hesitant to help you with penetration testing related tasks. It was a different branch on GitHub and it was also a different image on DockerHub. But because it was difficult to maintain and synchronize two branches based on two different Linux distributions, we decided to merge the hacking edition into the main branch of agent zero.

[01:28] This means the main branch of agent zero is now based on Kal Linux as well. And because the framework is based on prompts and allows overriding individual prompt files in prompts subfolders, we could create a subfolder for the hacker agent and implement all the changes from the hacking edition here. So now in settings agent config prompts subdirectory you can select the hacker subfolder and the agent will behave just like it did in the hacking edition.

[02:11] And because the agent can install and download anything it needs in the Kali Linux and because we can have almost infinite number of custom instruments, there is basically no downside to this solution. We will keep improving our prompts and instruments, but you can also do it yourself in the AO folder instruments and prompts. You can redefine any of the default prompt files or you can tell your agent to do it for you. It doesn't require a restart. Prompts are loaded before every message.

[02:45] The hacking branch and Docker image will be removed and now the hacking functionality will always be up to date as a part of the main branch. For developers, we also did a lot of improvements in the build process. Now there is a base image based on Kal Linux which installs base DBN packages, Python environment, the search engine etc. And then there's the run image. This is the final image of agent zero that is based on the base image that installs the agent zero system and its dependencies.

[03:21] So building agent zero docker images is now much faster and easier and it allows us to freeze software versions making it more stable. Now the other big update in this version is the browser agent agent zero internally uses the browser use framework which is state-of-the-art open-source framework for browsing the internet using playright.

[03:45] So this framework has been updated to its latest version and we have also refactored the implementation inside agent zero the whole integration. So now it is much more robust. It's more stable, more reliable. It produces much more relevant output. In this example, it was able to pass a capture on Amazon and find me the book I asked for. We can see that in real time on eBay, for example.

[04:14] So first agent zero communicates to the browser agent giving it instructions. Then the browser agent starts task and it provides relevant information throughout the process.

[05:05] keep in mind that the browser agent is only as capable as the browser use framework is. But given that the browser use project is now fully funded, it is a commercial product with an open source repository, agent zero will have the benefit of receiving a ton of great updates for free in the future. A small bonus update in this feature, you can now select your tunnel provider if you want to run agent zero on a public URL. You can select from Servio and Cloudflare. We recommend Servio because it's faster and it supports SSEMCP. If you want to expose your agent zero instance as an MCP server on a public URL, you can do it easily.

[05:49] Okay, those are updates for this week. If you like what we built, make sure to join our community and subscribe to our channel. Thank you for your time and stay tuned for more updates.

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=l0qpK3Wt65A>). Transcript from yt-dlp (auto).
