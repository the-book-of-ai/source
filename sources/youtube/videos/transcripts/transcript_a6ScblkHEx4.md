---
title: "Agent Zero Now Works Where YOU Work: CLI Connector"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2026-04-16
url: "https://www.youtube.com/watch?v=a6ScblkHEx4"
language: en
caption_source: auto
method: yt-dlp
---

**Agent Zero Now Works Where YOU Work: CLI Connector**
(by Agent Zero — full transcript)

[00:02] If you ever wanted to run Agent Zero on your terminal, today is your lucky day because just like every week, Agent Zero got a lot of updates and in the latest version, you now have access to the AO CLI connector. So, there's a new built-in plugin with version 1.9, which enables external connectors to connect to your Agent Zero instance. And the first one that the team released is the CLI connector. So, make sure you update to version 1.9 and let's test this out together. So, of course, you'll need a running Agent Zero instance somewhere, either in your machine or on the VPS.

[00:30] And this big advantage of the CLI connector, it acts like a bridge between any hosted instances of Agent Zero that you might have on a VPS or on Hetzner or anywhere else and your local environment. So, it gives that hosted Agent Zero instance tools to read and edit files in the current working directory where you're running the CLI connector. This means you can edit files outside of the volume that you mounted into Docker or even in a different computer, in a different machine. And to install it, it's as easy as installing Agent Zero. There's an installation script in the homepage of the Agent Zero website. So, you can go to agent-zero.ai and scroll down a little bit. And here you'll find the commands to install it.

[01:11] So, of course, you need a running Agent Zero instance and as it says here, it needs to be on version 1.9 or newer. So, leave in the description the videos where I show you how to install Agent Zero and how to update it from Agent Zero itself if you already have another version running. But you can choose here between Mac OS, Linux or Windows. I'm on Mac, so I'll just copy this first command and paste it in my terminal. So, here in the terminal, I can just paste it and you'll see how quick and easy this is. It'll just install the dependencies and boom, it's done. The It \[clears throat\] really can't get easier than that. No questions asked, no anything. Just paste the command and you got the CLI connector installed. And now we can already use it by just typing AO in any folder. So, So, first I'm going to go to a specific folder, so I'll go to work workspace. Here I have these folders and files and I can type AO and

[02:01] we're already in the CLI connector and it will search for running Agent Zero instances in your machine first. So, if you have Docker running, it will try to find the running Agent Zero instances so you can easily connect. But you can also add in the URL manually here and that's what I'm going to do because I want to connect to my VPS. So, I'll just type in the address and hit enter. And if authentication is enabled, which is the case for any VPS hosted Agent Zero instance, it will prompt you to log in. And you have the option to remember this host or not. So, this will save your credentials to the local machine so it auto logins in the next run. So, if you're using someone else's computer, you can log in without saving the password and still use it. But I'm on my own machine, so I'll just remember the host and hit login. And here we go, we're on Agent Zero in the terminal.

[02:47] And here I can type things like, "Tell me what you see in my current working directory." And you'll see that even though we're on the terminal, we have, you know, this nice UI and the streaming working as expected and it's able to see my local workspace using the file reading and editing tools that bridge the connection in between the VPS and my machine. And again, this is scoped to the directory where you ran the AO command in. So, you can give limited access to your local environment without having to mount extra directories or to copy the files over. And the most exciting part for me is being able to use it in the terminal, right? This is a very nice UI. You can see we have slash commands and if you just type slash, you have slash project to select the project or edit the the current project

[03:35] instructions. We have chats to switch to a different chats. We have new to start a new conversation. We have the compact command, so So, all of those are built-in commands and we have some useful functionality here as well in the F keys. So, we have the nudge on F7. We can easily open the other chats with F6 and see, you know, the previous conversations. We can toggle read-only mode. We can toggle the code execution.

[04:00] So, enable it to, you know, run commands on your machine or not. We can clear it with F5. And I just encourage you to test it out for yourself and and keep in mind that it's getting updated as fast as Agent Zero itself. So, the CLI can be updated in a separate schedule than Agent Zero since they are separate repositories. So, this just got a recent update after it was released even though we're still in the same Agent Zero version 1.9. So, yeah, this is how you install and use the Agent Zero CLI and this opens up the door for many other connections. So, this is basically a new websocket configuration that we can use for connectors in general. So, this allows you to build custom UI apps that connect directly to a remote Agent Zero instance or things of that sort. So, I'll just tell it to create a file thanking everyone for watching the video in the current folder to see if it's

[04:48] able to create a file here and let's watch it stream its response. You can see the thinking tokens are indicated here. There's the score animation and you can see the tool calls as well. You can even expand them to see the details. Oops, it couldn't create the file because it's in read-only mode. So, we just tested that feature as well. So, let me set read and write. So, I'll just tell it I updated its permissions and ask it to create the file again.

[05:11] Okay, so now the file was created successfully. So, let's look at the file. Let me just cat thank you. So, yeah, here's the file that it created on my machine. This is still blowing my mind. This is very cool and this is something that I've been wanting to use for a long time. So, I'm very happy with this release and I hope you were as excited as I am. And as always, thanks for watching and I'll see you in the next video. Bye-bye.

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=a6ScblkHEx4>). Transcript from yt-dlp (auto).
