---
title: "Tuxee - the most convenient Linux for servers and agents."
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2026-11-02
url: "https://www.youtube.com/watch?v=RdexB39ISjg"
language: en
caption_source: auto
method: yt-dlp
---

**Tuxee - the most convenient Linux for servers and agents.**
(by Agent Zero — full transcript)

[00:02] Welcome back. I have a great release today, big productivity improvement. I'm sure you'll love it, so let's get right into it. This is Taxi. And in a nutshell, Taxi is a lightweight Linux built to make access to your servers and AI agents as convenient as possible. You access it from your browser and it allows you to have persistent terminals, to drag and drop files directly into your agents, have desktops, full GUI apps, even though the Linux inside is still headless and minimal. It is not a new Linux distribution. Actually, you can install the Taxi interface into your existing Linux, but I would recommend using our Taxi Docker image. It's Debian slim under the hood, so you get all the software repositories and security updates and it's got the bare minimum inside, no bloat. The compressed Docker image is

[00:49] just about 60 mags. The whole thing is written in Go. It's very performant, easy on the RAM, it boots lightning fast, and I've never seen it crash, ever. So, here we are on the login. I use a real Linux user, no separate user accounting. There's plenty of languages to choose from out of the box, and I'm in. If you like what I built, please consider clicking the star on GitHub. It helps more than you might think. Link is in the description. Thank you.

[01:17] The basic idea of Taxi is you only need file managers and terminals. File managers for convenience, and terminals for everything else. Here you can easily work with files. You can drag them from your computer, you can drag them around, drop them into terminals. You can also drop files from your computer directly to the terminal, so it's immediately accessible by your agent.

[01:43] You can also paste screenshots from your clipboard directly into your agents. Those get uploaded into the uploads folder first, and then the path is pasted into the terminal. So, it works across the board, no matter what the terminal app or agent is. The terminals in Taxi persistent. I can log off or even restart taxi like during an update and when I log back in, all my terminals, GUI apps are exactly as I left them.

[02:11] Other cool features of terminals in taxi are that you can turn into a text mode which takes a snapshot of the terminal and shows it in selectable and copyable text even though the original program does not support selecting and copying with your mouse. You can open a front-end prompt field with its own persistent history and size and you can type much more comfortably here before sending or inserting the text into the terminal.

[02:40] And terminals also have what I call a postmortem state. Let me run a few commands here real quick. Postmortem means that if the terminal dies for whatever reason like a full server restart or process kill, it enters a postmortem state where you cannot interact with it anymore, but you can still see the history including snapshots of full-screen applications.

[03:08] So, you can select the text and copy from here. You can see yesterday's results, etc. Every lost or even normally closed terminal goes into the retained terminals where you can bring it back and take a look if you need. There is not much more to say about files. It's got all the features you would expect. It's got all the editors with syntax highlight, large file support. It's got all the viewers and players. It's all there.

[03:35] It's all organized using desktops. On a desktop, a window automatically snaps to this grid so you can have them in various positions and sizes. You can also use the automatic layouts which will organize the desktop for you putting priority on either terminals or files and you can have many desktops for different purposes.

[03:58] You can rename them. You can set their default directories for terminals and file browsers. And you can navigate your desktops and windows just by using your keyboard. Now, the GUI apps, Tuxy supports full GUI apps, even though the Linux is still technically headless, it does not need a full desktop environment as this is handled by the front end. You can see here I am running I have Chromium, I have Brave browser, and it's surprisingly smooth, including the audio. You can really watch videos on this. And you could even run games on this one to a degree, but yeah, it works.

[04:39] The audio video stream will start automatically when a program requests a display, so any GUI program launched from the terminal will automatically open in a GUI tab, and you can even have multiple programs or windows running from a single terminal like I do here. And the great benefit here is that as these GUI apps run locally on the Linux, I have access to the local network and ports. So, I can access local web services without opening ports, exposing to the internet, and securing them.

[05:14] Here, I have Codex built this demo page for me that is running on the localhost 8080, and I have immediate access to it with all the Chrome tools. And some other nice stuff we have here, the resource monitor with a process manager. This runs on the front end using a shortcut to the system where you can easily kill processes if your back end terminals become unresponsive. Then you can customize the name and color marker of the system, which is applied to the browser tab and the top bar of the page, so I can immediately see what system I am in right now. You can customize the terminal appearance, you can customize keyboard shortcuts.

[05:57] There's light mode here, including terminals. And Tuxy is very easy to update when a new version comes out, and it's very fast. You don't lose any terminals. It's done within seconds. My personal tips for running Taxi, put Taxi on a VPS in the cloud and install Spinal. Link is in the description. So, you can message your agents over Telegram and WhatsApp while you're on the go. I also install one instance on my own computer using Docker, and I just give it access to my project's directory. This way, I can have agents running locally without polluting my computer. And it's also very useful giving your agent a separate Docker socket to work with so that they can deploy their own containers and test the apps you're developing in their own environments and clean up after themselves. Okay, that's it for today.

[06:43] Thank you very much for your time. I hope you enjoy Taxi as much as I do. Please consider liking and subscribing. This helps, and see you next time.

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=RdexB39ISjg>). Transcript from yt-dlp (auto).
