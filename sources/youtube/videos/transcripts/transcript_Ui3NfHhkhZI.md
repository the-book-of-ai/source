---
video_id: "Ui3NfHhkhZI"
title: "Skills vs. Subagents: How AI Coding Agents Divide Work"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-12-31
url: "https://www.youtube.com/watch?v=Ui3NfHhkhZI"
duration: "PT13M32S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] Skills and subagents are two ways an AI agent can divide up its work, and they look a little bit like they do the same job, which is to say they assist with an AI agent to basically complete a task. Task might be generating code or planning and coordinating work across a larger task. So when should the AI agent use skills and when should it spawn subagents instead?

[00:31] Well, I'm going to base my answer around just one thing. And that one thing is the context window. Now this is everything that really the main agent gets to see. And it all lives in the context window here. So that includes a bunch of different things.

[00:54] For example, it includes the back and forth conversations with the AI agent and potentially the user as well. It also contains all of the files that are read by the agent. It also includes all of the command output of all the commands the agent has run. And I'm going to frame skills and subagents around what goes into this context window and what stays out of it, because a well managed context window helps an agent stay focused on user intent.

[01:30] So let's start with looking at skills and what a skill is and how it might work with this context window. Now a skill is just a a folder with a with a markdown file in it called skill.MD. So for example we might have a skill here and its name might be test-conventions. Now at the top of that skill file we've got the the name. So that's the test-conventions name.

[02:02] We've also got a more wordy description of what this skill does, or something like how this team writes and runs tests. would be a description. And then there are the actual instructions as to how to perform the skill as well. And an agent might have dozens of these skills, all of these skill.MD files here that it can pick from. So at startup, the AI agent loads just the name and the description of each of these skills.

[02:38] Then when a request comes into the agent, like to fix some test cases, the agent matches the request to a skill. So in this case it might match the test-conventions skill and then it will load that skill into the context window. So we will load in here the skill.MD file from this particular skill into the context window.

[03:08] And if this skill folder holds extra reference files, they only get read if the instructions point to them with a pattern called progressive disclosure. So skills add information in to a context window to help an AI agent complete a specific task that it's working on right now. That's skills.

[03:31] What about subagents? How are they different to skills? Well I think we can say that a subagent, it kind of works the other way around because here the main agent spins up separate agents. So for example, you may spin up an agent here called explore. And the explore agent searches a code base.

[03:57] Or maybe we have a agent here called Test Runner for executing unit tests, that sort of thing. Things that it can spawn separately. And each one of these agents gets its own context window. So in here there is a dedicated context window just for that agent. So the the main agent sends the task here to a subagent. And the sub agent gets its own system prompt in its, its own set of tools.

[04:30] And it goes off and it does the work recording everything in its own context window, its own subagent context window. And then what comes back to the main agent is just really a summary of the output of that subagent, or effectively the results of the task. Now subagents can also run in parallel.

[04:53] So three of them can look into three different things at once. And that's really the the core split here a skill brings knowledge into agents context window and a subagent... well a subagent keeps most of its work out of the main agent's context window. All right. So let's kind of put this to work on a real task. So you can really see what I'm talking about. Let's say the request to the agent, specifically the thing, the goal this agent needs to complete is to fix the failing tests.

[05:26] So which part of that job are we going to do with skill files. So, skills. And then which part of that job are we going to do with subagents. It's of course a bit of both. So let's take a look. Let's consider first of all of course the the context window. Because I said kind of everything revolves around this context window.

[05:54] So this is the agent's context window here. And we've gotta decide which skills and subagents are gonna stuff stuff into the context window. Well first the agent needs to know how this team does its testing. So which testing frameworks should we be using in this particular case and how do these tests get named, and what command is used to run the test suite, all that sort of very specific stuff.

[06:21] Now, fortunately, that's all written down. You might remember we have a skill called the test-conventions skill, and the agent needs those rules in context, next to the code it's about to change. So thanks to that skill we can just take that information, put it into the context window here. And now in this context window we have got the test team conventions loaded in.

[06:51] Next the agent needs to find the code involved. And that could mean searching through hundreds of files, most of which turn out to have pretty much nothing to do with the problem. And that's not something we really want to stuff the agent's context window with, given it could distract the attention mechanism of the agent. So that's a job for a subagent. And we already talked about that one, that's called the explore subagent.

[07:21] It does the searching in its own context window. And then it hands back a short list of relevant files. So now this context window contains only the files relevant for this AI agent. And a test run can produce thousands of lines of output where the useful part is maybe only a handful of lines long. So that's why we want to also look at farming this out to another agent, which we'll call the test runner subagent.

[07:54] its job is to run the test suite. Its job is to read the logs and then to report back any test failures. So its job now is to send back just the test failures to the main agent. And at this point, the agent is now finally ready to kind of do its work on its own, which is to say, to make the fix. So the agent's context window now has conventions from the skill.

[08:20] They're here. It has the relevant files from explore. They're here and it has the failures from the test run They're all stored here. All the stuff that will help it complete its task. What it does not have is a context window filled up with distracting search results and log output that was generated along the way. Now, there's actually one more subagent worth adding here that is a verifier subagent.

[08:49] So once the main agent says it's done, a fresh agent with its own context window checks whether the tests really do pass and it does that by storing test verdicts here into the context window as well. And a subagent is a good choice for this work because this subagent didn't write the fix, it was this agent that wrote it. So this subagent isn't grading its own homework, so to speak, oh what I want to point out also where skills and subagents can work together.

[09:21] Now this test runner subagent here has a job of its own that needs some knowhow. Like how to triage log files. Now, the main agent doesn't need to know anything about that so that knowledge can go into a separate skill. So let's say we have a skill here called log-triage. And then when the subagent starts up that skills instructions will be placed in its context window. So log-triage instructions now appear here alongside its task.

[09:53] So the main agent loads the test convention skill to write the fix. And then the test runner here loads the log-triage skill to read the results. Each agent carries only the skills it needs to do its own job. So skill or subagent... I mean I think we've seen it kind of depends. So I've got some better questions like does the agent need know-how? And by that I mean is there a procedure or a set of rules an agent needs to follow that it wouldn't otherwise know on its own.

[10:30] If, yes, that knowledge goes into a skill. So skill if it does need that. But if the model already knows how to do the job, or it's a one-off that's unlikely to be repeated, then you probably don't need a skill and we could just provide that information another way. Like just by putting it into a one-time prompt, for an example. So that is my vertical axis.

[10:58] At the bottom here we've got no meaning, no skill. And at the top we've got yes, saying yes a skill is needed. The second question we can ask is should the work happen somewhere else? So if the work produces a lot of noisy output, meaning stuff that can quickly fill up the context window, or if it can run in parallel with other work, or if it needs an independent check, then it belongs in its own context window. And we now know that is when we are talking about a subagent and that is my horizontal axis.

[11:43] So along here we've got no at the bottom again that says no subagent is needed. Yes. That says that it should happen somewhere else in a subagent rather than in the main context window. So if we put these these two axes together what we actually get is four quadrants. So what goes into the other two quadrants?

[12:11] Well, bottom left this says neither. So the agent already knows how to perform a task. And the work belongs in the main context window. So the main agent would just do it in that case we don't need skills, we don't need subagents, and that covers plenty of everyday requests. And then at the top here we can say that actually we probably need both.

[12:41] So this would be a subagent that preloads a skill of its own. Like that test runner with its log-triage skill. So a skill gives an agent the specific knowledge it needs, while a sub agent gives part of the work into its own focused environment and then used together, they can help AI agents plan, coordinate and validate complex development work without overwhelming the main context window.

[13:10] So which jobs have you built skills for and which jobs are you handing off to subagents? Let me know in the comments.
