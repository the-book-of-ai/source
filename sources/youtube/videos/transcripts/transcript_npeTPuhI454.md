---
video_id: "npeTPuhI454"
title: "Recursive Self-Improvement: What's the actual evidence?"
channel: "Julia Turc"
channel_id: "UCMUy_WsUIYbM_hKR9drb9dA"
published: 2026-12-07
url: "https://www.youtube.com/watch?v=npeTPuhI454"
duration: "PT21M7S"
language: "en-US"
caption_source: manual-subtitles
method: yt-dlp+python-regex
---

[00:00] Shortly before their IPO, Anthropic amended their official documents to say " We may imminently meet our definition of dramatically accelerated progress attributable to AI." They're referring to recursive self-improvement, or RSI, the idea of an AI model that trains an even better AI model that trains an even better AI model, and so on until we run out of atoms in the universe or something.

[00:27] It's a sci-fi idea that Anthropic claims it's becoming reality. On the one hand, doomers are feeling physically ill, calling it reckless and unacceptable. On the other hand, Anthropic's competitors are skeptical. They're pointing out that Anthropic has increased their R&D spending five times last year, but their progress has only improved two times. They're calling it glorified AI assistance instead of RSI.

[00:56] Now, look, I don't belong to any of these two camps, and I have no financial incentives. I just want to know what public evidence is there? Are we at the beginning of RSI, or is this just regular automation? The idea behind RSI is generally attributed to British mathematician Irving John Good, who used to work on cryptography with Alan Turing. In 1965, he used the term "the intelligence explosion" to describe the endpoint of RSI.

[01:25] An ultra-intelligent machine could design even better machines. There would then unquestionably be an intelligence explosion, and the intelligence of man would be left far behind. Thus, the first ultra-intelligent machine is the last invention that man need ever make, provided that the machine is docile enough to tell us how to keep it under control. People also refer to the intelligence explosion as "the singularity", which was popularized by sci-fi author Vernor Vinge.

[01:54] Think of RSI as the mechanism that can lead to singularity, a system that improves itself and then takes the improved version to improve itself again. In practice, RSI is a little bit like AGI in the sense that nobody really agrees what qualifies and what doesn't, and that's because RSI is not a binary. It's a spectrum or a multidimensional space. I personally like to think of it in terms of two dimensions.

[02:20] One of them is autonomy. How involved are humans in the improvement loop? And the other one is feedback strength or loop gain. How much does each improvement fuel the next one? The loop gain sounds a bit abstract, so let's take a concrete example. You know tower cranes, the ones you would normally see next to a skyscraper. A crane builds itself recursively.

[02:43] It picks up a steel segment, stacks it on top of the others, and ends up taller. And because it's taller, it can now lift the next segment even higher, so it's self-improving its height. Specifically, when it goes from N to N+1 blocks, the improvement is one block, so the improvement gain over its previous version is 1/N. The loop gain is the ratio of two consecutive gains.

[03:10] For the crane, that is N over N+1. As the crane grows taller, its loop gain grows, too. But even if there were no physical constraints and the crane could grow indefinitely, its loop gain would still converge to one without ever reaching it. It turns out a loop gain of one is the singularity threshold. Below that, progress slows down, but above it, the system accelerates towards the top right corner of the plot, where we find the singularity.

[03:40] This doesn't mean that a crane barely dodged the singularity. It never stood a chance because its autonomy is zero, being fully operated by humans. Now let's go to the other extreme and take humans out of the loop. For example, an optimizing compiler translates a programming language like C++ into machine code, but also makes it run faster in the process. Say our original compiler C1 is slow because it was built with a basic compiler.

[04:09] If you feed C1 its own source code, you get a new compiler C2, say, 50% faster. If you repeat the process, C3 is now identical to C2. The first round made the compiler faster, but not better at optimizing. So there's full autonomy, but the feedback strength drops to zero after one round. If we set autonomy to zero but increase the feedback strength, we'll find science, where discoveries build on each other.

[04:37] For example, the first transistor was built in 1947. Transistors made computers small, fast, and cheap. Engineers used those computers to design smaller transistors, which made even faster computers, which helped design yet smaller transistors. The loop kept going for decades, though it's now slowing down as transistors approach the size of atoms.

[05:02] So science sits well above the crane, but not to the absolute top. Zooming out, this lay of the land gives us a new way to picture singularity. It's fully automated science. The spark that reignited the interest in RSI in recent years is AlphaEvolve, a coding agent published by Google DeepMind in 2025. AlphaEvolve focused on narrowly scoped problems like the kissing number.

[05:28] Given a sphere like this red one in the middle, how many non-overlapping spheres of the same size can touch it? In 2D, the answer is six, and in 3D it's 12. In 11 dimensions, mathematicians managed to arrange 592 spheres without knowing if it's possible to fit more. AlphaEvolve starts from a very basic human-written algorithm for the kissing number, like the one I made up here.

[05:56] This initial program is stored in a database of candidate solutions which are scored with unit tests. My naive algorithm passes only two out of a hundred. This database will keep growing as AlphaEvolve proposes more solutions in a loop. At the start of each loop, AlphaEvolve picks one candidate to, quote-unquote, "evolve." The selection algorithm itself is hard-coded by humans. It's a heuristic that balances exploiting solutions known to score well, like this candidate, versus exploring riskier paths that might or might not pay off in the future.

[06:31] Once a candidate is selected, AlphaEvolve calls Gemini to modify it, score it, and add it to the database. For the kissing number problem, AlphaEvolve managed to fit one extra sphere in 11 dimensions, bringing the lower bound to 593. Since then, two other research labs independently pushed it further to 604. Now, this doesn't particularly scream RSI, and in fact, Google never used that term.

[07:01] Yes, an LLM makes improvements in a loop, but to an external algorithm, not to itself. But it gets closer to RSI when AlphaEvolve is applied to tasks that help build LLMs. For instance, AlphaEvolve optimized a matrix multiplication kernel used to train Gemini, reducing training time by 1%. If you squint at it, this is basically Gemini improving Gemini.

[07:26] Granted, in the RSI space, it's still about as far from the singularity as it gets, but it's not zero on either axis. Regarding autonomy, the LLM did find the improvement, though humans chose a problem, wrote the starting program and unit tests, designed the loop, and trained the next Gemini. Regarding feedback strength, cheaper training leaves a little more compute for the next Gemini, which in turn powers a better AlphaEvolve.

[07:54] In the past year, researchers have been inching away from this corner. One of the papers that's gotten a lot of public attention is Dream-RSI from Google and the University of Maryland. Despite its grandiose name, it's mostly an incremental improvement to AlphaEvolve along the autonomy axis. Remember that at the start of each loop, AlphaEvolve picks an existing candidate to build on using some heuristic written by humans.

[08:21] Dream-RSI lets an LLM rewrite that heuristic. In addition to the problem solver loop, there's an additional one for the selection algorithm. An LLM proposes a change to its code. To evaluate it, you would normally have to rerun the entire solver loop and observe the score on the end task. But doing this repeatedly is very expensive.

[08:44] Instead, Dream RSI tries out this new selection algorithm on the old database of solutions and judges it based on how good of a problem solver it selects. This process is called dreaming, and it's a nod to an earlier series of world models called Dreamer, which I covered in a previous video. Dreaming goes on in a loop for a few iterations. The best selection algorithm is then promoted as the search heuristic for the second loop.

[09:13] Compared to AlphaEvolve, Dream-RSI is a bit more autonomous since it improves its own search heuristic, but the feedback isn't any stronger. The thing that improves is the search strategy, not the LLM that proposes new solutions. So despite proclaiming itself as RSI, it sits very close to AlphaEvolve on our plot. A fairer attempt at self-improvement is the Darwin-Gödel Machine, or DGM, published at ICLR in 2026 by researchers in Canada.

[09:43] Here, a coding agent rewrites its own harness. That's the orchestration code around the LLM, including system prompts, tool calls, and workflow logic. To be clear, the underlying LLM never changes. I'll use the term "agent" to mean a frozen LLM wrapped in one of the candidate harnesses. So in contrast to AlphaEvolve, the database stores harnesses instead of solutions to some external task.

[10:11] Other than that, the loop is quite similar. Step one, pick a harness from the database. Step two, wrap the LLM with the selected harness and let this agent rewrite its own harness. For the first time in this video, this is truly self-referential. Step three, evaluate the new harness on an external benchmark like SWE-bench, which contains real GitHub issues.

[10:36] The new agent proposes fixes for these issues and is scored based on how many of them it gets right. Then the fixes are thrown away, and the harness is stored with its score. Here's an example of how DGM improved its harness. Its original file editing tool didn't allow partial edits to a file. The agent could only provide a path and a full replacement text.

[11:01] So even just to flip a minus into a plus, it would have to regenerate the entire file, risking unwanted changes in the process. So DGM extended its editing tool with a function that replaces a string in place, thus reducing hallucinations. When tested on 200 tasks from SWE-bench, the DGM agent went from fixing 20% of the issues with the initial naive harness to fixing 50% of them.

[11:30] This improvement is significant. But to judge the feedback strength in the context of RSI, it's important to ask the following question: Does one harness improvement make the next one easier to find? In step two, the agent that proposed the rewrite was using the newly selected harness. As a control experiment, what if the rewriting agent kept its harness frozen at v0?

[11:56] Now, we have two independent agents, the core problem solver, which keeps evolving, and the rewriter, which stays fixed. With this setup, the final DGM scored 39% on SWE-bench instead of 50%. So an evolving harness does make the next improvement easier to find. The loop gain is above zero. But nothing here shows it's above one.

[12:20] The best human-designed open source harness at the time scored 51%, so DGM barely matched human engineers. For stronger feedback, we would also have to update the LLM weights, not just the harness around it. But doing that on every loop iteration is very challenging. Ideally, we would let the LLM edit its own weights in place, literally let it inspect its parameters and change this 0.5 into -0.2.

[12:49] But no human or LLM understands the weights well enough to do that. The more realistic path is to change the LLM weights through training. That's a model that trains a better model, that trains an even better model, and so on, possibly to infinity. Currently, this is extremely resource intensive, and one iteration in the loop takes months, which means only the frontier labs can afford it. Given the high stakes and intense competition, they're generally very secretive and the information trickles down to us through curated blog posts.

[13:22] In May 2026, Anthropic published a blog post specifically about RSI. At the time, their position was, "We are not there yet, and recursive self-improvement is not inevitable, but it could come sooner than most institutions are prepared for." I find this phrasing very convenient because it tells everybody what they wanna hear.

[13:45] It reassures the public that Anthropic will press the brakes if needed be. It tells investors that Anthropic is in the lead and also scares lawmakers enough to push for regulation, which would kill competition. Anyway, the post makes a series of claims about what Claude already does inside Anthropic and mostly portrays significant acceleration on the autonomy axis. As of May 2026, more than 80% of the code they merged was written by Claude.

[14:15] On the hardest internal tasks, the open-ended ones, Claude's success rate went from about a quarter to about three-quarters in six months. And in one of the experiments, a swarm of agents ran an open-ended research project by themselves, beating two human researchers. So that was the autonomy axis. On feedback strength, the evidence is less convincing.

[14:38] Anthropic engineers merge eight times as many lines of code per day compared to pre-2025, and their researchers estimate they get about four times as much done with the latest model. While Anthropic admits that both numbers are an overestimation of real productivity, this paper funded by METR uses the 4x self-reported number to gauge how close Anthropic is to the critical threshold, which they call self-sustaining acceleration.

[15:07] They never calculate the loop gain specifically, but based on their calculations, I've derived it to be 0.6. Now admittedly, 0.6 sounds quite high, but the biggest question is whether progress will continue at the same rate. I really like this quote from Francois Chollet. He's the creator of Keras, a deep learning library, and the ARC AGI benchmark. In a 2017 blog post, he wrote, "Exponential progress meet exponential friction."

[15:36] In the real world, exponential progress always seems to hit some sort of ceiling. For instance, chips followed Moore's Law for five decades, doubling the number of transistors every two years until they didn't. You can only go so small before hitting atomic level limitations. I personally expect similar bottlenecks to kick in on the feedback strength axis before a sci-fi intelligence explosion, and the most obvious one is compute.

[16:04] This report from Epoch AI estimates that training compute for frontier language models has been growing at 5X per year since 2020. But the aggregate computing power of AI chips sold grows only 2.5X a year. So demand grows 2X faster than supply. To close that gap, AI-discovered optimizations would have to halve the computing bill every year.

[16:30] But the best public example that we have, AlphaEvolve, reduced Gemini's training time only once by 1%. And the supply chain itself is quite fragile. Almost every advanced chip in the world, including Nvidia's GPUs and Google TPUs, are manufactured by the same company in Taiwan named TSMC. Not to jinx it, but imagine what would happen if China found a way to block US companies from working with TSMC.

[16:59] Another bottleneck on this dimension is the fact that for any task, solution ideas are harder and harder to find with each iteration. Think about the Darwin-Godel machine, which improved its harness by letting an agent replace a string in place instead of rewriting the whole file. That was a significant gain, but it was a low-hanging fruit that can only be picked once.

[17:22] This is the opposite of strong feedback where every improvement makes the next one easier to find. In general, AI is very good at hill climbing, but at least from what we're seeing publicly, it's never made discoveries that are a step function, like the next transformer architecture. As Anthropic admits, AI is rarely advanced by eureka moments. Now, imagine for a second that none of these bottlenecks exist.

[17:48] We have infinite compute, infinite data, and infinite solution ideas. In this scenario, training is basically instantaneous and free. Even so, full autonomy is still hard to imagine. For all the systems on this plot, including the frontier ones, humans choose the tasks and provide the scoring functions. This includes the unit test that counts the spheres for AlphaEvolve or the SWE-bench dataset for the Darwin-Godel machine.

[18:17] Somebody has to provide the hill to climb. Even Anthropic concedes this in their blog post. An area of human advantage for now is research taste and judgment, including choosing which problems matter, which results to trust, and when an approach is a dead end. To be fair, there are some scoring functions that are universal across tasks and don't require further human intervention.

[18:42] For example, the loss on a held-out set. But beyond a certain point, it's unclear if they still correlate with usefulness. Just a few days ago, METR looked at the held-out losses that OpenAI published for thirteen of its GPT models. The held-out dataset is from OpenAI's internal code base, so take it with a grain of salt. Since early 2026, the loss has been falling about seven times faster than before.

[19:08] Yet, OpenAI's scores and public benchmarks haven't been increasing at the same rate. So an AI that blindly optimizes some proxy metric in a loop can't tell without human guidance whether it's making progress or just spinning its wheels. And even humans might run out of quick verifiable problems to solve. Once we're done with mathematics and computer science, which are conveniently theoretical and digital, we'll have to deal with the real world, which is slow.

[19:38] Testing a cure for cancer or understanding the effects of government policy takes a lot of human years, and no amount of compute will shorten that timeline. And finally, the thing that doesn't fit very neatly on my 2D plot are social, political, and economic issues, which I'm sure you're painfully aware of. Things like the public opposing new data centers and potentially voting for an administration that is less AI friendly, or an economic downturn which could break the circular financing that has been feeding the frontier labs and could even bankrupt them, a sort of third AI winter.

[20:18] I know I'm painting a very pessimistic picture here, and it's definitely not the complete picture, but there's so many people out there portraying this unbounded acceleration to infinity that I felt the need to counter it a little bit. Now, that being said, just because we're not heading towards some sci-fi singularity doesn't mean that there aren't real safety concerns. Cryptography and cybersecurity are still under threat, even if the intelligence explosion is not some exponential growth but just linear.

[20:49] Regular acceleration with a little bit of negligence and greed can still have disastrous effects. But it's the holiday season and I really don't wanna end it on that note. If you're like me and you celebrate Christmas, I hope you'll find the time to reconnect with family and your own humanity. Merry Christmas!
