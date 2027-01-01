---
video_id: "iZX6d0OdZys"
title: "What Is MLflow? Tracing AI Agents & LLM Workflows"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-09-17
url: "https://www.youtube.com/watch?v=iZX6d0OdZys"
duration: "PT9M38S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] You're running a multi-agent application with agents taking on different tasks and passing information to one another. And something breaks. Maybe your user gets a wrong answer or no answer at all. And so you do what you've always done, and you open up your monitoring dashboard. Everything looks fine. HTTP request, error rates, response times.

[00:25] You probably see something like this. We're going to name this agent our CEO agent. And it says 200 OK, and then it took 2.3 seconds. But your user got the wrong answer.

[00:49] And so just knowing that a request happened here is not useful enough. With a multi-agent system, you need to be able to see if your agent maybe called the wrong tool or if an MCP server returned empty data, along with many other concerns new to this AI era. Like, did three out of my five LLM calls, burned tokens on a prompt that nobody's looked at in months. So today we're going to go beyond request level monitoring and into proper LLM observability.

[01:29] For multi-agent systems. And to do that, we're going to use MLflow. So MLflow is an open telemetry compatible platform that captures inputs, outputs, and metadata from every step of a request that occurs after our user here. Sends in the request. By the end of this video, you'll know how tracing works, how to evaluate agent quality using LLM judges.

[01:57] And in the end, I'll share a few configuration choices that separate a demo from a production level deployment. Let's ground this in an example. You've built a mortgage lending application. Users can chat about their needs and the system tells them what loans they qualify for. And under the hood, it's a fast API.

[02:24] Routing to five different agents that all have different personas. A prospector, a borrower, a loan officer, an underwriter, and a CEO assistant for internal analytics. These agents can call on different tools like databases. LLMs, MCP servers, and all of this happens before our user gets a response back.

[02:58] Let's talk about what hides in the gaps here that we're trying to catch. First up, silent tool failures, where an MCP tool returns empty data and the agent proceeds anyways and confidently answers from incomplete information. Yikes. Next. Cascading latency, where a slow database query delays an LLM call, which delays the response, and you can't tell which link in the chain is the bottleneck. Next, context overflow.

[03:27] The agent stuffs too much into a prompt. The call fails with a cryptic error, and the user sees a generic timeout. And then finally, the big one, nondeterminism. The same question produces different results run to run, so the bug won't reproduce itself on your laptop. Nondeterminism means no quality baseline, proving that your agents give consistent and accurate answers. And in a regulated domain like lending, that's a compliance problem.

[03:56] MLflow's core observability primitive is the trace. The trace is a complete record of one request. Now the trace is composed of individual spans. Now, these spans... Are a single LLM call, a tool invocation, a database query organized into a parent-child tree that shows what called what with what inputs, with what outputs, and how long each step took.

[04:23] Plus, you'll get token counts, per-step latency, tool parameters, prompt completion pairs, and database results. You can tag these traces with the individual user and session IDs. So you can pull up individual users' sessions and replay an agent's decision path. But before you even get to that point, during the inner loop of AI development, you can work in a notebook that allows you to tweak prompts, run evals, etc, with fast feedback before you actually get to users hitting your system.

[04:56] So far, we've talked about MLflow's deterministic scores. Some are regex checks, exact match, latency thresholds, but another modern evaluation framework for the non-deterministic era is LLM as a judge scores. Now, you can use a second model with MLflow to grade your agent's output against defined criteria. This criteria could be tool call correctness.

[05:26] Did the agent pick the right tools for the question? To call efficiency. Did the agent get there in a minimal number of steps or in calls, or did it wander? Relevance, did the response actually address what the user asked? Safety, is the response appropriate? And then finally, guidelines.

[05:50] You can write your compliance requirements as natural language instructions via the guidelines. For our mortgage assistant, that might say, be helpful, never promise a rate. Keep it professional. Another cool feature is the prompt registry. So if you find a system prompt that's worth an A+, you can register it with version control for these system prompts that you can think of like Git. Now that we have a strong conceptual understanding, let's talk about four rapid fire tips that separate a notebook demo from a production deployment.

[06:24] First. Give the tracking server a real database. The default file-based backend is fine on your laptop and falls over with concurrent writers. Point --backend-store-URI at Postgres or MySQL before your team shares an instance and put artifacts on object storage. If you're on Kubernetes or OpenShift, run it behind an auth proxy.

[06:53] MLflow ships with no authentication story of its own. Turn on async trace logging. In production, you don't want trace exports sitting in your request path. MLflow supports asynchronous logging, so spans ship in the background instead of adding latency to every user response. Under heavy traffic, add sampling. You rarely need 100% of traces once the system is stable, but you always want 100% errors.

[07:20] Third. Thank you. Pick your judge model deliberately. LLM judges default to a hosted OpenAI model, but in enterprise or air-gapped environments, that can often be a non-starter. So point the judge at your own endpoint instead. And remember, every judge call is an LLN call. So if you score a 500 example dataset with five judges, you've made 2,500 inference requests. Budget for it, and lean on deterministic scores wherever a regex would do.

[07:51] Fourth Evaluate and CI, not just in notebooks. The inner loop is where you iterate, but the payoff comes when the same scores run automatically on every prompt or agent change. A quality gate, exactly like unit test. The prompt registry plus versioned eval runs gives the audit trail. Wiring mlflow.genai.evaluate parentheses into your pipeline gives you the enforcement.

[08:18] MLflow tracing is built on open telemetry, the industry standard. It plays very nice with others. Your traces aren't locked in. You can dual export to Jaeger, Grafana Tempo, or whatever backend your platform team already runs. MLflow integrates with dozens of LLM providers and agent frameworks as well. And for supported frameworks, it's one line. Mlflow.langchain.autolog Call that once it's start up, and every lane chain and lane graph operation, LLM calls, tool invocations, agent decisions, gets captured automatically.

[08:59] No changes to your agent's logic. So if you've got custom Python glue code between frameworks, decorate it with at mlflow.trace. And it lands in the same tree. Hope this was helpful. If so, like and subscribe. And I wanna know, what's the weirdest silent failure an agent has ever gotten past your monitoring? Drop it in the comments.

[09:25] Thanks.
