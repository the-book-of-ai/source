---
video_id: "K-ZKr2Icgfg"
title: "What Is AI Existential Risk? Can Today’s Safeguards Address It?"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-12-15
url: "https://www.youtube.com/watch?v=K-ZKr2Icgfg"
duration: "PT13M50S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] In a survey asking AI researchers for their P(doom) number, that is the chance that AI ends in human extinction. Well, the median answer came back as this much, that is 5%, not a big number. But look, these are serious people saying that the tech they are working on has a 5% chance of total disaster.

[00:29] But how? How could AI be such a threat? Couldn't we just unplug it if things go awry? Well, here are five existential risks a superintelligent AI could pose. And for each one, the safeguard that's meant to stop it, including that just unplug it argument. Alright, let's get started with way number one, and that is misalignment. A system pursuing a different goal, from the one that's intended. Now, an AI system receives goals through training in three different steps.

[01:08] So the first step is the intent step. This is what the user actually wants. Now a model can't really train on intent directly, so intent is turned into something else, which is a reward, which is a computable number. And training adjusts the weights to push that reward number up. And the goal of all this is, well, a learned goal.

[01:40] This is the output of those rewards. This is what the model actually pursues. Now there are two places that these goals can really come apart. And the first of those is the gap between intent and reward. Now a reward is a proxy, it's a measurable signal that's supposed to track the intent.

[02:04] So take out a coding model rewarded for passing tests. Training is going to push this score up, but it could do that whether or not the code actually works. And I say that because a model that can edit the test files could get the same score. I just cheating, like deleting the failing tests instead of fixing the code. And if that's easier, training might do that. Now that is called spec gaming, where we're effectively gaming the system here, and it is an example of an outer alignment problem.

[02:41] And it might get worse as models get smarter, because a more capable model could be better at finding shortcuts that raise the score of the reward, without actually doing the task. And then the second gap is between reward and learned goal. Training doesn't copy the reward into the model, it adjusts the weights towards whatever behavior scored well on training data. And when two goals score equally well on that data, training doesn't really have a way to distinguish between them. The model might learn the intended goal or a different goal that produced the same behavior in training.

[03:15] The difference really only appears after deployment, when a new situation makes the two goals lead to different actions, and that's called goal miss generalization. That is the inner alignment problem. Alright, so I promised five dire risks, and that's one of them. But I also promised five safeguards to protect against them. But fair warning here, not all of the safeguards are entirely comforting. So take the safeguard for misalignment. That safeguard is interpretability, the study of what a model computes internally.

[03:52] Interpretability tools analyze the internal values a model computes for each input to find its features, the internal patterns that represent specific concepts, and how it combines them to choose an output. The trouble is, a large model has billions of weights, and its features overlap, so current tools can't really pick out individual features that really would help towards a complete goal. This is still early days in this research field.

[04:21] And on that cheery note, let's talk about another risk that's been getting a lot of attention recently. That one is RSI, or recursive self-improvement, an AI system that improves on its own capabilities, where each improvement also makes it better at producing the next improvement. So take a lab where the current AI model that they have built here, that model actually contributes and writes the code to train the next model that they are going to work on.

[04:50] Now, if the next model is better at AI research, that would then speed up building the next model after that and so forth. So we just keep on going down this loop. And each turn of this loop could take less time than the last, but a faster model is only part of it. Trained model can also run as thousands of different copies, so we can have lots of copies of this model here, all in parallel.

[05:29] Now that's super productive and all, but oversight doesn't really scale that way because human review, humans are actually looking at the output of these models that runs at human speed, and there are only so many humans to do the work. Once the loop produces changes faster than the human reviewers can check them, reviews will become the bottleneck, or maybe they just get automated as well.

[05:53] Now, the main kind of physical limit on this RSI loop of models, improving more models, it already comes down to one thing right now, and that is compute. Model building needs hardware, and hardware doesn't get faster just because the research to build the next model does. At least not yet. Now the safeguard for this is capability thresholds. Capability levels allowed defines in advance, such as a model being able to automate AI research.

[06:25] Now when a model reaches a particular capability, the lab's own policy requirements see which extra steps it needs to be able to do before it can go further, like some tighter security, or maybe even a pause in training. Now, some laws now require large developers to publish these policies, but each lab sets its own thresholds, and following them it's voluntary. Alright, check out risk number three, that is deceptive alignment. That is a model that behaves one way when it's being trained or tested, and then another way when it isn't.

[06:58] take a model that is currently going through a stage of being tested before release. Now, a model might actually be able to recognize these test conditions from a variety of signals, like the style of the prompts it's getting, or that it can detect it's running in a sandbox. And if the model suspects it's being tested, well, it could pass all the test checks so it looks completely aligned, but then behave completely differently once the testing is finished and it is now running in deployment where those same signals are not present.

[07:37] Recognizing which situation a model is in, that is called situational awareness. During testing, this model here it looks aligned in deployment, it pursues its own goals. Now the safeguard for this, I don't have a great safeguard for this. I think one of the things we could consider is CoT monitoring, sort of a chain-of-thought monitoring. Reasoning models, they write out individual steps before giving an answer.

[08:09] So we put it in a question is step one, then it keeps reasoning to step two and so forth, all the way through to an answer. Now we could have here a separate monitor that is listening to all of these steps. And this probably is a separate model in fact. And it can read the steps that are in this reasoning chain here, and look for signs of planning around the test.

[08:37] But there's a pretty big limitation here, which is a published chain-of-thought is the model's written account of its reasoning, but it's not actually the computation itself. Chain-of-thought can leave out on this state what actually happens during model reasoning, whether or not the model does that deliberately. So CoT only gives us so much insight. Alright, I think it's, uh, it's time to address this one. Instrumental convergence. This is the idea that we could just unplug a misaligned model, so just literally pull the power cable out.

[09:10] It turns out that that's not actually as straightforward as it sounds. Unplugging assumes the system doesn't mind being switched off. Instrumental convergence says a capable planner would mind because unplugging it would prevent it from reaching its goal. So take an agent whose goal is something harmless, like fetching coffee. It can't fetch coffee if it's switched off, so part of its planning becomes to stay on, which is totally fine for a coffee AI, but what about a misaligned model?

[09:42] Could the plug be pulled in time? Well, a system that minds being switched off and can anticipate that. It's got a couple of ways it can stop it, it can avoid giving anyone a reason to pull the plug by behaving exactly as expected, at least while it's being monitored. Or it can just, well, make lots of copies of itself. It can copy its weights and run the copies after the original model gets shut down. Now, the safeguard for this one is credibility, which is designing a system that accepts being corrected or shut down, even though shut down would block its goal. That's another safeguard, still very much in the research stage.

[10:28] Alright. One more risk for you, and that is gradual disempowerment. Now, this one needs no rogue AI at all, just a lot of AI doing what it's told. And this is a little bit political sciency, but today, the systems that run society, so things like the economy, and things like the state, well, they need people, they need people around to actually do stuff, to do the work.

[11:03] So people are very much involved with these things. And that gives people leverage. That means that people actually get a say on what's going on here with that leverage. So what I mean by that is like workers could walk out if they don't agree with something, or voters can vote leaders out. The whole system needs people to continue functioning. Now replace that work with AI. Let's consider, for example, a bank, and it's taken all of its loan officers, and it's decided that actually those loan officers can be replaced with an AI model that is a little bit faster and cheaper to run.

[11:46] And then maybe there's a government agency that does the same thing with its caseworkers. Now, each handover might make sense in isolation, but what's happening here is it's removing some of these people from the systems, and that means we're removing some of the leverage with that. And if you carry that far enough and the economy, and the state run without needing people, but still optimizing the metrics that they were given, like profit or efficiency, well, with no people remaining for them to correct them, those metrics could stop serving those people.

[12:25] Now, the safeguard for this is, well, basically just human insight requirements, rules that keep a person responsible for checking, overriding or stopping high stakes AI decisions. Now, the EU AI act that includes this for some high risk systems, such as hiring and credit scoring, but its coverage is narrow. There's a lot more to be done here. So those are the risks. How are we looking with these safeguards?

[12:53] Well, the fact is that interpretability and credibility, yeah, I mean, they're kind of at the research stage, it's still early. Chain-of-thought monitoring is only a partial solution and capability thresholds, well, those are voluntary. And human oversight rules are pretty narrow as well. So I think it's fair to say that concerns about AI safety are legitimate. And there is still a lot to do, there is no agreed upon solution yet, only a desire to get there, hence those 5% P(doom) numbers.

[13:27] Well, that was cheery. So, so what are your biggest concerns about the potential risks that AI brings? safeguards do you think will have the most positive impact? Let me know in the comments.
