---
title: "Agent Zero 🤖 2nd update - UI, knowledge, subfolders"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2024-09-01
url: "https://www.youtube.com/watch?v=7Voh-jWR1qw"
language: en
caption_source: auto
method: yt-dlp
---

**Agent Zero 🤖 2nd update - UI, knowledge, subfolders**
(by Agent Zero — full transcript)

[00:02] hello guys a new version of Agent Zero is being released so let's jump into the updates the biggest one being the new webui prototype so let's start there I tell my agent to create an ethereum address starting with three zeros and give me the key and the address first I will see this blue message box with the agent generating these instructions I can see he wants to use the code execution tool with a code and I can see his thoughts and I can still see the original Json the llm has generated if I want to now the next box is the agent using the code execution tool based on these instructions so I can see the python code for generating private keys and

[00:52] addresses from private keys until he finds one starting with three zeros and I can see the output from the code execution tool the agent then gets the output generates another message this time he wants to use the response tool to send response to me as his Superior and he sends me a message containing the ethereum address with three zeros and the private key as well and because the agent is still running in the background just like before I can see this output as well as well as the log being stored in the logs folder as before and the pausing and intervention still work so I can tell my agent

[01:39] analyze files in root folder and then I tell him to stop it the agent will receive my message stop what he was doing and reports back then I can tell him continue I can even pause and resume him at any time using this pause and resume button in the corner some core files in the project have changed for example the main.py file is gone it has been split into two run CLI pi and run UI Pi if you want to run your agent like before you can run the python run CLI pi and it will work just as before if you want to run the new UI you can run the python run UI pi

[02:31] it will start a flast server show you the address if you click on the address it will open the webui in your browser where you can interact with your agent the setup from main.py file has been moved into initialize of Pi file and this one works for both the CLI and UI version so if you want to change your model for chat embedding or configure any of the runtime parameters you can now do it in the initialized P file the next update is in the prompts directory now it has subfolders all the default prompts have been moved to a default sub

[03:18] folder and here in the initializer pi file you can select prompt sub folder you want to use for your agent so if you want to experiment with various prompt you can create as many C system subfolders as you want and just by copying or creating a file named exactly like one of the files in the default folder it will override that file and your agent will use the file from your custom folder instead of the default one so you don't have to copy all of the files you just have to copy the files you want to change and you make you your changes only in the custom sub folder save it tell your agent to use the custom sub folder in the initialize Pi file and you're good to

[04:08] go the vector database used by the memory tool has been changed from chroma to face to fix a bug when searching with a score threshold and to improve overall quality a new memory feature is the knowledge folder in the project directory where you can put your documents you want to import into the agent memory order automatically so if you want to have a persistent knowledge base you can put your files into the knowledge folder and they will be automatically imported into the agent when the vector DB starts right now text PDF CSV HTML Json and markdown files are supported but I suppose this list will grow in the future when I try it with my agent the

[04:54] first time the memory is initialized I get a message that one knowledge file has been found in the knowledge folder and that 89 documents have been split from that file and I asked my agent a question for something that is in the chemistry book I imported and he was able to get the answer for me and both the memory and the knowledge support subdirectories so if you want to experiment and you want to specify various subd directories to keep things organized you can do it in the initial the pi file for both the prompts memory and knowledge I would like the agent to have the option to choose the folder himself in the future so for example when one

[05:42] agent creates a subordinate agent he would be able to give him different folders to for example fit his role or whatever the developer sees fit for the next versions I would like to improve on the UI add more configurations to the panel on the left and and also add more options and features to the chat window itself and probably add speech to text and text to speech features as well so that the agent would be able to periodically report what is he working on with his voice he would be able to talk to your agent he would be able to answer back in the end when the task is done I would also like to improve on the memory features add more layers to it some managed automatically based on conversation history some managed manually by the agent like keys and

[06:32] passwords and I would like to replace the perplexity API in the knowledge tool with an open source alternative as always all the changes are being pushed through the development and testing Branch first before I merge them into the main branch so if you want to try these new features right away go ahead and try the testing branch of the GitHub repo to wrap it up I would like to say a big thanks to all the amazing people people in the community being formed around Agent Zero if you want to be a part of Agent Zero you can join our Discord server there's about a thousand people there already or you can join the newly created School Community both the links will be in the description below thank you and see you next time

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=7Voh-jWR1qw>). Transcript from yt-dlp (auto).
