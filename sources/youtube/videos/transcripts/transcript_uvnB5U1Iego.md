---
video_id: "uvnB5U1Iego"
title: "ETL Isn't Dead: Why AI Agents Need Real-Time Data Pipelines"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-12-22
url: "https://www.youtube.com/watch?v=uvnB5U1Iego"
duration: "PT9M16S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] Have you ever had roommates who leave the AC running when it's 60 degrees out? Well, that's what I have to deal with, and I'd like to know when it's happening, while it's happening, so I can do something about it instead of finding out weeks later from the bill. To solve this problem, an AI agent could be used to track my AC usage, plus the temperature outside. When my AC is running high and the temperature is less than 60 degrees, want this agent to send me a text.

[00:34] Now say you're a data engineer at my utility provider, and your team has been asked to build that agent. To send a text, the agent needs to know about my account information, and it also needs to know the readings from my meter within my apartment. It also needs to know what the live weather is at that time. That information is in different systems, and data engineers have spent decades pulling it together using one of two common patterns.

[01:05] The first is batch, where jobs run in a ETL pattern. ETL stands for extract, transform, and load. These jobs run on a schedule, often once a night, and rebuild the required view each time. Batch only knows what happened up until its last run, so by the time it picks up that my AC is running, the night is over and the agent has nothing timely to tell me.

[01:30] The second way is called ELT or extract load, then transform. In this situation, you load raw data directly from your source into a target warehouse or lakehouse. For a lot of teams, that's the right call. And warehouse compute scales well, that gets the data in sooner, but every raw reading from every meter lands in the warehouse unfiltered and you're paying for every time you clean it, and every time that you join it, even if there's readings that you'll never use.

[02:05] The transform is also in the warehouse and it still runs on a schedule, so the agent is waiting either way. I've spent years working with customers who run both of these different patterns, and what I'm seeing is that more and more teams are relying on the transform being in between the extract and the load, like an ETL, without giving up the speed that they got from the ELT pattern. The transform is running on each reading as it arrives, so the view stays current, and what lands in the warehouse is already clean and joined.

[02:36] That matters because batch workloads were built for human speed. Someone read the report the next morning and if a number looked off, they were able to catch it before anyone acted on it. But an agent is working at machine speed. It acts the moment the data changes and there's no one checking it first. The way teams are moving the transform into the stream is by using an architecture pattern called a streamhouse. And it's the main reason that ETL isn't dead.

[03:11] As a data engineer, a stream house lets you write the transform once, run it on each reading as it arrives, and give the agent apps in the warehouse the same current view. A stream house runs five steps continuously: capture, transport, transform, govern and serve. Let's walk through what each one does for my agent. Capture picks up each change in the source system, as it happens. When my media reports a new reading, it gets written to the utilities meter database for me to then use.

[03:44] Capture uses something called CDC or change data capture, where every insert, update, and delete in that database becomes its own event. And each event is written to what's called a topic in Apache Kafka. A topic is a named stream for one kind of event, so my readings, accounts, and the weather each get their own. Transport moves those events downstream and wherever they need to go.

[04:10] Kafka stores those events in a topic, in a log, and keeps each meter's readings in the order that they were written. The events stay in the log after the read, so the transform, the warehouse, and anything else can read from the same events at their own pace. Transform cleans events, joins and reshapes those events into something useful, and that means that my agent can use the usage lined up with my account and the weather for that night.

[04:43] For the transform, we're going to be using something called Apache Flink, which is an engine that processes events as they flow. We'll come back to this one because this is where most of the change happens. Govern checks data against agreed rules before anyone uses it. Each topic has a schema or an agreement on what an event looks like. So for every reading from my meter, there's going to be an ID, the actual usage and the time. If a reading is missing the energy amount, it goes to something called a dead letter Q, which is a separate topic that someone can go in and try to fix that record.

[05:23] This is your reject path, and it's how you avoid creating work for yourself downstream. If an issue is caught in the source system or after the transformation, nothing downstream would ever see it because of this. Since no one reviews the data before an agent acts because we're working with machine speed, this is truly what keeps it from texting me, it keeps the agent from texting me over reading I can't, I can't trust. Serve hands those results to whatever needs it. In this instance, this is where my agent comes in.

[05:53] It reads the finished view and texts me when my usage is running high, and other applications can also read from that same view directly. We can also send this view to downstream warehouses for others on the application and analytics teams to use. That way, we're all working from the same numbers, including the agent and the warehouse. Now, if you've ever built ETL pipelines before, this is probably what it looks like.

[06:20] You've got your extract, which is your capture, you've got your serve, which is your load, and the transform sits in the middle, where it always has been. The ETL is still there, it just runs continuously instead of on a schedule. Now let's dig into that Flink statement, because that's really where the change happens. And let's see what's actually happening in there. Here is a version of a Flink statement written in SQL. Usage is my last 24 hours of meter readings, joined to my account by the meter and to the weather by my zip code.

[06:53] That's the same join that you would write in a batch job. This is the modeling line, where you decide what high usage looks like for this workload and define it once. Here, my usage counts as high when my last 24 hours are more than 30% over my normal, which is about my two week average. And this is the load into a table that I'm going to call detect. A batch job would run this once against whatever the tables looked like, when it started. And it would wait for the next run. This Flink statement keeps running continuously and inserts into detect, as each event gets processed.

[07:29] It holds the latest account and weather records on hand, so when a new reading from my meter arrives, it looks up my account and temperature right then, and updates my row. When my roommates leave the AC running on a mild night, let's say under 60 degrees in my last 24 hours climb over 30% above my normal, my row gets marked as high usage and the agent then sends mea text.

[07:54] The overall architecture is one that you already know, and the transform is still where the change happens. You'd also treat this statement like any other code that you ship. It lives in git, and a teammate reviews it as a pull request. You test it the same way that you would a DBT model and CI/CD practices can deploy it. That is DevOps applied to your pipeline, and it still works the same way here. We didn't run it as a nightly batch job, and we didn't load raw readings into the warehouse to transform them later.

[08:24] The agent is reading a view that was built from every change in the source systems, held to an agreed schema, and checked before it got there. With batch, a person had to catch a bad number before anyone acted. But an agent acts as at machine speed, so that check has to happen in the stream. That's what applying data engineering practices to streaming gives you a current trusted view of the system state, delivered through the stream house to agents and applications that need it.

[08:56] ETL isn't dead. Data engineers are applying it to streaming pipelines with a streamhouse, so AI agents get a current trusted view.
