---
video_id: "j04HOCQgRrA"
title: "Can You Prove What Data Your AI Is Using?"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-12-01
url: "https://www.youtube.com/watch?v=j04HOCQgRrA"
duration: "PT10M36S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] Can you prove what data your AI is using? Well, we'll try this. Ask an AI chatbot a question and responds. Follow up with hey, where'd you get that info from? Now sometimes it will point to a source, but how do we know, with all of the weights in the model, and all of the training data is exposed to? But that cited source was really responsible for the answer? Well, actually, it's really easy in this case. That handbook is an hallucination, it doesn't exist.

[00:31] But, but to answer questions like this, we need to know how data gets into an AI model. So let's take a look at that. So here, in this box, is a large language model. And this large language model has in response to our prompt come up with an answer, maybe about cookies. Now where did said answer come from?

[01:01] Well, let's take a look at 4 potential sources, and the first of those sources. This one is the pre-training corpus. This is stuff baked into the model. Baked like, uh, like your cookie dough recipe should be apparently. Now, the model provider trains a model on an enormous amount of text. That's where the model picks up language and general knowledge.

[01:29] Now, another way that it gets information is through fine tuning, so a fine tuning dataset. That's where a pre-trained model is, then trained some more on an organization's own data. So it picks up their terminology or that organization style, based on things like a company's internal documents. So those are two ways, but there are others. The third is retrieval. This is RAG, retrieval augmented generation.

[02:00] Now here, documents get split into small pieces called chunks, and each chunk is turned into an embedding, which is just a long list of numbers that represent what the chunk means. And those embeddings go into a vector database. So when somebody asks a question, the system searches for the chunks, most like the question and pastes them in to an area called the context window, and that context window that gets sent to the large language model.

[02:31] Now I mention all this because we're going to be coming back to chunks in a moment. And then, the last one I'll cover is, well, just the, the prompt itself from the user, whatever the user types in, the model has to work with that. Plus anything the model fetches through tool calls. Those are also going to get put into the context window. Maybe, for example, looking up a customer account through an API.

[02:58] So that's 4 sources, where the model can get information. But how do we know which ones we used in the answer that was generated here. Well it's somewhat straightforward with these two, with retrieval and then with the prompt, because the context window stores everything the model gets to see for a given request. And while the inner workings of an LLM, there's still something of a black box.

[03:29] We can assume with some confidence that if we get an answer back here, that lines up with something that was sitting here in the context window, say it quotes a figure from one of the RAG retrieved chunks. Then there's a pretty good chance so that's where it came from. Now the fine tuning dataset, this guy. This is a bit harder to attribute, because as the fine tuning training process runs, it just nudges the model's weights, which is billions of numbers, just a tiny bit at a time.

[04:02] So an answer might well sound like something that came from fine tuning data, but there's no pointing at one training record and saying, yep, that's where it came from. But what this can show is really something a little bit less granular, which is per dataset, as in the model version that was used. So we could say that we trained on model version 3, v3 here, we were tuned on this particular dataset, and we did it on this particular date.

[04:39] So we can say the data that was used, but that's about the best we can do. Now the pre-training corpus, I think that's maybe the hardest of all of them, because it isn't even an organization's data. It belongs to the model provider. So the only evidence available is whatever the provider chooses to publish. So we can take a look at the provider documentation, so things like the model card describing what went into the training.

[05:07] Dor many modern providers, the specification of the training data sources can be rather vague. So proving what data and AI used, it really comes down to five things, visibility, lineage, residency, evidence, and then trust. And to show how they fit together, let's consider one chunk. Remember I talked about chunks just now.

[05:35] This is a chunk from a vector database with some data in it. Let's call it chunk number 17. Now it's a little piece of a larger document. In this case, it's the case notes from a customer's refund request. So let's take a look at some of the things we can put into this chunk. And we're going to start with visibility. Now visibility means scanning the data sources, finding the the sensitive stuff, and then giving that stuff a label.

[06:13] So we are going to store in here a label. Now chunk 17, turns out it's got a customer's email address in it. So this label is going to be put in as personal data. So we know that there is in this chunk some personal data about somebody. And that label is going to need to stay with the chunk.

[06:38] The chunk may have been cut out of a bigger document and turned into an embedding, but it's still holding a customer's personal data, so we need to treat it that way. And the scanning that finds the stuff, these labels, it uses things like pattern matching and machine learning classifiers to find things like sensitive email addresses and account numbers. Okay, so that's visibility. Next is lineage.

[07:03] Now this is the record of where a piece of data came from. Lineage can easily get lost when documents get chunked and embedded. So chunk 17 is automatically tagged with its source where the information actually came from, which is, it turns out for chunk 17, the sourced all came from a series of case notes that were provided by the customer, and it also contains the version of that.

[07:37] So let's say this is version 1, because things like case notes can be updated, so there might be a version 2 and a version 3 and so forth. And it would matter which version of those case notes the AI used, so we want to store that in the chunk as well. All right. Next up is residency. Now plenty of regulations say certain data must stay in a particular country or a particular region.

[08:04] This chunk here, chunk 17, we're also going to record the region. And the region in this case happened to be the EU. And what happens when chunk 17 gets used by something. Well that's evidence, as in there will be an evidence record which is populated when the model answers a question. Now the evidence record might hold a trace ID for the request. So we're going to store the trace ID here.

[08:40] It might also include the, the model version that was used as well. And it would also include any of the chunks that were used in the context window. So for example, it would point to chunk 17. So that's evidence that just leaves one more on my list, which is trust. Now I think trust comes down to two directions of trust. There is kind of a a backwards direction of trust, which is to say that you take an answer and then you find its evidence record, this guy here, and you kind of follow it back to the source, which in this case is following it back to chunk 17.

[09:27] So we started with the answer and we move backwards. The other way to look at this is to go forward. So take one particular customer piece of data, and then find every chunk and every request that used it. So coming back to the original question, can you prove what data your AI is using? Well, look, large language models are massive probabilistic machines, and it is never entirely clear exactly what data is responsible for generating a given answer from an AI model, but we can be responsible for how that information is propagated to an AI.

[10:08] So if we know what data we have passed along to an AI, and if we've kept track of that data in evidence, well, that's a significant step up from a chatbot response citing a cookie dough handbook that doesn't exist.
