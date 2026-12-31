---
title: "Agent Zero 🤖 v0.8 - SearXNG Search Engine"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2024-12-12
url: "https://www.youtube.com/watch?v=wli2xdPIMdU"
language: en
caption_source: auto
method: yt-dlp
---

**Agent Zero 🤖 v0.8 - SearXNG Search Engine**
(by Agent Zero — full transcript)

[00:03] welcome back another feature on the list of the new version 0.8 which is now in testing if you want to try go ahead and watch my previous videos is the new search engine previously Agent Zero used duck ducko search engine or perplexity search engine but there were some problems perplexity requires API key and perplexity is a paid service on the other hand D.O has some rate limits so to solve both both of these issues I implemented the search search engine this is an aggregation of search Brave search and a few other search engines it runs locally inside the docker container it has no rate limits and it simply works it's fast and reliable you can see on this example

[00:51] when I ask the agent to find the sushi recipe it will use the knowledge tool with a question right now he asks for a specific BBC website that's because he's affected by his memory of our previous conversation but it doesn't matter for now you can see the result of the knowledge tool I will explain why it is knowledge tool in a moment and here we can see the results from the online search engine just like on a Google search it Returns the page title the URL of the specific site and a brief description and here we see the top 10 results the agent doesn't have a dedicated tool for online search I rather created this knowledge tool which

[01:42] combines the online web search with the agent memory search these are memories and in the future versions in the following weeks I will also integrate another rack Source or multiple rack sources like like specific sites or specific files inside the docker container or files the agent has access to so the agent will use the knowledge tool for both online search offline search memory search for getting summaries of files Etc this should be one of the most powerful tools in the future versions if you're concerned about privacy and data collection you can go ahead and read the information from the search and website long story short it's

[02:31] local it's private there is no tracking no cookies Etc and you can actually run this on your machine or your server as a Google replacement and use it daily as a standalone web search engine and here's just a quick demonstration of the speed now the agent is using the knowledge tool and as you could see it took maybe half a second to get all the results so it is really just as fast as a Google okay thanks for watching and see you at the next feature

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=wli2xdPIMdU>). Transcript from yt-dlp (auto).
