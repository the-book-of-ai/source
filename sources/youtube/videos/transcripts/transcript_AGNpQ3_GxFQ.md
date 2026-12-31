---
title: "Agent Zero v0.8.3.1 🤖 Auto Embedding"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2025-05-07
url: "https://www.youtube.com/watch?v=AGNpQ3_GxFQ"
language: en
caption_source: auto
method: yt-dlp
---

**Agent Zero v0.8.3.1 🤖 Auto Embedding**
(by Agent Zero — full transcript)

[00:03] Welcome back. Agent Zero has received another update. This time it's the automatic embedding which should make it easier for new users to on board and start using AgentZero. Agent Zero is completely free and open source. You can visit the official web agent-.ai to learn more about the project and its features. And you can also join our community on one of our socials. A lot of new users had trouble setting up the embedding model mostly because not all model providers provide embedding models. For example, Anthropic or Grock, they only provide chat models.

[00:35] So, if you wanted to run a zero for free using Grock, you still had to find yourself an embedding model to use. But what exactly is an embedding model? Most new users don't even know why they need embedding model. So this is the model responsible for managing the memory of agent zero in a nutshell. It is the model capable of converting text into vectors and storing them in a vector database which is then used to search memories and solutions. So without this model agent zero will not be able to use its memory.

[01:11] It will actually not be able to operate at all because it's dependent on its memory. Previously the embedding model just like other models when you first run agent zero was preset to open AAI service. Now it has been changed to running locally inside the docker container. It is using all mini LML 6 model from hugging phase. This is pre-installed in the docker container.

[01:35] So new users don't have to change anything here and the model works out of the box. The model is small enough to run on CPU and the quality is good enough to manage agent zero's memory. So this should make it easier for new users to just pop in and start using agent zero without any additional config. For example, if you want to change the chat model utility model to some free alternative like open router or grock, you can change these models and not worry about the embedding model.

[02:08] Also another update added in this version is that when you change the embedding model on the fly, it will automatically reindex the vector database. The thing about embedding models is that once you embed the data, only the embedding model can then be used to search the data. So previously, if you were to change the embedding model, you would have to delete your memory database and start building it all over again. Now, the system will reindex it automatically for you. As a little example, I can tell the agent that my dog's name is Jack. The agent used the memory tool to save the information. And

[02:57] now let's change the embedding model to open AI. Let's start a new chat and ask the Yeah. And we can see the utility messages that the vector database has been reindexed and a memory about my dog has been

[03:43] found in the database. So you still have the option to choose any embedding model you need. If your use case is specific, if your knowledge database is very large and you need high precision search, you can find a large embedding model that will better suit your needs. But the default one running locally should now be more than capable for all basic use cases with agent zero. As always, thanks for watching.

[04:14] Don't forget to subscribe and follow our socials so you don't miss any future updates. And see you next time.

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=AGNpQ3_GxFQ>). Transcript from yt-dlp (auto).
