---
video_id: "qV36V-WOsDo"
title: "The patching gap: Hacked fridges, AI ransomware and Mythos finds"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-10-21
url: "https://www.youtube.com/watch?v=qV36V-WOsDo"
duration: "PT29M28S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] Panelists, I hope you looked into your freezer today, because my question for you is what is your favorite ice cream flavor? Vanilla. It's classic, it's simple, and it's always good. I have to go with chocolate chip. Straightforward and simple. And we're not just talking about ice cream flavors because I have a sweet tooth. We're talking about the dangers of outdated OT infrastructure, along with the growing use of AI and ransomware and the future of AI and vulnerability management.

[00:30] Hello, and welcome to Security Intelligence, IBM's weekly cybersecurity podcast where our expert panelists turn the biggest industry news stories into practical takeaways you can use. We've got a great panel of guests today. We've got Claire Nunez, Creative Director at IBM's X-Force Cyber Range, and M.J. Vaidya, Global Senior Partner, Cyber Strategy and Risk. Our first story is one that sounds like every cybersecurity team's nightmare.

[01:02] French supermarkets around the country were affected by a widespread hack targeting refrigeration systems. Fridges at places like Carrefour, Monoprix, Intermarché saw their fridges get as hot as 50°C, that's 122°F, with some fridges smoking and catching on fire. Hackers took control of Danfoss, Copeland and Dixell refrigeration management systems that were running outdated firmware.

[01:28] Those systems are internet connected, so technicians can manage fleets of refrigeration units remotely. Danfoss issued a firmware update earlier this year after meeting with the cybersecurity firm Team82, who discovered the vulnerabilities. But unfortunately, after this incident, it was found out that many of these refrigeration units are still running outdated firmware even today.

[01:57] For its credit, Danfoss said it had "long advised customers to keep supported systems updated with the latest firmware and to migrate legacy systems to current generation solutions." Which sounds like a lot of work. M.J., I'm going to direct this this question to you. What do you think about this widespread attack on a critical piece of infrastructure for supermarkets?

[02:21] There are a lot of elements to this. You know, in my previous life I've had the opportunity to be a, you know, a CSO and responsible for product security. And in this case, it's not just the whole end state where, you know, if there are upgrades or updates to firmware, you know, you have to certainly make sure you're updating on your software and so on.

[02:47] But there are a lot of other elements here as well in this IoT device. You know, was there adequate testing done when the product was being built? And there are many elements of testing. One is network connectivity. There is the actual hardware and the chips that actually go into this device. And then of course, the software that runs this device as well.

[03:16] And then yes, when there is a firmware upgrade or update. Sorry. You know, is the manufacturer rolling them out on a timely basis? So there are a lot of these different areas that have to be, reviewed from the time when it's developed. Think of the supply chain, third party risk. Right.

[03:39] These products are not wholly built potentially just by one manufacturer. So you have to look at third party risk as well. And then of course when you're communicating and selling this product to customers, how is your ability to update your product so that the customer doesn't have to face these types of issues? It's something that comes to mind very quickly when you think about, when you're building something like this.

[04:06] It's not just about building, it's also about how do you make sure that what you're selling to a customer is continuously protected? You know, that's a great point that continuous protection is important. Claire, we're seeing this issue with a lot of industrial and operational tech that is very critical to to day-to-day life that cannot afford, you know, a lot of downtime, when it comes to taking something offline, updating the firmware, things like that.

[04:39] How can businesses sort of reconcile the fact that if they don't take these pieces of infrastructure offline every so often to update them, they might be dealing with a bigger issue that will force them offline. Right. And you know, the thing about this is it can be very expensive to take some of these systems offline, even temporarily to patch them. But it's way more expensive if you have downtime for days or hours, you know, like or you're losing product, as in the case with the French supermarkets where you're losing just like millions of euros of products across the country.

[05:20] So it's kind of, you have to weigh the risk of downtime for, you know, a set period of time that you can control. And you can say, we're going to do it now, or it is downtime for an unknown period of time with an unknown or, you know, predicted element, amount of product loss, or, you know, God forbid, life loss, because sometimes this happens in a manufacturing plant or electricity plant kind of deal.

[05:50] So you have to really consider the pros and cons and like losing ice cream and food and food waste is not good. But it doesn't compare to the dangers that can come up if, you know, you have a facility that has, temperature changes that are dangerous. So you kind of have to consider, you know, weighing the risk there as well. Is it worth the risk to life or reputation if all of this goes down?

[06:20] Sure. And, you know, with these, with some of these refrigeration units, some of them did start smoking and catch on fire. So there's definitely some real life danger to be found when it comes to cyber attacks. My other question, you know, touching on what you're saying, Claire, about the potential loss of a product and and revenue just with the spoiled and destroyed food.

[06:47] I'm wondering what the angle is when it comes to and cyber insurance, protecting companies from losses like this due to cyber attacks. How does the state of the cyber insurance industry, you know, come up against an issue like this with systems that were found to be outdated with updates that were basically waiting in the wings, you know, available for deployment, but were not deployed?

[07:16] You know, what does that do for my, I guess, for my insurance claim? Yeah. And that's a tough question, right. Because, and M.J., maybe you have a little bit more experience with this, but, you know, it really does depend on your policy and how your policy is written as well. It's kind of insurance. It's sometimes, there are funky clauses in there. But M.J., I'm very curious to know, like how do you have any experience in that space as well?

[07:40] Yeah, sure. Claire, you know, I think to your point, it's, these are funky, these clauses and how they're written are very interesting again. Yeah. You know, I have had that experience where you have to deal with your legal team and your corporate insurance team to be able to ensure the IoT solution or product you're building and you're selling to customers.

[08:07] from a manufacturing perspective, there is a responsibility that's associated with this. And certainly companies are, you know, putting insurance in place to be able to, you know, protect us against situations like this. It's also, I believe in some ways, many ways, customers also should be thinking about when they're purchasing solutions like this.

[08:34] You know, how are they continuously updating the software and are they patching or firmware updates? Hopefully it's simple. You know, when you when you purchase a connected vehicle, the software is updated over the air or you're going to dealership and they updated. You know, if you're purchasing an IoT device, I think it's also, as a customer, you should be thinking about those aspects because from an insurance perspective.

[09:03] The other element of this to me is, look, the world is changing quite fast. And what I mean by that is you know, AI is certainly being used to also identify vulnerabilities and solutions or systems like this as well as create attacks. And so the speed of these things happening much faster.

[09:27] So when it comes to insurance policies and such, those things have, you know, they change and they transform as over a period of time. But it's, I think it's a responsibility on both sides, but definitely manufacturers. When they're putting contracts in place like this, they do put insurance in place as well.

[09:52] And to that end, I do believe the customers also have some responsibility to make sure that they're updating the software as well. Before we jump into our next story, I want to encourage everyone listening or watching to subscribe through Apple Podcasts, Spotify, YouTube, wherever you get your podcasts. Our second story has left me disappointed, but not surprised.

[10:19] Turns out AI is taking over the job of hardworking ransomware creators everywhere. Whatever will they do? The 2026 Ransomware Risk Report by cybersecurity firm Semperis surveyed 1200 IT professionals across nine countries and eight industries, and painted a pretty grim picture when it comes to AI's effect on ransomware.

[10:42] In short, it's not great. Because now 84% of ransomware attacks are generated with the help of AI, and that is a lot. We've got some numbers here, with 69% of surveyed victims saying that they were attacked multiple times and 59% of those victims paying ransomware at least once. Before I continue, I just want to jump in here with a question for you, Claire.

[11:10] We're still paying ransomware in 2026? I thought we were done with that. Well, I think most people well, not most people. Some of the stats you see out there are not truly accurate either, because not every company is going to say they paid ransomware either. But yes, a lot of companies will pay ransomware in the hopes to get operations up and running. So, you know, sometimes organizations think that is their best path.

[11:40] Yeah, people are still paying ransomware. So other stats in the report show that 44% of attacks were essentially powered by hackers exploiting a company's own AI agents and AI systems, and taking advantage of their identity management systems as well. Courtney Guss, Semperis's Associate Vice President of Crisis Management, said, "If your company is adopting AI agents, you should consider that at some point, those agents will try to compromise your identity systems, even if that action isn't meant to be malicious."

[12:17] M.J., how am I supposed to take this? You know, I thought my agent was my friend. Turns out he's compromising me with his good intentions. Look, I mean, and this is going to continue evolving. AI governance is certainly a significant issue and challenge and topic. You know, when you are going live with AI driven solutions and outcomes to solve business problems, whether it's adjusting existing business processes with AI or introducing AI native processes, they need to run with some things. Like they need models, they need identities, they need stuff to do their work. The challenge is,

[13:08] they can also obviously do things on their own. And so what are the controls you have put in place when you think about across line one of defense, line two, line three of defense, so that you are protecting yourself from a cyber risk perspective? And that doesn't mean it's just, you know, external attackers.

[13:34] I would look at these identities as an insider threat. And so what are the controls you put in place, whether it's things like kill switch or the ability to, you know, create an incident when a behavior like this occurs, it's super important. And of course, testing this within a harness and within a certain situation, you know, environment to see if these types of behaviors are occurring and not a point in time.

[14:05] This is the kind of thing where continuous controls, monitoring, continuous governance is super important. The last thing I would share here is you have to be thinking about resilience and minimum minimum viable company as well, right? So you at the end of the day, entities are doing stuff to sell products and services to customers and they have to look at resilience and how are they being resilient, whether it's external threats or insider threats or agents that you're deploying to deliver certain products and services.

[14:44] The last thing I was going to add here is you also have to think about what third party agents are potentially accessing your environment. You know, lately you've been hearing about banks and others that are preventing agents from outside to access their environment. So again, part of your governance construct, you have to be looking at not just what's happening within your ecosystem, but also what potentially others may be trying to access from outside as well.

[15:16] Sure. I think that's a great point, M.J. Another interesting note in the story was another factor. Researchers noticed ransomware is not only more AI generated, it's getting more difficult to detect because of limited testing. Hackers are essentially training their ransomware to be more effective and to have fewer mistakes in it.

[15:44] Claire, this makes me think of the sort of attackers playbook getting more advanced. And my question is how is the defensive playbook changing or adapting to a more AI focused, you know, cyber attack? Yeah. It's interesting and it makes sense from a threat actor perspective to do that.

[16:08] Like if you want to be more effective, that's what you're going to do. But from the defenders side, it's, there's a lot of things we can do also. Right. So, I think one of the big things is also not, you know, just relying on humans to help us defend, there's a lot of ways that we can automate our security controls and automate security detection as well. So that's super helpful because attacks are just so much faster now.

[16:37] And a human just cannot do it on their own. So I think, you know, that helps. There's also just, you know, a lot of ways that we have to kind of change our thinking a little bit to kind of not think about the, about ransomware in a box to say as, as it currently exists and to, you know, keep our minds open to how things will change and evolve a lot more quickly.

[17:04] And it's not just kind of like version after version. It's like the next version could come out relatively quickly. So just kind of keeping our minds open to that as well. One question about AI agents, integrating AI agents into the workplace. I would imagine it would be difficult simply because of the human element, everyone sending their own AI agents out to do work, maybe without the proper guardrails in place.

[17:34] Is there any way a company can encourage, AI agent adoption safely? Maybe have them operate within these certain guardrails, only perform these certain tasks or have these certain permissions? M.J., is that a future you see happening, or do you simply think that teams will just have to keep, you know, both eyes peeled for any agents being deployed that are up to no good, potentially?

[18:01] I think Claire mentioned a very important thing. Right. Things are just moving so fast. To be able to defend against this, you have to have an autonomous security strategy and approach. And in that case, how are you orchestrating risk for the enterprise? And to orchestrate risks, you need a lot of different information to be able to connect them together.

[18:24] It's not just like a typical like a like a GRC platform, but it's more about how do you take regulations, policies, controls that you have to put in place across the different areas of the company to be able to control in this particular case, agents. And if they are, you use the word guardrails.

[18:50] So are there appropriate guardrails in place. And yes, I do believe that that is, going to be necessary to be able to, you know, not have these agents, Certainly. Or, you know, AI in general do things that we don't want that to do. Like from a behavioral perspective, you certainly have to be able to ensure that they're doing the right things.

[19:18] And they're following regulations, laws and all those kinds of things that we would expect humans to do. So digital assets should certainly follow a similar approach as well. Our final story of the day, well, what's better than 3000 cybersecurity professionals on your team? I would say an extra 1000 sounds great to me.

[19:44] And that's what Bank of America thought as well, as they hired an extra 1000 contractors this year to help fix their raft of vulnerabilities found using Anthropic Mythos tool. The frontier model used by Bank of America as part of Anthropic Project Glass Wing initiative, was used by Bank of America to find hundreds of vulnerabilities and bugs that it is hoping to patch in order to ensure it is compliant and up to code in terms of financial regulations.

[20:23] Some interesting points made by Mr. Moynihan jumped out immediately to me. I believe at one point during the interview he said, once you patch, you don't have to patch as much because the pipeline moves through and remediation costs fall. M.J., does that ring true to you? It's a very fair comment, and I'll speak Generally. When you think about situations in this kind of an environment, you're finding, you're leveraging, or AI is helping you identify, you know, the holes.

[20:59] If I could use a house analogy, there are many ways to get inside the house. But by the way, once you're inside the house, it can also help figure out where the crown jewels are in the house. Right? The sort of, what we call the attack analysis and where you know, and different ways to get to the crown jewels. So yes, you can continue patching, and that's a very important step.

[21:22] And that's why you certainly see all the, you know, all the folks that have been hired, whether it's in cyber or in software and so on. And over a period of time, yes, patching can be more managed and controlled, but it's, again, it's super important that it's not a point in time activity. And we're continuously, checking the manufacturers of the software itself are also checking themselves on an ongoing basis.

[21:54] And then the customers themselves also have a, you know, a program in place to ensure that the patches are being updated on an ongoing basis. Because the way we got into this challenge and, you know, an event like Mythos and others Have sort of created the situation where we have to move super fast and patch. It's because we haven't patched as quickly in the past.

[22:23] And so it's come to a head where it's, all of it has come to a point where you have to now move at speed. So I do believe that that's it's a fair comment. It can be managed. But I do think it's important that it's not a point in time activity. And you're monitoring this on a continuous basis. Moynihan also discussed the issue of companies selling the tools needed to fix the problems they are finding.

[22:53] Is the future of AI vulnerability discovery AI powered vulnerability mitigation, Claire? Or are we maybe giving a little too much, you know, putting too much in the hands of these AI models to both find and fix these bugs? I think people and these models have to go kind of hand in hand for a while. I don't know, you know, we're talking like very future, very distant future.

[23:20] Maybe it is something that AI can just do on its own, but I think for the time being, it is something where these, where humans and machines have to work together, essentially. Because there are things that AI will discover and doesn't necessarily have full context to or whatever. And, you know, humans have the additional experience there to kind of help with that.

[23:44] I think that's part of why, I mean, a lot of major banks are implementing a lot of AI tools to help with their security operations. But, you know, looking at Bank of America, they did just hire, you know, the thousand that are mentioned in the article. So they are kind of like changing, or they're trying to just improve their security posture overall with both humans and machines. So I think maybe one day, someday everything can be automated, but, maybe not tomorrow.

[24:16] You bring up a great point, just the thousand, 3000 cyber security professionals hired to take on this task. I'm wondering what are the challenges when it comes to bringing on a thousand new people to have access to your, to some very critical systems in order fix them? We were just talking about sort of identity and access management and things like that.

[24:39] How do you successfully onboard groups of professionals like that and offboard them properly once they're done with their work? Yeah, that's part of the problem also where it is, you know, the article mentioned that they were 1000 contractors on top of 3000 workers. That's a lot of people that you have to manage access, make sure they have like, you know, whatever they need for their critical work and not much else.

[25:06] So it is just kind of like a lot of management and deciding, you know, what projects are also critical for the time that they're on. If it isn't like, you know, extended contract situation. But yeah, I mean, there's so many concerns with kind of third party contractor. M.J, do you have any thoughts on? Look, this is a foundational process. Just because you brought on a few more folks to do a certain function in a company doesn't mean you're, you know, your identity access management approach should change.

[25:40] You should have the proper approach in place for onboarding, off boarding, proper controls in place, user access reviews. And yes, you can have digital assets help you do a lot of that. But at the same time, you have to continuously make sure those processes are behaving and functioning the way you want it to. But I just because we have added a thousand or 5000 people, it doesn't mean those processes change.

[26:10] And in addition, I would also add especially if it's temporary contractors or third parties, but it doesn't even have to be a special. It can be internal as well. You need to have the proper monitoring in place of insiders as well as these contractors to ensure that, again, they are not doing things that would not be consistent with the company's policies.

[26:39] That brings up a more, maybe a more philosophical aspect of this. I'll ask you, M.J., adding a thousand contractors, you know, is no small feat. I'm wondering if this is a maybe a reaction to the potential surprise of finding so many bugs using Mythos, and whether or not this would, you know, change how a security team approaches bug patching and fixing when they run this AI tool and say, oh my goodness, look at all of these.

[27:21] How many more are there that we don't know about? How many more people do we need to bring on to fix them? And I guess the second part of that question is, is the future of a cybersecurity professional or team almost a sort of wandering samurai of going from company to company, you know, patching bugs that that tools are finding?

[27:48] I think it's, this is just my personal thoughts. I think it's an incredible time to be in cybersecurity. Incredible time to, you know, just be in the environment where we're focused on the amazing transformation that's taking place with technology. In this case, when, you know, these contractors have been brought on, they have been brought on to also fix software.

[28:12] So maybe software, you know, skilled individual cyber individuals. And yes, it could be a reaction to the ability for this AI solution, Mythos, the ability for it to find a lot more vulnerabilities than other solutions were able to do in the past.

[28:37] But now that's the sort of, the new norm, if you will. And so that is the one reason why I say it's not a point in time activity. If you're able to do it on a continuous basis, it becomes part of your governance and part of your normal state so that you're staying up to speed with patches and firmware updates and those kinds of things. Thank you.

[29:01] I think that's a great place to end it. And that does it for today's episode of Security Intelligence. Thank you to our panelists, M.J. and Claire. Thank you to the viewers and the listeners. Thank you to our producers. And subscribe to Security Intelligence wherever podcasts are found, so that you never miss an episode. Stay safe out there.
