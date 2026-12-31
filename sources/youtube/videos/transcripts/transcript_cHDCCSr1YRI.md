---
title: "Agent Zero 🤖 v0.8 Public Test"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2024-12-08
url: "https://www.youtube.com/watch?v=cHDCCSr1YRI"
language: en
caption_source: auto
method: yt-dlp
---

**Agent Zero 🤖 v0.8 Public Test**
(by Agent Zero — full transcript)

[00:03] hello Agent Zero version 0.8 has been in development for quite a while now and today it is being finally released for public testing there is a ton of new features in Agent Zero I will not go into much detail now I will make a separate video on it but some of the features you can see like the revamped UI with settings with file browser with attachments working text to speech and speech to text some of the new features are in background like the new context window management system or the new integrated web search engine but the biggest change this time is that Agent Zero now runs fully in Docker so you don't need to set up Agent Zero anymore using cond python installing requirements Etc Agent Zero will now run just from a single Docker image thanks to this Agent Zero is now

[00:55] very easy to deploy and run it runs in a unified environment so we can instruct the agent where to find stuff what it can and cannot do and it can leverage its knowledge of the system and it also allows me to pre-install complex software to come with Agent Zero out of the box working and tested in the following days and weeks I will create a series of videos about these new features about the docker image about how to run Agent Zero from the user's perspective how to run Agent Zero from developers perspective how to keep Agent Zero fully customizable as a framework while having the benefit of the docker image and the unified environment but in this video I would like to show you how to run the testing branch of Agent Zero right now so you

[01:45] can try it right away and perhaps help me with testing it the only thing you need installed on your machine is Docker I recommend going to doer. and downloading Docker desktop it has a simple user interface easy to navigate if you're familiar with the terminal version of Docker you can use that instead once Docker desktop is downloaded and installed the UI looks like this your list of images will be empty I already have some downloaded the first thing you want to do is create an account and login this will allow you to download Docker images from the Internet it's all for free then you can use the search bar to search for agent-- run and here you can see the Agent Zero run testing image and you can click on the Run button the

[02:37] first time it will take a while because it will have to download the image but then a dialogue window like this opens up if you're unfamiliar with how Docker works I recommend searching for some of the shorter videos on YouTube it's fairly easy the image you have downloaded acts as a blueprint for a virtual machine and now we create a container from that image which is one running instance of that virtual machine so you can specify a name for your container or leave it empty for random name you can map ports between your machine and the docker container the only Port we need to map is Port 80 because this is how you access the web UI this one

[03:27] so you can put zero here and Docker will will assign random port to you or if you prefer for example having 80 on your machine as well you can do so you can map your folders on your host machine to folders inside of the docker container for example AO is the folder inside the Linux system where the framework is located including chat history the agent memory the temporary file downloaded files working folder Etc so you can map this folder to a folder on your host machine if you want to have Agent Zero persistent if you want to delete the container and start another one but keep your files you can do it like this by selecting a folder on your

[04:15] machine here and putting the target folder in this case AO in the container path you don't need to do it then every container will have its own isolated environment it will be completely sandboxed and when you delete the container it will delete all the framework files as well and you can specify environment variables you can specify even API Keys here or login and password for the framework itself but you don't need to do it here I'll show you how to do it in the web UI instead so now you can click run this will switch me to the containers tab will show me the log of the container starting and now the

[05:04] container is started here I can see Port 55,000 has been assigned to the port 80 inside the docker container I can click this it will open the web UI for me so now the framework is running the green indicator shows that everything is connected the first thing I want to do is go into the settings and select my model for the main shot model utility model embedding model for now I will leave it all default to open AI GPD 40 mini I will just go to the API key section and provide my API key for open AI

[06:09] working if you don't use open AI you can select another provider from the list can specify your model name the temperature additional parameters context window size Etc provide another API key or no API key in case of full for example and you're to go if you encounter any problems that don't allow you to continue if your agent gets stuck if the API end point stops responding there's a nudge button here this will reset the running context of the agent and it will poke the agent into another action if this doesn't help you can use this restart button it will restart the

[06:57] python process inside the docker container and you can continue if you like this framework if you have any suggestions or if you find any bugs don't forget to join the Discord server or the school Community both links are in the description of this video If you a developer and you would like to contribute to this project feel free to contact us on Discord and you can join a handful of active contributors inside the death Channel as always big thanks to everyone interested in this project and stay tuned for more updates

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=cHDCCSr1YRI>). Transcript from yt-dlp (auto).
