---
video_id: "-Mip_TAht3M"
title: "BMAD vs. GSD: Which Is Better for Agentic Coding?"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-12-14
url: "https://www.youtube.com/watch?v=-Mip_TAht3M"
duration: "PT9M8S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] Agentic coding is so easy when the task is small. Write this function, fix this bug, update a test, dead simple. But when you start asking it to develop entire applications in an afternoon, that's when we start to run into some trouble. The bigger the task, the harder it gets to produce reliable results. Plans break down, context is lost, and you can forget about that initial goal or vision you had, that disappeared 12 turns ago.

[00:29] BMAD and GSD are two frameworks that attempt to solve these problems. These are agent frameworks in the same sense as LangChain, CrewAI or AutoGen. They're more like methodologies for agentic development, using structured prompts, roles, and workflows to organize how coding agents approach work. Both are fundamentally trying to answer the same question. How do you give an agent the right amount of structure and context to reliably get from intent, to plan, to execution, to verification.

[01:07] Let's look at how BMAD and GSD each do that, and which one you should choose for your next big coding project. BMAD stands for Breakthrough Method for Agile AI-Driven Development. While that name is a mouthful, its core idea is quite simple. Before building anything, take the time to figure out exactly what you're building. BMAD uses prompting to break out the planning process across specialized role-based AI agents.

[01:35] Instead of having one agent you throw everything at, you have agents acting as a full agile team. A business analyst to brainstorm and research, product manager to set requirements, UX designer for experience, system architect for architecture decisions, senior software engineer for coding and testing, and a master test architect, obviously for test and risk.

[02:05] Now you may be thinking, this is one awesome agile team, but how does this actually solve those problems we were talking about? Won't each of these roles still run into issues, with losing context and intent, and generally staying on task? Well, BMAD's success actually comes from its heavy focus on spec-driven development. We create a single source of truth for what to build, and how to build it.

[02:32] Kind of like a blueprint, or a contract that the agents can keep coming back to. Instead of expecting one conversation to remember all requirements and decisions, we create artifacts. Every AI agent downstream can share these optimized specific documents of what it needs to achieve. We deliberately build the exact context an agent will need, before asking it to execute.

[02:58] In BMAD, those dedicated agents collaborate to produce consistent PRDs and architecture docs. These further get broken down into detailed, implementation-ready specs and development work. By the time any agent starts coding, it shouldn't have to rediscover that initial vision or architecture or requirements. Those decisions have already been made, documented and are easily available when the agent needs them.

[03:26] That's been a trade off. It spends more time planning and making decisions up front, so the agents have less to rediscover or guess during execution. And that brings us to GSD. GSD is trying to solve that same context problem, but focuses more on what happens during execution when context keeps growing. GSD stands for Get Ship Done. We need enough context to keep the agent grounded, but at what point does adding more context stop making the agent better?

[04:02] Eventually, more context becomes more noise. As a coding session grows, requirements, architectural decisions, documentation and multiple follow ups or iterations, all accumulate in the same context window. Pretty soon, these requirements and decisions we worked so hard to preserve, will compete for attention with everything else that comes after, causing the model to silently drift. Let's visualize this.

[04:27] If I verbally tell you to get me a Granny Smith apple from the store, that's a pretty easy task to remember and execute. But what if I add in a lot more grocery items? Change a few halfway through. Tell you about all these complex recipes we're making and keep making small talk with you. The apple is still somewhere in your memory, but now it has to compete with all that other information. Maybe you bring me a red delicious apple. Maybe you forget to get me one at all. Model context behaves similarly.

[05:01] As context grows, agents can lose sight of the initial task, barrier requirements and contradict important decisions. GSD focuses on controlling how much context an agent has to reason over at once for the task it's doing right now. Just like BMAD, it also uses spec-driven development and planningto organize and capture important information. But GSD breaks the implementation into smaller, specific pieces of work and delegates these intensive tasks into new, fresh context agents, while the main session is able to stay pretty clean.

[05:45] These specs aren't only valuable as plans. They help us externalize context and reconstruct the right information for each piece of work, rather than remembering the entire project from beginning to end. And that's an important lesson for any agentic coding system. Good context engineering gives an agent the right context, at the right point in the workflow Now you have an understanding of BMAD and GSD. So let's look at how they compare at structuring agentic development.

[06:18] Both rely on structure, planning, specs and combat context issues. However, BMAD puts greater weight on shaping the development process. It spreads accountability across defined roles, calls for explicit requirements and architecture planning, and artifact creation. For complex builds that demand close coordination and early decision making, this structure becomes essential.

[06:49] On the other hand, GSD emphasizes structuring the execution context. It also plans and captures specs, but it focuses execution on breaking down the problem into bounded tasks, separating into sub-agents for fresh contex and providing each step only the focused context it needs. This is more useful when the direction is already clear and the challenge is executing, without losing focus, as context grows.

[07:18] So which should you choose? Well, the right approach depends on how much coordination and context the work requires. Choose BMAD, when the work is complex, or already has enough ambiguity to demand more upfront coordination and intricate planning. Choose GSD, when the direction is clear and the complexity lies in executing without context rot. In fact, choose neither of them when you want to execute small, well-understood tasks.

[07:48] A framework should remove complexity. Why deal with the overhead on a single in context edit? More structure can give us more control, but every artifact or agent handoff introduces overhead. The methodology needs to fit the problem. The bigger takeaway isn't whether BMAD or GSD is better. The fact that the methodologies like this are emerging in the first place, highlights some of the challenges in agentic coding, multi-step planning, code base context, coordinated execution, and automated validation.

[08:24] BMAD gives us one way to solve these issues, GSD gives us another, and there are many other variations across platforms to explore. But as coding agents take on larger parts of the SDLC, and coding shifts from one-shot generation to sustained agentic work, choosing how we structure that work, becomes increasingly important. We must balance a trade off between more structure and control versus more risk and simplicity.

[08:52] As agentic coding, tools are becoming an engineering decision of their own.
