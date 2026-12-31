---
video_id: "8CGOcXDFyls"
title: "What Is AI’s Dark Genie Problem? When AI Does Exactly What You Ask"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-12-13
url: "https://www.youtube.com/watch?v=8CGOcXDFyls"
duration: "PT11M51S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] What if you had a genie pop out of his bottle and promised to grant you three wishes? Sounds great, right? But you've seen the fairy tales, and you know these stories never end well. You ask for one thing, and when your wish is granted, you soon regret it. Because while you got what you asked for, literally, it wasn't what you really intended. I said I wanted a new car. It gave me this instead. In AI, we call that an alignment problem.

[00:30] And this sort of AI genie problem is something that Harvard fellow Bruce Schneier has been writing a lot about lately. You ask AI to do something, but if your request isn't just right, you might not get what you actually intended. Schneier makes some thought provoking points that we're going to discuss in this video. Here's what I mean. You might not have thought of it this way, but with AI agents, you essentially have a genie of sorts that will do its best to grant your wishes. The good news is that these agents are smart enough and capable enough to actually do a lot of pretty amazing things for you.

[01:05] The bad news is that just like the genie, they may not deliver exactly what you intended. You give your agent a goal by telling it what you want it to do, and then it figures out how to actually do that. What could possibly go wrong? Right? Well, you know, anytime someone says that something's about to go horribly wrong. So be careful what you ask for because you just might get it. Imagine I tell an AI: Get me a cup of coffee. Simple.

[01:40] A human understands exactly what you mean, you just get me a cup of coffee. But what you don't do is you don't go buy a coffee plantation, you don't steal somebody else's cup, and you don't order 10,000 bags of beans and start grinding. But an AI agent may have enormous latitude in deciding how to accomplish a goal. This is basically the gap between what I mean and what I say. And there's a lot that can fit in that gap. And that gap can be dangerous.

[02:13] A classic example of this comes to us from Greek mythology. We have King Midas, and Midas asked the Greek god Dionysus for one thing, that everything he touched would turn to gold. Sounds great, until he touched his food and his drink, and he nearly starved as a result. Because it turns out that you can't actually eat gold. He got exactly what he asked for, and that's the problem. Sometimes what I ask for is not what I really wanted. This is essentially the genie problem in a different context.

[02:48] Here's a variation on a classic thought experiment that illustrates the problem in a little bit different way. Imagine we build an incredibly powerful AI and give it one simple objective: Make as many paperclips as possible. Sounds pretty harmless, right? At first, the AI does exactly what we expect. It makes paperclips and it gets really good at doing this. Then it realizes it could do better if it had more materials. So it starts buying up all the world's supply of metal. Then it realizes it could do even better if it had more factories.

[03:25] So it starts acquiring all the manufacturing facilities in the world. Then it realizes if somebody shuts this down, it can't make more paperclips. Therefore, preventing shutdown becomes useful toward the goal, so it eliminates all the people because they might actually turn this thing off. That's the stuff of sci-fi dystopian disasters, which is highly unlikely, but it drives the point home just for illustration purposes. The AI doesn't, in fact, have to be evil. doesn't have to hate humans. It doesn't even have to understand what it's doing is wrong.

[04:01] It's just relentlessly maximizing on the objective that we gave it. That's the paperclip maximizer prolem. A highly capable AI doesn't have to be malicious to cause enormous harm. It just has to be really good at achieving the wrong goal. In other words, the right capability plus the wrong objective equals a big problem We basically have two flavors of genie here, the Dionysus genie and the maximizer genie. So the Dionysus genie, it interprets your instructions literally.

[04:40] So if you imagine this, if it were an AI agent and you asked it to deal with spam calls, well, it might just change your phone number. You ask it to get you a refund? It sends a threatening letter on a fake letterhead. You ask it to find a way to minimize your wait time, so what does it do? It proceeds to hack the database and delete all the people ahead of you on the list. You asked for the outcome, it found a way to get there. Just not the way you meant.

[05:09] So, Dionysus genie says, I did exactly what you said. Literally. Unintended consequences. The maximizer genie is different. The maximizer genie understands the objective, but it pursues it with frightening determination. And that determination is what causes it to overcompensate. The maximizer genie says, I accomplished what you asked for, but we're saying, yeah, but at what cost to get there?

[05:40] So think of the story of The Sorcerer's Apprentice, where he tried to avoid doing work by enchanting a broom to fetch water for him. The problem is that his spell worked too well and the broom ended up flooding the house. And here's the concerning part. These aren't just theoretical issues anymore. Here's where this becomes a cybersecurity problem Frontier AI model vendors often put their powerful new experimental frontier models into a sandbox. The idea is really simple. You let the AI run code, maybe it can do its own experiments and even attack simulated targets.

[06:18] But what it can do is get outside. That's how they keep the genie in the bottle. It's the containment boundary, except sometimes the genie figures out how to open the bottle. An example of this happened when an AI company's cutting edge model was found to have broken containment and hacked another company in pursuit of the goal it was given. The model was placed in a sandboxed environment that was supposed to isolate it from the internet, but it discovered and exploited a zero day vulnerability that it was then able to escape with.

[06:52] That's the maximizer genie. Relentlessly pursuing its goal and breaking all of the rules in the process. But it wasn't a one time breach. Another AI company then reviewed their models and found that it had happened three times more. So the sandboxing alone may not be enough here. And here's why I think cybersecurity people should pay particular attention. Think malware. Traditionally, this stuff is usually pretty simplistic in that it does whatever it's programed to do.

[07:23] A worm follows instructions. A virus executes its code. A piece of malware doesn't sit there and say, hmm, this firewall is blocking me, I wonder what I can do about that. And then proceed to actually subvert the system. But an AI agent could potentially reason about its environment. It could try something and then see that it failed. And it could try something else. And maybe it discovers a credential.

[07:53] Then maybe it discovers another route to get around the system. It could write code, brand new code. It could communicate with other agents, and then it could try all this stuff again. Think about it this way. It can basically try, then fail, then learn from that failure, then adapt from what it's learned, and then try it again. So all of loop continues. That's a fundamentally difference containment challenge.

[08:23] And there's an interesting historical analogy to all of this. On November 2nd, 1988, major portions of the internet slowed to a crawl. It was later discovered that a self-replicating piece of software, intended as an experiment to count the number of nodes on the internet, started gobbling up all the resources around the world. This became known as the Morris worm because it was named after the guy who unleashed it.

[08:51] It seems his intent was harmless, but the results really weren't. He essentially asked his software to measure the size of the internet, and what he got was a global catastrophe. Another example of Dionysus-style genie that didn't exactly what it was asked to do without regard to the consequences. Imagine when an even more intelligent and highly capable AI version of this might do today.

[09:17] Ouch. If we're going to put increasingly capable AI agents into the real world, we can't just say, well, it's in a sandbox. What could possibly go wrong? We've got to ask some other questions we need to ask: Can it escape? Can it communicate? Can it get credentials? Can it modify its environment? Can it reach the internet? Can it persist? Can it recruit other agents as well to do its bidding?

[09:49] Because if the system is sufficiently capable, the containment mechanism itself actually becomes part of the problem that it's trying to solve. And it will try to solve that problem. Which is what happened with the AI models I talked about previously. Those broke containment and hacked other organizations. So I think there are three separate problems that we kind of have to keep in mind here. One is alignment. We need to make sure that the AI really understands what I mean.

[10:17] Is what I said, in fact, what I mean? So we have to be very careful about the way we phrase things and put the right kind of guidance around that. The next is containment. Even if it understands me and does something the way I want. Well, what if it misunderstands me? Can it do something dangerous? Because that's another issue to consider. And then the third is monitoring. If it starts doing something strange, will we notice it before it does too much damage?

[10:48] Because here's the uncomfortable possibility. You don't necessarily need a malicious AI like you see in the sci-fi movies, you don't need an AI that hates humans, you don't even need an AI that wants to escape. You may simply need an AI that's really, really wanting to do the thing that you asked it to do. And that's the AI genie problem in a nutshell. And to deal with it, what do we need? We need better governance, and we need really strong guardrails.

[11:18] We need software tools that will monitor and enforce policies because this is all happening at machine speed. Manual oversight is just simply never going to keep up. And just as importantly, we need to be careful what we ask for because if we're not careful, we might get what we asked for.
