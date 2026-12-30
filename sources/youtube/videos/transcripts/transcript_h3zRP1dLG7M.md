---
title: "Agent Zero 🤖 1st update"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2024-08-04
url: "https://www.youtube.com/watch?v=h3zRP1dLG7M"
language: en
caption_source: auto
method: yt-dlp
---

**Agent Zero 🤖 1st update**
(by Agent Zero — full transcript)

[00:03] hello everyone it's been a week so it's time for an update it has been a tremendous week for Agent Zero and I want to thank you all for your incredible support and interest in this project even the small channel with just a single video now has around a th subscribers and I've received dozens of comments and contributions on giup that help me push Agent Zero forward and I've also seen some incredible use cases on Discord that I had no idea were possible with the current version IU is here who was able to convince his agent to install and configure stable diffusion and use his GPU to generate actual images and he also made a short video about it I will link in the description we already have hundreds of smart people on the Discord server so if you get stuck and need help you want to share your creation or contribute to the framework make sure to join the Discord

[00:52] Channel and now for the updates I didn't have time to go through all the pr requests and issues on GitHub and definitely not all the messages on Discord but I try to merge or implement the most requested features and thanks again to all the contributors that made this possible number one the list of available model providers has been extended and the models library has been simplified as well as these examples in the main.py file right now you can choose your models from open AI open rubber open AI on Azure anthropic Google Gro as well as locally Ama or LM Studio the same goes for utility models and for embedding models you can choose from open Ai and locally AMA and hugging phase number two the framework now

[01:40] catches some of the most common errors and writes meaningful hints to them so for example when you forget to start your Docker desktop application and the connection to Docker fails you get a human readable hint along with the original message number three a bug has been fixed in the perplexity Search tool so now if you don't provide your API key for perplexity in the EnV file it will just skip the perplexity search number four the agent is now aware of his name in the system prompt so he knows his number and this is something you can use for example in the delegation section you can instruct your agent not to delegate his task any further if he crosses a certain threshold please keep in mind that this is still just my prompt and it's not

[02:27] really good you might want to write your own prompt for your agent number five the Json parser has been improved so now it can find the Json even if it's surrounded by other text like in this example and thanks to cheese chat from the Discord who wrote a detailed installation guide especially for Windows users I will be putting this file as the win installation guide to the docs folder of the project I will now push all the changes into the development and testing brand branches of the project and after a while of testing I will merge them into the main branch so if you want to try the latest version right now go ahead and clone the testing branch of the repository I would like to thank again to all the contributors to this project

[03:16] and if you want to help even more for the next major version I would like to improve the memory tool maybe using this mzero project I found on GitHub which seems very promising so if you want to give it a try try and implement it into the Agent Zero framework on your own please let me know how it went if you find this project interesting and you want to see more there is a video we made with David Andre that is over one hour long and goes into much more detail so make sure to check this one as well I will link the video in the description okay thank you all for watching this video thank you for your time and once again I would like to thank you for all of your support see you next time

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=h3zRP1dLG7M>). Transcript from yt-dlp (auto).
