---
title: "Give Agent Zero a New Memory with DB Hub"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2026-11-24
url: "https://www.youtube.com/watch?v=u-kn-BEvU5U"
language: en
caption_source: manual
method: yt-dlp
---

**Give Agent Zero a New Memory with DB Hub**
(by Agent Zero — full transcript)

[00:00] Hey, what's up y'all? This is Chadwick aka Termin Lazy and back with another Agent Zero video here. Um, so what we're going to do is we're going to look at the DB Hub. So, the DB Hub was a plugin that I made, I don't know, maybe a month ago or so. And I'm going to give it a little run through here. So, we're well, some stuff that we haven't really uh haven't really tried in the past. Um, basically changing out uh Agent Zero's uh built-in memory, um, which is also a plug-in, and we're going to kind of switch it out with various, uh, databases here. Um, I believe I've tried with neon

[00:58] and spacetime. Um, I want to try maybe quadrant quadrant. Um, maybe another one. We'll see. So, I think first things first here, see which ones we have. Okay, guess we already have it.

[01:34] We do. So, let's go in here. Take a look. I have set up spaceime DB and neon already. So, you know what? What we'll what I'll do is I will go back and uh like kind of start from the beginning so I can show you the uh setup and and getting Neon or Spaceime up and running. Okay. Well, I can kind of start from the beginning here.

[02:09] Um as \[clears throat\] you can see, there's quite a few different ones that we have available here in in the plugin. Uh, they should all work. I think Chroma DB might have had some goofy issues, but um hopefully the ones that we're going to test today, we can actually see and hopefully they work. Um, some of this I tested, some I haven't. Um, you know, so we'll see how it goes. \[clears throat\] So, I'm going to go ahead and start with Neon and we'll enter connection details. I'll just call the connection name neon. Um, so it should for most if not all of the selections should drop in kind of everything that you need um kind of as as much as you can ahead of time. It drops as much

[03:04] as it can in there. So, \[clears throat\] some of them allow for OOTH, some don't. And some that's just that's just how it is. Um I believe some have their own cloud stuff which you can also use. Um there is a view once you connect to it you can actually get a view like you more or less would from from the web version or or the local version uh like the control hub or um the main the main view and uh the databases the uh SQL stuff you could you can do from the plugin itself. So, let's see here. Database password. I probably have something saved around here somewhere. And we'll we'll test it first to see what happens. Okay. So,

[03:58] I need my password and some other stuff. I'm not sure why it has that in there. But that's okay. We have that. It's already um got the app secret and everything password. It's a sensitive information. So it is filtered essentially. So we can hide that. And I think in a super secret document that I have somewhere, I might have some of that information that I need to put in manually. There will be some manual work here. Let's see if I can find Okay,

[04:50] I might have to go to the Neon website first. So whenever you do set up um one of these databases to use uh like for agent zero to actually use the database, it will go ahead and set up the as you can see fragments main uh solutions. So if you're familiar with with the way that agent zero does uh deal with memories and everything uh it sets up the the the various tables as it would be in agent zero. So it should be fairly seamless. \[clears throat\] So, I don't want to completely dox myself, but I think I might have this saved somewhere. Let's see here. I make sure the same one. Looks like I do have the right one here. So,

[05:49] I should be able to do that and hide and move password to secret already exists. Okay. Well, that makes sense because I have tested this one before. So, we'll just say neon 2. All right. Let's give it another try. All right. So, we'll save and we'll just tell agent zero to like record a memory or something and that way we can see if if it goes to the database So, you know, we might have an issue here. Let's see. Okay,

[06:51] it's saying we might have an issue because I don't know if I turned it on. Okay, now it's turned on. Okay, so let's check. Let's check neon. Let's go back and see what it did. And let's see. We'll try when was this one from? This was from today the eighth. That's also from the 7th. Let's try this one. That's from the 5th. This is from 108. So that's from last month. Last month 117. So that was yesterday. So we don't see anything recorded. And I'm assuming that that's because I didn't have it turned on. So, let's check here. Let's see what databases we have.

[07:47] Okay. So, I would imagine that like I said, it wasn't wasn't uh connected. So, that's probably why we don't see anything. So, now let's try it again. Okay, let's try that again. Okay, and we have a memory ID as well. So, well, that's Let's try it again. Guess I should see where do we save it to? Main 118. All right, cool. So, you can see that it didn't record it there whenever it wasn't turned on. So, little hiccup there. No worries. \[clears throat\] Okay, let's try another one. Oh,

[08:45] uh before I do that, I can actually show you the the um part of the hub that shows you the views that you would essentially see if you were using it from like the web version or whatever. So you can see, look at that. The embedding, uh, you can see the message there. It's not the most beautiful UI, but it does the trick. Um, I believe. Oh, look. Yeah, that that's cool. Fancy.

[09:26] All right. So it is also good to keep in mind that some of these databases um depending like I said some of them will require you to uh create a project or something um which you can do from the docker terminal uh plugin. It's very very useful plugin. Um, so we will try uh QRT. I have already plugged that one in here. Um, it's connected to my free tier querant cluster and let's see here. We can view it from here. So like I said, it sets up the database in a way that is similar to the built-in memory for agent zero. So uh that's that's really nice. And CQR is a

[10:32] vector database. So we can look at that as well. Um go back to agent zero here and we will run a test to see if QR is reachable and it's a verified saved memory. So it says it passed Qent write recall and deletion passed. All right. So that's good. We'll save it. We'll go back here and Hey, could you please record a few more memories of random facts? I'll let go here to see what fun things it pulls up. Sure, it'll be absolutely just astonishing information. \[snorts\] Always is.

[11:27] The adult human skeleton typically contains 206 bones. All right, so a few more added here. Let's go check quadrant. I don't know how exactly it's pronounced. Sunlight takes approximately eight minutes. The chemical system for gold adult human skeleton. Um, let's see. We can run this. That's so much fun. I always like doing that. That's just \[snorts\] cool. All right. So, an example of quadrant, quadrant, whatever. Um, let's see what else we have in here. Not sure.

[12:17] I haven't signed up for like all of these or anything, so I I am not exactly sure. But there's plenty plenty and I believe that most of these are like the the most often used typically it seems with AI agents and AI related projects. So um you have a pretty good variation of of different databases and types here. So you have you know SQLs your your graph databases, vector databases etc. uh like key value uh like Reddus, Convex, some more security uh focused ones like Flurry and yeah, so that was a nice quick little demo of the database hub and you know how

[13:11] it could be used as not just storage but could be used as a replacement for or just to augment the current agent zero memory. Um, again, you'll have to check some of them do have uh like an ooth app if you set that up ahead of time in probably the web interface of whatever database it is. But some of them do have an ooth. Um, you just have to set the app up ahead of time. And then you can you can actually use that from um from agent zero as well. Let's let's look at the quadrant real quick. Quadrant quadrant whatever. And we can still you can see that they're in there too. So um since it's a vector and graph database, it's a little bit different as far as the views. Um you can obviously see the vectors here.

[14:10] Um, yeah. So, and there's a little agent help button. So, if you need help doing some of this stuff, uh, it it's there to to assist you. And you can, you know, you can make this bigger, too. So, thank you. Um, I'm Chad, uh, terminally lazy, and this was agent zero. Thanks.

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=u-kn-BEvU5U>). Transcript from yt-dlp (manual).
