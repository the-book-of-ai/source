---
video_id: "AM5A4yig7UY"
title: "How Does Medallion Architecture Deliver Real-Time Data to AI Agents?"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-12-27
url: "https://www.youtube.com/watch?v=AM5A4yig7UY"
duration: "PT8M1S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] If you work in data engineering, you've probably started already hearing this word "streamhouse". So why now? Most of us have built something like this on medallion architecture, refining data from bronze to silver, to gold. It works, but between every stage, there's a clock, a scheduled job, a wait.

[00:27] And for dashboards, that's fine. But for AI agents acting in real time, it isn't. That's the conversation streamhouse is starting. What if data never had to land and wait before it can be used? The way teams make decisions is changing. Foryears, the data processing model has been largely periodic. The business runs, did accumulates and people check in on it using BI dashboards and analytics tools to decide what to do next.

[00:56] Agentic AI is changing that loop. Instead of people periodically checking in and deciding what to do next, AI agents act continuously, responding as system state changes. shift changes what the data behind those decisions needs to look like and how quickly it needs to be ready. As that shift happens, we need to rethink the process of collecting, processing and delivering usable data to applications and AI systems so that it can act in real time and not just review what's already happened.

[01:27] So, like I said before. One common way to structure that process is the medallion architecture. We've seen these three layers bronze, silver and gold. Bronze is the raw data that came in from the source. Silver is the data that's been cleaned and enriched. And that can mean connecting and transaction to the right customer and adding information about their account. Gold is the business-ready data organized for a particular use, like reporting analytics or an AI agent.

[01:58] The idea is that data becomes more useful and ready to use as it moves through those layers. Instead of every application making sense of raw records on its own, it gets information that's already been prepared for downstream consumption. So far, so good. But how long does that take? In many implementations, each layer bronze, silver and gold runs on a schedule. Data lands and waits, a job processes it and then it waits for the next stage.

[02:26] Those waits can add up to minutes. They can add up to hours. And in a daily pipeline, a refined data view might still reflect yesterday's data. For a person reviewing a report every morning, the timing may fit how they work. But AI agents operate at machine speed. They can respond as events happen, and they need data that keeps up. A decision made in milliseconds can still be wrong if it's based on yesterday's information, and waiting isn't the only cost.

[02:58] Some batch pipelines rerun transformations over data they've already processed. Even when only a small portion is changed. That means they're spending compute and time repeating work. The opportunity is to process what's changed as it happens, keeping business-ready data current without repeatedly rebuilding it. Imagine a customer sees a chart that they don't recognize in their banking app.

[03:23] They contact the bank's fraud assistant and they say, I didn't make this charge. The customer can see the charge, but can the AI agent? The transaction exists in the bank's payment system. That doesn't necessarily mean that it has reached the business-ready view that the agent relies on. If that view was refreshed overnight, the agent could be looking at yesterday's account activity while the customer is asking about something that happened five minutes ago.

[03:52] The information is inside the bank, but it hasn't reached the agent in a useful form. If the agent receives the customer's message immediately, it still needs the transaction details, the account history and current card status to understand the situation. Without that information, it may ask unnecessary questions, miss relevant activity or delay the escalation. A more capable model doesn't close that information gap, and simply handing it raw transaction data leaves the work of connecting and interpreting those records unresolved.

[04:26] The agent needs refined data that's current enough for the decision. The medallion architecture itself doesn't require these delays The layers describe levels of refinement. The waiting comes from the way that the teams have implemented the movement between them. So what if we can move from bronze, to silver, to gold as the data flows? That's the shift enabled by a stream house, a streaming-focused architecture that captures, changes, processes them continuously and serves the resulting information to systems that need it.

[05:00] A streamhouse is an architecture built around that idea. Data that's always moving, not data that has to land in one place before anything can happen with it. Instead of pulling everything into one place first we push processing closer to where data is actually generated, creating a more direct path between where data is produced and where it's consumed. That architecture is made up of five pillars, all running continuously.

[05:27] Capture the text in event the moment it happens. A transaction, a support message, an account update. Transport moves and retains the event reliably so nothing is lost or rides out of order. Transform cleans it, enriches it and shapes it into business-ready information continuously. Govern applies quality checks, access controls and oversight throughout the flow and not after the fact.

[05:59] And serve is what makes that information available to the applications, AI agents and people who need it as soon as it's ready. So where does the medallion architecture fit into this? Bronze, silver and gold don't go away. They stop being three separate stages data waits at on a schedule and becomes three stages that this continuous flow moves through on its way from where it's produced to where it's consumed.

[06:27] The refinement happens in flight. Bronze still captures and preserves the raw activity. Silver still cleans it and enriches it with relevant information and gold still provides the business-ready information. But each new event can update that information without waiting for a chain of scheduled jobs. Governance remains part of the flow, so the result stays controlled and current. Let's return to our customer.

[06:53] As the charge arrives, it moves through the refinement process and updates the customer's account view. When the customer reports it, the agent can connect the complaint with the recent transaction and relevant account history. It now has the information it needs to assess the issue and route it through the bank's fraud process. That's why getting from bronze to gold faster matters. It changes what the agent knows when it needs to respond. That same foundation can still support your reporting and analysis. A daily report may not need continuous updates.

[07:28] An active fraud conversation does. The practical question is how fresh does the data need to be to make decisions in real time? The medallion gives us a model for progressively refining data. Streamhouse makes that refinement continuous so AI agents can use fresh, trusted data while it still matters.
