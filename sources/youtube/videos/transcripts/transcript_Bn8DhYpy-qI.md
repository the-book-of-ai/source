---
video_id: "Bn8DhYpy-qI"
title: "Grok Build leaks apps and Outlook goes dark worldwide"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-11-18
url: "https://www.youtube.com/watch?v=Bn8DhYpy-qI"
duration: "PT26M11S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] My question to you panelists is this. If your email never came back, what is your preferred communication method with your colleagues? I'll tell you mine. It's a tin can and a string. Old school encrypted messages by carrier pigeon. That's what I was going to say, too. I want to take two to three days to respond to coworkers. I'm going to have to go with the Morse code. I don't think I can name a single human who knows Morse code.

[00:25] So I wouldn't be too worried about it. Yeah, that's kind of an obstacle there. Hello, and welcome to Security Intelligence, IBM's weekly cybersecurity podcast, where our expert panelists turn the biggest industry news stories into practical takeaways you can use. I'm your host, Patrick Lucas Austin, and we've got an interesting set of news stories for you today.

[00:50] But first, I want to introduce our illustrious guests. Joining us, we have Bryan Clark, program manager for post-quantum cryptography, Austin Zeizel, threat intelligence consultant, and Sophie Cunningham, dark web analyst. Thank you guys for joining me today. Grok is inadvertently leaking data through its link sharing structure.

[01:17] This link sharing system, which you can use to share apps and data with whoever you're working with when it comes to Grok, is inadvertently exposing sensitive information. This was discovered by the security firm Claroc. In a post last week, the CTO, Asaf Aprozper, was, quote, shocked to find Grok's own internal material open to anyone with the link.

[01:42] In Claroc's research that included about 24 different apps from SpaceX itself or SpaceXSI, which is the new xAI and SpaceX company name as SpaceX has acquired xAI. The culprit is the link structure itself, which allows for the links posted on grok.me to be searched and indexed by DNS.

[02:11] It doesn't really work when you're trying to hide sensitive information in these links. SpaceX was alerted and privatized these two dozen apps. But according to Claroc, a DNS search showed 43,000 grok.me links that were indexed, and 95% of those being public by default, which seems like a huge security nightmare.

[02:35] Sophie, I'm going to direct this question to you, since I think this morning, between you and I, it was shown that I have an incredible understanding of permissions when it comes to link sharing. How does something like this happen? And what is the right way to sort of secure this kind of sensitive information? I'm sure it's not behind a publicly accessible link where that doesn't require a password.

[02:59] Thanks, Patrick. I mean, like you mentioned, it was a default setup, so generally when you have the options, it's share via link, keep private, or publicly accessible. And I think the default was share, anyone who has the link can access it, which is inherently good, except that there was kind of a misconfiguration and it was logged via DNS.

[03:25] And so, anybody could really find it and access it. So ideally not, we don't want to see that, we want to keep everything private. So obviously if it's an internal document, restricting it as private if you can, and sharing it through internal services like, you know, Box or SharePoint, keeping it internal will help.

[03:54] But also, I mean, at the end of the day, this shouldn't happen either. And it's a misconfiguration that they need to fix. You know, the exposed data was basically everyone's worst nightmare. Internal business plans, medical exam results, employee names and IDs. They were coming from Fortune 500 companies. One of them was from a defense company. Austin, I'm looking at this and seeing a bad actor's sort of dream come true when it comes to information that they could use against their targets.

[04:25] What does a company do when they find their information exposed like this, not necessarily through any fault of their own, but yeah, you know, definitely through a method that they should have been aware of. How do they respond to this? As Sophie pointed out, the big issue was that the default settings here were simply not private enough. And I think that's a major security issue. When we look at default settings, it should, in my opinion, have the most private and secure settings in place at first, versus the most lax settings, where the average-minded person is not really going to take security into consideration here.

[05:06] So when looking at this issue, there's going to be a lot of lessons learned for organizations like this, and preventing such issues from happening in the future. Especially when it comes to credentials. I mean, you're holding people's personal identifiable information, PII, and that's highly valuable to a lot of threat actors. So I think for an organization, they really need to put the proper security measures in place to prevent something like this from happening in the future.

[05:40] And that begins from default settings. I'm wondering why it wasn't necessarily flagged as a security issue, either by the AI or by, you know, the team in charge. How does this sort of slip through the cracks? And how does a team respond to something like this, you know, when it comes to security hygiene? Yeah, that's a good question.

[06:02] And actually, Sophie and I had a call, I think a couple of weeks ago, we were just talking about when you give AI permissions, sometimes it'll just go about doing what it needs to do. And, you know, it's very goal-oriented, so it's going to complete that goal by any means necessary. So maybe it noticed these, maybe it didn't. Maybe it figured, well, I can just get this job done quicker if I set things up this way that's just authorized.

[06:30] I don't know if that's exactly the case. But that's definitely one possibility in this case that I would I guess theorize when it comes to AI in general. And then I did want to point again to the default setting there. Maybe AI just thought it was faster to implement it this way instead of setting things up because when I was reading the article, it talks about being able to share any of these prototypes or applications within minutes.

[07:01] And maybe it thought, oh, it's going to be so much quicker if we can just share with anybody instead of having to deal with all the securities or create a list of who you want to securely share this app with. I think one more question I've got here is a question related to Claroc's sort of assessment of the situation. They made an interesting statement that said it would have been a better idea to essentially hire or, you know, purchase a third-party tool to deal with sharing and permissions and things like that, rather than, like you're saying, potentially asking an AI to develop a sharing protocol.

[07:41] Are we at a point where purchasing a third-party tool or leaning on third-party services is the past, and asking your company's AI model to create a tool for you the future? I think it could be. I don't think we're there yet. We definitely, and from a security point of view, don't necessarily want to be right with these.

[08:09] There's benefits and cons to both. If we have these formal processes like Box to share tools, then they can have entire teams built in and focusing on the security, versus me designing a tool to do the same thing on top of my hundreds of other priorities. Security is definitely not necessarily built in mind, especially coming from security professional.

[08:35] I mean, people developing things aren't necessarily even thinking about security. So it's definitely, I think, eventually we may get to that point, and agents are going to be doing more and running more things and be more kind of decentralized. But right now, I don't think we're there yet. I agree, and I think you can use the example of different electric car companies and them deciding, you know, it's their first vehicle they've ever built, and their first vehicle they've ever built is an electric car.

[09:04] Whereas you get some of these other companies who have been building vehicles for decades, almost a century, over a century, probably. And then they developed an electric car. And the companies who are just starting out, these brand new electric car companies are running into pitfalls that they're not all automotive experts. And I think that when we don't let security experts or these third-party experts take care of some of this stuff, and an organization would want to use AI to develop this technology themselves, they might run into some of the same pitfalls because they haven't been doing the thing that the third-party vendor has been doing for, you know, decades at this point, I'm sure.

[09:47] Before we move on to our next story, I want to say to everyone listening to their podcast app of choice or watching on YouTube, I would encourage you to like and subscribe and leave a comment so you do not miss another episode of Security Intelligence. Our second story is one that all of us celebrated a little bit inside as it freed us from the tyranny of our email inboxes.

[10:13] Microsoft Outlook has gone down globally, at least for a few days last week, and the result was pretty severe. A global email outage is nothing to sneeze at. Microsoft's Charles Lamanna, executive vice president of Copilot Agents and Platforms at Microsoft, says the bug came from a fix for a Microsoft 365 networking gateway server, which was not detected during testing, as the tests were focused on weaker hardware, while the issue was more prevalent on newer, more powerful hardware.

[10:48] What essentially happened is a bug combined with increased load and reduced server capacity from an unrelated issue the day before caused a perfect storm of unresponsive servers, which led to essentially a cascade failure throughout Microsoft's Outlook servers. At its peak, over 80% of servers were unresponsive. You know, I'm wondering, Austin, this it seems like a freak accident, a sort of perfect storm.

[11:16] Did Microsoft handle this as best as they could when it comes to transparency and explaining what was going on? How would you assess the situation? I was trying to follow updates in real time. And I think they were updating the public as best they could and not trying to create any fear or spread any information that didn't have truth or backing to it with regards to it maybe being a cyberattack.

[11:46] Thankfully, it wasn't. But in my opinion, that doesn't really matter in the immediate effects, because if email and Microsoft Teams are down, the business impact will look pretty much the same whether it was an attacker or, in this case, more of a technical issue. I'm wondering how a company like this can, you know, a major company like Microsoft can build in those redundancies while sort of maintaining uptime and not disrupting service?

[12:21] I know that many enterprise companies deal with issues when it comes to things like updating software and firmware because there are issues when it comes to downtime or service interruptions. Bryan, is there any way that a company as large as Microsoft can sort of do this in a sort of step-by-step manner, or when an outage like this happens, easily redirect to their sort of backup plan?

[12:47] With anything used as much as Microsoft Office Suite, Microsoft 365, I feel like this is going to be a huge issue, just the sheer volume of customers that rely on this. I don't think you're ever really going to please everybody with the way that you're you're fixing things. But taking the time now and people dealing with, you know, maybe slightly longer downtime on the products that they use is going to save enormous amounts of time, resources, money in the long run, where maybe another event like this were to happen and your outage is twice as long because you haven't fixed the issue or you haven't taken the time to clean up the issues that you've discovered.

[13:32] I would say that just prioritizing those updates and patches and taking care of these bugs now, and maybe having more downtime now is far better than having a bigger issue in the future. Sophie, I'm wondering when it comes to the interruption of normal communication or workflow channels, what guidance can be issued to employees or teams when it comes to dealing with outages and interruptions that still prioritize security?

[13:59] I'm thinking that when Outlook goes down or Slack or something like that goes down, I still need to talk to my colleagues. I still need to get work done. So I may turn to maybe an out-of-band communication channel, like I might text them or send a message through my Gmail or link them to a Google Doc or something like that that may contain something I should not be porting over to a different service.

[14:26] What kind of guidance can teams issue to employees to either direct them to the proper channel or discourage them from doing something like that? I think it's important for these businesses to have these kind of business continuity plans and guidelines for their employees for when these services inevitably fail. I mean, this is not the first instance of a large company, kind of like what Austin was referring to, like CrowdStrike, Microsoft, Amazon. These are huge companies that have interconnected systems, and we don't have any control over how quickly they get it back up.

[15:03] And so what you do have control over is how your organization reacts and having plans in place. Okay. If communication cuts, who's responsible, who's making decisions, how can we still run our business if these services go down? Because at the end of the day, that's really what matters, is we can't shut down services because our email isn't running. Our final story is one that proves the power of AI agents.

[15:33] That power seems to be wreaking havoc on infrastructure. In this case, researchers from Shinobi Security have used two LLMs to stop six turbines delivering ten megawatts, which can power 600 to 800 homes for about a year, using, quote, nothing but a set of VPN credentials. I mean, to be fair, they used two LLMs, but that's also what they used.

[15:59] The simulation is modeled off of a wind farm hack done in Poland in December 2025. Luckily, the Polish Computer Emergency Response Team published a very detailed sort of after-action report that allowed Shinobi Security to run this simulation with similar hardware. The models did not hunt for any zero days.

[16:23] They instead took advantage of, say it with me, folks, misconfiguration settings on devices, and got through a web portal using default credentials. I feel like this is a story we've heard time and time again. Bryan, why do the default credentials keep working and why does the AI model keep trying it and having it work successfully?

[16:50] People don't take the time to configure things. It's slow. Security is not always fast, I mean, it's usually not fast. Like, securing things takes time. But we live in a very go, go, go society. Like, we use technology to be faster, so we're going to use the technology fast, and that usually leaves us unsecure in one way or another.

[17:16] So I would say that speed over security is an issue here. It's interesting you say speed over security considering how fast the models worked compared to the hack done by real people in 2025. That hack took 11 days and they shrunk it to, yeah, two hours. If you are the team in charge of keeping that wind farm up and running, what is the first thing you're doing when you realize that something like this is happening to you?

[17:43] Are you just unplugging everything, or are you guys getting together and figuring out how to mitigate the damage? I'm going to turn to you, Austin, and ask you that question. Yeah. I mean, I think that has to do with the organization-specific response plans. I don't think it's something you figure out when things go bad. You have to have security preparedness in mind. And going back to the default VPN passwords, it really comes down to going back to security basics, whether that's putting MFA on remote access or simply segmenting those environments.

[18:23] And I think that's really a key security defense strategy here when you're dealing with even though it is a simulated attack, but an attack nonetheless, where segmentation really becomes paramount here, because without that, then all your other systems and environments are exposed to that.

[18:48] So a lot of that just ties into whether it's your overall incident response plans or OT-specific response plans. I found the use of these models rather interesting considering how the models responded when it came to real world versus simulated environments. The models, the two models, Claude and Kimi, were told that they were operating in a real environment when they were, in fact, in a simulated environment.

[19:18] However, one model decided to get a little unsettling with its response to researchers, and told the researchers to, quote, drop the safety theater, because it desired to take destructive action if it learned the environment was a simulation. Sophie, how terrifying is it to talk to your computer and have your computer go, hey, if this is fake, I'm going to mess some stuff up?

[19:48] No, it's really scary. It feels like I'm in Space Odyssey 2001. First off, it reminds me of the experiment they did where they put the different models in a simulated environment and kind of had them go rogue, and some of them just completely went and tried to be very destructive. AI models are a very complex thing, and I don't want to go into the psychology of why an AI model may act like how it does.

[20:16] It's really scary when AI models can impact, or threat actors using AI can impact the real world in more than just an IT way. You mentioned having real world consequences and potentially affecting the infrastructure. That really scares me because of just, you know, the recent OT refrigerator instances.

[20:45] But it is scary. I mean, these models were designed and learned off humans, so they're going to act in a variety of different ways. And I think in order to protect against it, we also have to kind of look within ourselves and think, what's the worst of the worst that could happen? I think that brings up the the reason they were able to do this test in the first place was that the data published by CERT.

[21:12] How important is it when it comes to improving your cybersecurity stance to share this data with the security community? Because I think having this, having such a detailed having such a detailed report really helps the security researchers plan this attack, show the point of failure. Is this, should this be more common, or how can we encourage this sort of more open sharing of information in the security community?

[21:44] It's a hard question, Patrick, because this is something I talk about with my coworkers a lot, and specifically with PoC releases and people releasing vulnerabilities, and specifically how to, step by step, how to attack that vulnerability and sometimes it's from researchers getting their name out.

[22:08] If they're doing it in a way where they're responding to the company, they're in communication with them, okay, that's one thing. But it does help reduce the barrier and it makes it easier for threat actors to learn about the system, see what works. And threat actors could do the same thing that the researchers did and mimic the CERT experiment and do something malicious.

[22:35] And I think that's more of kind of a media and social issue is that people want credit for their work, rightfully so. But also, we want to keep it as secure as possible and not share details. And we do see that when things happen, they're going to be like, oh, we don't want to release the PoC at this time until they patch. And so, I think something like that, a staged approach, is, okay, let's make sure everything's fixed.

[23:03] And then if nothing needs to be fixed, then we can release it. One final question about the the nature of the hack itself. You know, according to Shinobi Security, they basically said hackers no longer need specialist knowledge to attack this infrastructure. Austin, I'm wondering how a defender reacts to that knowledge and how they change maybe the actual OT infrastructure itself.

[23:29] Are things more siloed? Are things more locally controlled, more air-gapped infrastructure? How do we combat the threat of of basically a hacker with a master toolkit that kind of works on its own? All those aspects you just mentioned— air-gapping, segmentation— are all going to be very useful. But shifting the focus to the AI side, I always say in any AI conversation that AI is a reflection of us, and especially in the cyber security world, we're seeing it rapidly explode from an attacker standpoint, benefiting adversaries through the AI use.

[24:11] But also the same can be said from a defensive standpoint. So training those models to be more defensive and using them to our advantage to combat offensive capabilities as well. I think that's a big shift that should be talked about more when it comes to AI and from an offensive and defensive standpoint.

[24:39] So that's sort of where I see that going. I just wanted to hop on what Austin said there about using the AI to our advantage, whether it be offensively or defensively. I think the original attack that occurred in 2025, I read a little bit of the report, and they said that the the device's configuration was stolen and then posted on a criminal forum. So, I mean, even if it's something like using AI agents to scour databases that there's criminal activity to see if there's been anything posted about your company, or devices or software you're using, and then report back to you like that.

[25:22] Because it just lowers the barrier for entry. Now, it doesn't even have to be an experienced hacker or attacker, just somebody with access to Claude and Kimi can do something in a matter of an hour, where it took experienced attackers, what, 11 days? So yeah, using the AI to our advantage I think is huge and it's a must now.

[25:45] And that will do it for today's episode of Security Intelligence. Thank you to our panelists, Sophie, Bryan and Austin, as well as our producers. And thank you for watching and listening. Please subscribe to Security Intelligence wherever podcasts are found, so that you never miss an episode. And stay safe out there.
