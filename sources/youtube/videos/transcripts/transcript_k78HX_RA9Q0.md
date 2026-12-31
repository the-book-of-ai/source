---
title: "We Made Installing Agent Zero Even Easier"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2026-03-25
url: "https://www.youtube.com/watch?v=k78HX_RA9Q0"
language: en
caption_source: auto
method: yt-dlp
---

**We Made Installing Agent Zero Even Easier**
(by Agent Zero — full transcript)

[00:01] Now really anyone can install Agent Zero. We decided to once again make the process even simpler, so even if you're not technical, you can install it with a single command. And you don't have to know anything about Docker or have it pre-installed. This script will take care of everything for you. So just go to agent-zero.ai and you'll see in the first page there's already a command here for you to copy. So you just have to choose your platform. I have macOS/Linux or Windows or in Docker directly. I'm in macOS, so I'll just copy this version. And if you go to the terminal, you can just paste that and it will check if you have Docker. If it doesn't, it will download that for you and install it. Or if you're Windows, it will point you to the place where you can download it in the internet. Then you can run the command again. But then once it installs Docker for you, you'll be presented with this quick start option or manual. With the quick start option, it will pre-select

[00:48] the basic configuration, so you can just choose username and password for authentication. Or you can just ignore that and press enter to install without authentication. And it will pull the Agent Zero image from Docker install it for you and start the container. So let's wait a little bit here. This might take a couple minutes because it's a big image. Okay, then once once it's pulled, it will start the instance and wait for it to be running. And here we go, it detected that it's running, so we can click here to open in browser and this will bring us to the dashboard. All right, and here you can configure, you know, the rest of your API keys, etc.

[01:24] But you can also manage your instance with the same script, right? So let me close this. And if you use the same script again later, you will be presented with this option to manage existing instances. We didn't see that before because it wasn't installed in this machine, but now that we have a running container, it's detected and we can use the same script, you know, to manage the instance, restart, stop, delete, or open in browser. So if you forget the port that it's running on or want to delete the container, you can use the same script to manage the running instances. So let's test deleting this one. You have to confirm.

[01:59] I'll press yes and here we go. We don't have any running instance anymore. And by the way, you still have the option to do the manual configuration, so if you choose manual, you'll just be guided through a wizard to choose the version, instance name, then where to persist the user data in Agent Zero, you can choose a different directory where to save your data, and then choose the ports, and the same thing for authentication. You can leave empty for no authentication, but just a heads up, if you're running it on a VPS, you need to set up authentication to be able to access it. So yeah, this is just a quick update on how we made it even easier to install Agent Zero.

[02:36] Thanks for watching.

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=k78HX_RA9Q0>). Transcript from yt-dlp (auto).
