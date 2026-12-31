---
video_id: "TDVSP1ragTA"
title: "What Drives AI Costs? From Model Size to AI Agents"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-12-24
url: "https://www.youtube.com/watch?v=TDVSP1ragTA"
duration: "PT10M29S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] What actually drives the cost of AI? Well, that's a pretty easy one, right? It all comes down to one question. How big is the model? The bigger the model, the more parameters it has. Therefore, the more it costs to train that model and the more it costs to run that model. So yeah, model size... that's important. But it is just one input among many.

[00:23] Two teams can run the same model and end up with some pretty different costs. So, what else drives the cost of an AI system? Well, I think to answer that, it's helpful to split AI cost into a couple of sides. So, we can consider costs as they relate to build. And we can consider costs as they relate to run. And on each side I've got what I'm gonna call cost drivers here that relate to how much these things contribute to the cost.

[01:00] So build. Well, the one big cost driver for build that has to be model training. What it takes to build or adapt a model. That's all the stuff that's done up front and also done again every time the model is fine tuned or every time it's retrained. Now run, on the other hand, this is serving answers once the system is live.

[01:31] So running the AI model. And the biggest thing about that that would come to mind is just inference, the cost of actually running the model itself. It's a recurring cast. It grows with usage. The more the model is used, the more it's going to cost. But I think we could argue that inference is not the only cost driver for run. We also can consider the cost driver of latency.

[01:59] That is how fast a given answer actually needs to arrive. Faster answers mean more capacity held in a ready state. And while that capacity costs money, whether it's actually been used or not. And also, we should consider the impact of traffic as a cost driver as well, how much demand there is and how variable that demand is. If we're looking at capacity that's sized for a big peak that might sit largely unused overnight, and that's a cost.

[02:30] And then I think there are two cost drivers we can add to this that apply to both build and to run. One of those is data. This really applies to both. So this is preparing and storing and moving all the data the model depends on. And then the other one would be infrastructure. So where and how the system runs either in the cloud or on-premise.

[03:00] So model size impacts a lot of these costs, a lot of these cost drivers. But model size alone isn't really the full story. So those are the cost drivers, but they don't all carry the same weight because much depends on another factor. And that factor relates to workload. So let's organize these cost drivers by workload type.

[03:27] And first of all let's talk about the idea of real time chat. So we're just talking about an AI chatbot where you type a question, you send it to an AI model and then you get a response back. Now, like every workload, this runs very much on inference and that's where model size really factors in, because a big frontier model in chat costs a lot more per call than a small open weights model.

[03:58] But on top of that, real time chat also depends upon latency and it depends upon traffic. A small model typically responds a lot faster than a big one. So picking a smaller model is one way to keep latency down. Throwing more hardware at a chatbot that can help with the traffic spike, but that's gonna cost money as well. Now, chatbot workloads are real time, where a user is literally waiting on a response, but what about another type of workload?

[04:32] And that is a batch workload. So say tagging all of the days support tickets in an overnight batch job. Well, given it's an overnight unattended task, we don't care so much about latency here, but we do still care about the total amount of inference given the sheer volume of work. And because batch work can wait for spare capacity, it can run on cheaper infrastructure.

[05:01] So infrastructure is another consideration because we can use different infrastructure than we would need for real time. Now I do see my producer giving me the eye over here, and I suspect that's because we got this many minutes into an AI video without mentioning agents. So what about agents? Well, agents have their own cost drivers as well. Agents rely on inference just like the others.

[05:29] The model size makes a big difference. Now, in a batch job, each ticket gets one call to the model. But an agent, lets say an agent to sort out a single refund. Well, it might plan and then look up the order and check the policy and draft a reply and then verify it. Because it's acting autonomously, it's working through steps to meet a goal. So that gives us inference for each one of those steps like maybe five of them just for one task and all of that looking stuff up and all of that checking that pulls very much from data as well.

[06:06] In fact, one model provider reported that agents use about four times the tokens of a chat interaction and multi-agent systems about 15 times. So the type of workload changes which drivers are the most important and it also changes how we should measure cost. Now models are typically priced by cost per token. So we can think how much does it cost to generate a particular token through an AI model.

[06:38] But a model that's cheaper per token, it can still end up costing more per task, like a reasoning model might write many times more tokens to get to the same answer. Or take our agent over here with its five different calls, so it pays to look a little bit beyond dollars per token, and instead consider the cost per task of actually getting to a completed task state.

[07:08] What does it cost to get to a finished job? All right. So we've talked about cost drivers and how they vary by workload. But some of the biggest costs of an AI system they come from elsewhere as well. Specifically, they come from outside of the model. Now, what costs come from outside? Well, one of them is just people It means the engineers who build the system and folks who evaluate its output. And folks that handle governance.

[07:37] And there's also the outside cost just of tools and tool calling. As an AI system uses tools... that's everything from vector databases through to monitoring, and they all have costs associated with them as well. Now, when everything we've talked about is all kind of added together, that gives us a big number. The big number is AI spend in total or total spend.

[08:04] Now the total cost of an AI system. Where does that money actually go? Well, it's split across multiple teams. So for example some of that cost it comes from the engineering So engineering like the infrastructure side, are gonna see things like GPU usage and latency and traffic. Those all will be charged to that area.

[08:32] There's also the, just the AI team itself that's working on the models. They can see what models get called and how many tokens they use. That contributes to total spend. And of course there is also the finance team as well. They'll see the invoices, stuff like the cloud bill or the model bill and all of these tool subscriptions. Now each team has a piece of the picture.

[08:56] So how do we connect all of these pieces together? Well, it all comes back to something I mentioned earlier. And that is this comes back to cost per task. Take one task like a refund, and then just trace it back to all of the things at the task used. That could include things like the inference cost of running the models.

[09:23] That could include the cost of all of the data calls and all the data that was pulled from and of course, the infrastructure that the model ran on And together, that all gives us something called "AI unit economics". And once every workload gets measured per task, then chat workloads, batch workloads and agent workloads, they can all be compared on the same basis. So what actually drives the cost of AI?

[09:53] Yeah, model size for sure, but also the workload. Whether the cost comes from latency or traffic or just a whole lot of inference and a bunch of stuff from outside of the model as well. All right. Which cost driver do you think gets the most overlooked and which is the most important to you? Let me know in the comments.
