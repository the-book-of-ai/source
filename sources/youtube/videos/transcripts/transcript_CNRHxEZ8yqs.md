---
title: "You've never seen AI Agent like THIS"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2026-04-21
url: "https://www.youtube.com/watch?v=CNRHxEZ8yqs"
language: en
caption_source: auto
method: yt-dlp
---

**You've never seen AI Agent like THIS**
(by Agent Zero — full transcript)

[00:02] This right here is the space agent, and it's unlike any other agent you have ever seen. It can completely change the way you work with AI agents. &gt;&gt; \[music\] &gt;&gt; My name is Jan. I am the developer of Agent Zero, and today I'm here to present our newest project made by Agent Zero, the space agent. In this video, I will show you what space agent actually is and what it can do, how it operates internally, and also why is it the fastest and most efficient agent out there. \[music\] Let's start with the important part. Space agent, just like Agent Zero, is completely free and open source. You can use it for whatever you want. You can change it into whatever you want. It's up to you. Now, what makes space agent really different is this part right here. The agent lives in the front end. So, the agent runs in a browser, but \[music\] I don't mean it has a web UI like the other agent and the agent runs on a back end somewhere. This agent actually lives

[00:52] and executes inside the browser's JavaScript runtime. All of the framework, everything you see, everything the agent can do actually executes client-side in the front end layer in JavaScript. This comes with some security and privacy benefits. For example, even the inference can be done in the browser using WebGPU, but the main reason &gt;&gt; \[music\] &gt;&gt; to do it this way is this, the spaces.

[01:23] Spaces are a way to let the agent modify the runtime environment as it needs to. If the agent needs to show you something, it can simply draw it on screen because the agent lives and operates in the front end layer. So, if you want a crypto dashboard with ticker prices, charts, and news, &gt;&gt; \[music\] &gt;&gt; the agent can draw it for you on the screen in real time. Or maybe a daily news overview with a list of news.

[01:48] &gt;&gt; \[music\] &gt;&gt; You can choose different sources. You see the top news of the day and weather dashboard. Even games \[music\] can be created by the agent from scratch in the browser in real time. The way spaces work is that the agent writes a renderer function for individual widgets \[music\] once, and this function can then be used to recreate the widget anytime on this infinite grid.

[02:11] Meaning even if I refresh the page, my widgets stay in place in the same shape they were before, and I'm not losing any changes made to the DOM. Here, for example, we have YouTube player with a playlist of Agent Zero videos. &gt;&gt; Hello, bro. &gt;&gt; The possibilities of spaces are endless.

[02:33] &gt;&gt; \[music\] &gt;&gt; You are only limited by limitations of the browser runtime and your imagination. You can use it to create full applications or even systems. Now, for the agent itself, it's this little guy here, and it works like a standard chatbot, so you can greet it, it will respond. You can switch between compact and full mode, seeing the history.

[02:56] You can drag it around. You can hide it if you need more space for some of the bigger screens. So, now let's try it out. &gt;&gt; \[music\] &gt;&gt; Open a new space, and create a analog clock there. &gt;&gt; \[music\] &gt;&gt; So, the agent has navigated to a new space, &gt;&gt; \[music\] &gt;&gt; and now it's writing code for an analog clock.

[03:23] We can inspect everything here. We can see the code the agent is writing. It has already executed. It's done. And we have an analog clock here. &gt;&gt; \[music\] &gt;&gt; Now, let's extend it a little. Let's make it a time zone check. So, \[music\] we should have four clocks now, one for Tokyo, Rome, London, and I think New York was the last one. I wanted the agent to edit the original one, but I actually didn't tell \[music\] it to do so. So, yeah, it's a valid result.

[03:55] I can remove this widget now. I don't need it anymore. &gt;&gt; \[music\] &gt;&gt; And let's do one more simple edit. Okay, and here we see it doesn't wrap properly. So, we can tell the agent &gt;&gt; \[music\] &gt;&gt; Much better.

[04:26] I am, of course, aware that checking time is not that impressive, but I wanted to demonstrate how the agent operates, how it can edit existing widgets, &gt;&gt; \[music\] &gt;&gt; and I wanted to show how the message loop actually works in Space Agent because that's another big benefit of this agent. We can take a look into the message history here and see how token efficient and how very simple the communication loop actually is.

[04:54] So, this is my first actual message to the agent. Open a new space and create an analog clock there. It only added 13 tokens into the full conversation. And all the agent had to do to get into the space took 24 tokens because the agent doesn't use any \[music\] tool calling. It doesn't use structured output. It responds in plain text. So, the agent starts his response in a plain text. This is the chat bubble I can see.

[05:26] This is the response that gets \[music\] into the chat window. And then whenever it's followed by these two tokens, these are actually just two tokens, one, two, &gt;&gt; \[music\] &gt;&gt; anything after JavaScript automatically executes in the browser. So, the agent used the API we have prepared to create a new space titled analog clock.

[05:48] This is the response the agent got. Again, we use YAML instead of JSON to save tokens. We only inform the agent that the execution was successful and this is the result. &gt;&gt; \[music\] &gt;&gt; Then the agent spends 20 tokens to navigate to the space. I'm not sure yet whether this could be done in one step or not. Maybe we \[music\] can improve further.

[06:17] And then he writes the widget code just like this. Telling me rendering the analog clock analog clock widget now. &gt;&gt; \[music\] &gt;&gt; And following with the JavaScript of the widget render. And as you can see it didn't take much code to render an analog clock. This is the second widget being rendered. And here \[music\] we can see the edits.

[06:40] I told the agent to remove the background. And all it took was 61 tokens because the agent only responded what \[music\] it's doing and then used edit function to selectively replace the background. &gt;&gt; \[music\] &gt;&gt; So everything we just did is just 16,000 tokens. &gt;&gt; \[music\] &gt;&gt; But almost 9,000 is the system prompt.

[07:05] So 7,000 tokens is all it took to create \[music\] and edit these widgets. Another big strength of the space agent part of spaces is its ability to browse the web. So I can tell it &gt;&gt; \[music\] &gt;&gt; go to Google. And just like \[music\] that the agent opens a Google window.

[07:31] I'm sorry that this is not English, but it's it's probably using &gt;&gt; \[music\] &gt;&gt; my IP address to determine the language. So I can just tell the agent accept cookies. And it should have no trouble identifying the button and pressing it. Now I can tell it search for agent zero. &gt;&gt; \[music\] &gt;&gt; And open the official web.

[08:21] And here we are. Now let's give it something that will require multiple steps. &gt;&gt; \[music\] &gt;&gt; Now navigate to the GitHub repo and find the oldest release there. &gt;&gt; The oldest release is version 0.2, which is correct. And the best part about this is that I can interact with the browser in real time just like \[music\] the agent does. So if there is a captcha, if there is a login screen or whatever, I can do it and tell the agent continue from here.

[09:05] &gt;&gt; \[music\] &gt;&gt; Also, let me show you how efficient the web browsing in Space Agent is. If I go to the history again, now we only have 22,000 tokens. If I'm correct, previously it was 16,000. So \[music\] all this web navigation added just 6,000 more tokens. And that is because we don't leave we don't leave any leftover data in the history.

[09:29] &gt;&gt; \[music\] &gt;&gt; When website is opened and we parse it, we show it to the agent like this. We basically transcribe the whole DOM tree into a list of images, links, text, etc. So, the agent can see and can reference anything on the website, can click anything, it can scroll, navigate, etc. But, &gt;&gt; \[music\] &gt;&gt; this message lives in the transient space of the prompt, meaning \[music\] it's always appended to the very end of the prompt after the last caching break point. So, it doesn't break caching and it saves a lot of tokens.

[10:09] &gt;&gt; \[music\] &gt;&gt; Another big advantage of Space Agent is the customizability and extensibility. &gt;&gt; \[music\] &gt;&gt; The agent lives in a virtual file system that is accessible by the front end. This is my user folder with my \[music\] spaces being stored here in YAML files. And \[music\] the whole framework is designed to be extensible by default.

[10:34] &gt;&gt; \[music\] &gt;&gt; Everything in the framework, including the core, is built as a module, and modules can be added or removed at any time. And they can be developed by the agent itself. The agent is skill-based, meaning \[music\] everything the agent can do lives in the file system in form of skills.md files. &gt;&gt; \[music\] &gt;&gt; The browser, the spaces, the development documentation, everything is in skills.md files. So, it's easily extensible, and the agent \[music\] can develop itself further.

[11:07] Right now, we have a few basic functions here, like the file browser. We have a \[music\] testing area for local models if you want to run the AI inference locally in the browser. It works, but requires a beefy GPU. I don't expect the speed to be great here. And modules like this can be developed by the agent itself at runtime. You don't need to do any changes to a server, restart it, or whatever. It can be developed completely on the front end. And the best part is that all the changes are scoped in this framework, meaning you can have a multi-user system and \[music\] users can develop inside their home directories completely new functionality without affecting others.

[11:55] Or you can do the same for user groups. If you want multiple users to share the same functionality, like an accounting department in a company, &gt;&gt; \[music\] &gt;&gt; you can develop something for them, put it to a group folder, and it will be shared across these users. They can have read access or write access. It's up to you how you configure it. This separation also allowed us to implement time travel. Every user folder or every group folder has a Git repository automatically created in it.

[12:22] &gt;&gt; \[music\] &gt;&gt; And I can travel back in time and undo any of my changes. Like, for example, here, somewhere here, I created the new space with the analog clock. I can re- travel back in time before that. And my analog clock is here, containing only the original widget.

[12:46] &gt;&gt; \[music\] &gt;&gt; If I go to the time travel and travel back even more, probably somewhere here, it should be gone entirely. \[music\] Back to present.

[13:06] And my workspace is as it was. \[music\] So, this way, you don't need to worry about breaking anything while developing the space agent itself. You can always fix it simply by traveling back in time or reverting individual changes in your file system. Or if something really breaks and the page doesn't even render, &gt;&gt; \[music\] &gt;&gt; there's also this admin mode which splits the screen in two.

[13:34] &gt;&gt; \[music\] &gt;&gt; This one is static. It is built into the firmware of Space Agent and this will allow you to browse the files, talk to the agent, and time travel even when the page itself completely breaks for you. One of the biggest benefits that come naturally from the fact that the agent runs in a browser is that you can run the agent in a browser. So, you don't need to install anything if you want to try Space Agent now. You can go to our repo and click the try live now button.

[14:04] &gt;&gt; \[music\] &gt;&gt; Or you can go directly to space-agent.ai. And here, in your browser, you can create a guest account with a single click, &gt;&gt; \[music\] &gt;&gt; log in with another click, and you are right in. No installation, no configuration except for &gt;&gt; \[music\] &gt;&gt; setting the API key for your LLM, or using the local inference if you have the machine machine that can do it, but that's it. \[snorts\] You're right in a working Space Agent instance.

[14:35] &gt;&gt; \[music\] &gt;&gt; This one is a demo site. These accounts are not permanent. They will be deleted in a few days if you stop using them. So, if you want to use Space Agent persistently and you want to make it your own, you can go back \[music\] to our GitHub repo and you can download it as a native application for macOS, Linux, and Windows.

[14:58] Or if you want to run it in a browser, you can host the back end yourself. There's a guide for it. There is a very thin back end layer in Node.js that only serves the files for the front end and manages user permissions and user accounts and low-level stuff like that. The actual framework and all \[music\] of its functionality runs on client side in the browser. \[music\] Obviously, this is just the beginning. We have very little idea what's actually possible with space agent. I believe \[music\] people will create wild things. If you create something interesting and you want to share, there is a button for it.

[15:35] It will allow you to download and upload a zip, but you can also share it &gt;&gt; \[music\] &gt;&gt; through our website by creating a share link. And you can copy this and share it with your friends, &gt;&gt; \[music\] &gt;&gt; and they can open it in a browser just like that in a sandboxed environment, so it's not in their application, it's not in their environment, so they don't need to worry about malicious code stealing their secrets. And they can get into the space just like that to test it. As always, thank you very much for your time and support. Please consider giving us a GitHub star and joining our community on Discord, school, subscribing on YouTube.

[16:11] Everything helps. Thank you very much. See you next time.

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=CNRHxEZ8yqs>). Transcript from yt-dlp (auto).
