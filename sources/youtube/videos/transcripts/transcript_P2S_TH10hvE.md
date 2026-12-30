---
title: "Agent Zero 🤖 Vision & Multitasking"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2025-04-01
url: "https://www.youtube.com/watch?v=P2S_TH10hvE"
language: en
caption_source: auto
method: yt-dlp
---

**Agent Zero 🤖 Vision & Multitasking**
(by Agent Zero — full transcript)

[00:02] Just a quick update today. I'm finally back to building agent zero. So these are two new features going into the testing branch this week. The first is vision. If your model is capable of using vision, all the Gemini models, cloud models, GPD models are capable of vision. You can enable it in the settings, give your pictures to the model and say for example, explain these.

[00:28] The agent will use the vision tool to load information from the image into the context window and analyze it for you. It can explain it for you or do other actions. Here we can see that the first image is a YouTube channel. The subscriber count, second image puppies, third image auditable. Pretty accurate.

[00:56] All the images are processed natively by the model itself. You can see that in the context window that we are sending the image data directly to the API. So now there's a lot of binary data in the context window. But these do not count as individual tokens. They are counted as visual tokens inside the model. Each model handles them differently. So we are just estimating the token count based on the image size because uh there is no way to do this precisely. Now in the message history you can just see a placeholder base 64 encoded image data for clarity. So the workflow is you give attachments to the agent. The agent can decide whether it needs to use the

[01:43] vision tool or not. If it uses the vision tool, the image is first compressed to the desired size and quality to save tokens and bandwidth and is appended to the context window to the message history. And just like the rest of the message history, the information will be compressed and summarized over time to save space and ultimately discarded when it's no longer relevant.

[02:10] I had to make a lot of changes to the context window management system to support for these vision attachments and to handle them efficiently and save tokens. So I expect a few bucks to pop up here and there because there was quite a lot of changes here. But so far overall this seems stable enough to go into the testing wrench. The second cool feature is that the agent can now actually multitask in the terminal. Right now I tell the agent to run an infinite loop in the terminal.

[02:39] So it writes Python code and it does a counting loop. And I can now tell the agent in another session run date command. So it will now abandon this terminal session. In another session number in the terminal it run a date command. And now I can now tell the agent the first terminal again. And it can now take a look into the first terminal and continue in that one. So this will be handy when you need the agent to run something infinite like uh like a server for example. It can run a server in one terminal session and

[03:30] develop the code in another terminal session and switch back and forth. Also, the hacking edition of agent zero will probably greatly benefit from this feature as in the Kala Linux you often need to work with multiple terminals and leave something running while you do something else. So, you will not need to use multiple agents for that. You can use one agent that can switch it terminal sessions on its own. I will update the changes into the testing branch. So by the time this video is released, you can go ahead and docker download the agent zero run with testing tag or you can wait once this is tested internally. It will be pushed into the latest or main branch on GitHub. Agent Zero is completely free

[04:19] and open source. For more information, you can see agent-zero.ai. You can learn more about the system, find tutorials, and find all the community links here.

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=P2S_TH10hvE>). Transcript from yt-dlp (auto).
