---
video_id: "ueLPr_YjAnY"
title: "DevSecOps for AI Coding Agents: Why Scanning Isn’t Enough"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-12-07
url: "https://www.youtube.com/watch?v=ueLPr_YjAnY"
duration: "PT11M1S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] When you think about AI software development, I'll bet your head goes immediately to code generation, right? It's like we all just got a hotshot AI intern assigned to us that loves nothing more than just cranking out code. But lately, it's starting to do a lot more than just spit out programs. Because agentic systems now can do things like modify files. They can introduce dependencies. They can execute commands, interact with tools, run tests.

[00:30] They can find security vulnerabilities, and even perform multistep tasks that run across the entire development workflow. So, that's a very different world from just simple code snippets. And that means our eager and intelligent AI coding intern is gonna need some adult supervision. That's because as AI systems gain more autonomy, the challenge becomes much larger than just asking whether the generated code is secure. Now we have to think about governing everything the AI can do throughout that development process, because now the problem space just got a whole lot larger.

[01:11] So, how can we work our way through all of this complexity? Turns out we've already had an approach that we've been using for years, and it can be applied to this new domain. And it's called DevSecOps. Its development, security and operations all brought together. Let's see how we can expand this old idea to cover AI pipelines, as well. DevSecOps is an approach to software delivery that integrates security throughout the entire software lifecycle, rather than treating security as a final checkpoint that happens just before deployment.

[01:48] The goal is simple. Build software quickly, but also securely and reliably. Historically, developers would create software and then they would hand it off to the security team near the end of the process. And that often resulted in delays, rework, security findings, all of this stuff happening at the end, which is when it's the most expensive to fix. Oh, and by the way, it ends up bouncing back and forth between these two teams, just creating more churn.

[02:20] DevSecOps changes that model by making security part of development, testing, review, deployment, and operations from the very beginning. Think of it as a continuous process where teams build, test, fix, and deploy software while constantly validating that the changes meet both security and business requirements. Now, AI is starting to transform every part of that process and not just the code generation phase.

[02:51] Now, you might be thinking, but Jeff, didn't you already do a video on shift left security when you talked about getting security involved earlier in the development process? Well, if you thought that, then, thanks for watching. If not, let's just pretend you did. It's tempting to lump shift left with DevSecOps and use the terms interchangeably, but they're not exactly the same thing. Shift left asks a particularly relatively straightforward question, and that is when?

[03:21] When are we putting security in the process? When should it happen? And the answer, of course, is earlier. Shift it left in the process. Move security closer to development instead of waiting until deployment. Fixing bugs happens faster and at less cost that way. DevSecOps, on the other hand, asks a different question. How are software changes securely governed across the entire workflow?

[03:51] That includes things like control, validation, traceability, review, testing, and deployment. In other words, shift left focuses on timing. DevSecOps focuses on governance throughout the entire lifecycle. And that distinction becomes especially important when AI agents begin performing work from across multiple stages of the delivery process. When discussing AI-generated code, organizations often ask this.

[04:24] Is the code secure? Well, that's an important question, but with agentic AI, there's an even earlier question that we need to ask. Should this change even be allowed to happen in the first place? The concept is about control before action. Before we analyze an output, we need governance around the behavior itself. What files can the agent modify? What repositories can it access? What commands can it execute? What systems can it interact with?

[04:55] What approvals are required? Security shouldn't begin after the code has changed has been introduced. Security should begin before the change is ever made and should extend throughout the entire lifecycle. We need visibility into what actually changed, why it changed, and how that changed moved throughout the entire workflow. Let's walk through what a DevSecOps pipeline for AI-assisted development might actually look like. The first stage is to generate.

[05:32] This is where code configurations, scripts, infrastructure, definitions, all of that stuff is created. The next is scanning. Here we're going to identify vulnerabilities, secrets, risky dependencies, and policy violations. Then comes test where we are going to verify behavior, help identify regressions that have been introduced by previous changes, and make sure it's all working. After that comes review.

[06:04] And that's where we're gonna evaluate the code quality architecture, the maintainability and security concerns that have popped up. Then we validate by confirming the solution satisfies business requirements, operational requirements and compliance expectations. And then finally we deploy. The approved changes that we have just made, now they move into production through governed workflows. One important point, though, about DevSecOps, this process isn't a straight line, even though that's the way I just drew it.

[06:39] It's actually a feedback loop where we take issues when they're found. Those findings then are fed into the development process, the code is updated, tests are rerun, validation occurs again, and the process continues until all the requirements are satisfied. A common mistake is assuming that validation really means the same thing as scanning. Now, scanning is important because it helps us identify known vulnerabilities and insecure coding patterns and common misconfigurations.

[07:12] Some risk can't be identified just through looking for patterns alone. Many security issues depend on context. They depend on relationships across multiple files. They depend on business logic. They depend on architectural decisions that we've made earlier in the process. They depend on how multiple changes interact with one another across a code repository.

[07:37] Like I said, context matters. That's why effective validation goes beyond just scanning. It may include testing, dependency analysis, architectural review, contextual risk assessment, and how about this, human judgment. Yeah. As AI becomes more capable, some people assume humans are less important.

[08:04] In reality, the opposite is true. More agent autonomy should not mean less developer authority. So AI can analyze changes. AI can surface findings. AI can prioritize risks. AI can recommend next steps, but humans should retain authority over approval and merge decisions. The objective is, is not just autonomous software development That's not the real purpose.

[08:30] The real purpose, the real objective is this, trusted software development at scale. AI helps make people more effective, but final accountability should remain with humans. In other words, HITL , human in the loop. Securing AI-assisted development is fundamentally different from securing traditional development. Historically, security teams focused really on source code. That's what we looked at.

[09:01] Agentic AI expands the security attack surface dramatically. Now an AI agent can interact with files with documentation, developer tools, commands, dependencies, tests, and CI/CD workflows. The scope is much broader. That means security teams have to consider two separate dimensions. First, what the agent creates, and the second is what the agent is actually allowed to do.

[09:30] A secure AI pipeline requires governance around both of those. And here's the bottom line. AI can significantly accelerate software development, but modern AI agents do much more than generate code. They can generate multistep activities that go across theentire development workflow. As a result, DevSecOps for AI pipelines isn't just about scanning AI-generated code. It's about governing AI-driven software delivery. That means controlling what AI is allowed to do. It means validating changes in context, continuously feeding findings back into development, and ensuring that humans remain in the loop and have authority over key decisions.

[10:18] AI is great, but it's young and it's inexperienced, and it needs some adult supervision and house rules to follow. The goal isn't to slow AI down. The goal is to enable trusted software delivery. When DevSecOps is implemented effectively, security keeps pace with AI acceleration rather than becoming a bottleneck, and it's ultimately what we really need, as the eager AI intern cranks out more and more code, and we have more and more code to supervise.
