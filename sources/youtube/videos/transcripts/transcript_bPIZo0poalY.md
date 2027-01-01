---
title: "Agent Zero v0.8.3 🤖 The Scheduler!"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2025-05-04
url: "https://www.youtube.com/watch?v=bPIZo0poalY"
language: en
caption_source: auto
method: yt-dlp
---

**Agent Zero v0.8.3 🤖 The Scheduler!**
(by Agent Zero — full transcript)

[00:02] Welcome back. Just a few minutes ago, AgentZero has received another major update. This time, it's the long awaited. Agent Zero is completely free and open source. If you want to learn more, visit the official web, agent-zero.ai. You can find links to all the social networks so you can join our community and you can learn more about the project and its features. We are also in a process of rolling out the community platform which will utilize AOT token for community features such as proposals and voting. So stay tuned for more updates here. So let me explain what the scheduleuler is. Up until this version, Agent Zero only reacts to user messages.

[00:43] So unless you send a message to agent zero, Agent Zero just sits and waits and does nothing unless it already has some task in process. And while this is perfectly fine for day-to-day tasks like this, it it lacks the sense of time and the ability to plan and execute in the future, which might be very important, for example, the hacking edition for CIS admins.

[01:11] Maybe you want to run some diagnostics on on your system on a regular basis. Or maybe you want Agent Zero to download the news in the morning for you or prepare a report in the morning. Or maybe you want to connect it to some smart devices in your house and let it operate on daily basis. So this is where theuler comes in play and let me show you its powers. There are two ways to schedule tasks for agent zero. One of them is manually in settings in taskuler. There is a table of existing tasks. Can create your task and here you have all the settings for the task. I will go into more detail later but here

[02:00] you can specify the system prompt and the message name the task. Specify the schedule or specific dates and times where you want your tasks to run the status. You can save it and run it. But of course, another way is to let the agent do that for you. So for example, I can tell agent zero schedule and two minute task to check RAM and save to a file.

[02:42] And the agent has a dedicated set of tools to operate the job system. So here the agent will schedule a chron job that will run every two minutes with a prompt check the current drive usage and save it to a file. And I should already be able to see the task in the task list here and also in the task table here.

[03:07] And right now the status is idle because it's waiting for its time to run. So let's give it a minute or two to hit the chrome point. And scheduled or running tasks, they behave just like normal chats. Right now it's empty because the task hasn't started yet, but we will see in a minute when the first message arrives and the agent starts working on a task.

[03:32] Tasks can be created in their own dedicated chats like this one. Or the agent has the option to schedule a task inside his own thread. So if it's something simple like do something in 2 minutes from now, the agent can actually schedule the task inside its own chat. It will be prompted in two minutes and it will continue in its chat. It doesn't need to dedicate it to its own thread.

[04:06] Okay, now the task has started. It got the initial message from the original agent and it starts working on it. So it created a RAM usage file. Let's see. And now the task is complete. It's back to idle and it will wait another two minutes. Then it will get the same message again as a new user message and this will restart the task. The agent has a full tool set to manipulate uh these tasks. So it should be able to do any adjustments you ask

[04:54] for. It can see the list of tasks. It can delete them, modify them. Just keep in mind here that theuler is a bit more complex tool than the others maybe. So maybe some smaller models will have problem managing tasks. I tested with the GPT models and claw models. They all work fine, but it will depend on the size of your model.

[05:21] And here I can see that my original checker task has already run multiple times. So I should have multiple records in the file already. to kill the task. I can do it from here or I can clear the chat if I want to just clear the contents or I can also do it from the settings. This was a very simple use case that didn't really require AI. But since agent zero can browse the web, execute any code and write its own software and react to random events, you get the idea. You can use it for whatever you need. There are three types of tasks.

[06:10] The one I showed you was Chrome. So if you want something run like every second hour or every day in the morning, Chrome is perfect for that. You can set the schedule here or just explain to your agent. He will set it up for you. This runs periodically on every instance of of the Chrome pattern. If you want something a bit more irregular, you can choose planned and you can specify your own dates and times, but this will not have the periodicity. The third one is manual.

[06:48] Manual tasks are only let's say prepared. They are not executed automatically. So you can set up a task for your agent and you can tell your agent to run the task based on its name or ID of the task or it can be run with an API endpoint externally using the token. Uh this can come in handy when you want to start the task ad hoc from for example another periodic task. So you can schedule a chrome task that will in some cases trigger this task. For every task you can specify system instructions for the agent giving it some background. The user message that is the actual job description what the agent should do when the task wakes

[07:37] up. And you can also add attachments. It is easier to tell the agent to schedule a job with attachments for you rather than copying the URLs here. As always with agent zero, the whole system is optimized for the agent. The agent knows really well its environment in the Linux. It knows its tools, how the scheduleuler works. So just talk to your agent instead of clicking around in the UI. It will save you a lot of time.

[08:07] Uh if you want to see the the planned job, I can tell the agent like tell me a joke in five minutes and it should be able to schedule a planned task in 5 minutes from now. 11:45 and it actually scheduled it in its dedicated context. I think in this case it wasn't entirely necessary. It could just set the dedicated context to false and it would receive the message in this thread. But for the result, it doesn't really matter. And we can see the details of

[08:58] the job here. So the upcoming is 11:45. It has never run before. This is the time it was created. And these are the details. And of course, I can also edit them or I can make the task start right away.

[09:28] For some reason, all the AIM models repeat the same joke. Okay, so this is theuler. It was one of the few core features missing to move the project to its next major version. Other updates coming are MCP support and a new rag tool. So, if you don't want to miss these updates, subscribe to this channel, join our community. You can see the web or the GitHub for more information. Join our Discord and thank you for your time.

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=bPIZo0poalY>). Transcript from yt-dlp (auto).
