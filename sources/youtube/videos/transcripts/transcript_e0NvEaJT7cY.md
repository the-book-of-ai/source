---
title: "AI just hits its Tipping Point (Outage)"
channel: "Kai"
channel_id: "UCgUfJoPtkt7-RiiuYh4vmGA"
published: 2026-09-08
url: "https://www.youtube.com/watch?v=e0NvEaJT7cY"
language: en
caption_source: auto
method: yt-dlp
---

**AI just hits its Tipping Point (Outage)**
(by Kai — full transcript)

[00:03] On September 3rd, Claude, ChatGPT, and Grok all failed inside the same 3-hour window. Gemini stayed up. For about a day, the whole industry called it a coincidence, and then SpaceX AI apologized to its compute partners. Three competing labs, one bad morning. I'll show you which building actually broke, why the fourth provider was fine, and what your fallback config was really pointing at. Start with how it looked from outside because that reading lasted a full day. Hacker News had four threads open by lunchtime, one per outage plus one asking why all three were down at once. That last one hit 398 points and 700 comments, and it's a good record of how smart people reason without data.

[00:42] Someone raised Cloudflare's HTTP/3 problems that morning, and Cloudflare denied any outage. Someone brought up NSA interception. There's an extended tangent about Dune. The most useful comment is a question nobody answered, which is why Gemini stayed up. Wired ran a piece the next day headlined that "Nobody is saying why OpenAI and Anthropic had outages." Neither company responded to a request for comment, and neither has since. What killed the coincidence reading wasn't a postmortem.

[01:14] It was an apology posted to X. SpaceX AI said Grok users had trouble following an outage at their Memphis compute center that morning, then added a line nobody expected. They apologized to their impacted compute partners. That's a strange sentence for an AI company to publish because Grok is a product. Compute partners means SpaceX AI is also a landlord, and a tenant had a bad morning, too. And it doesn't say which tenant. For that, go back 4 months. On May 6th, SpaceX AI announced an agreement giving Anthropic access to Colossus 1, over 220,000 Nvidia GPUs, dense deployments of H100, H200, and next-generation GB200 accelerators. Ben Thompson wrote it up that week and called it shocking but not surprising.

[02:01] The tweet got 24,900 likes. This wasn't a secret arrangement. It was a press release with a photo attached. Then read the announcements online about what the capacity was for because this is the part that ages badly. Anthropic plans to use this additional compute to directly improve capacity for Claude Pro and Claude Max subscribers. That's the whole mechanism. Anthropic was rationing paying users least Memphis headroom to stop. And on September 3rd, the building those GPUs live in went down. Now, put the three status pages side by side in UTC because the timeline is the argument. Anthropic opened an incident at 13:26 on Mythos 5.1, Fable 5.1, and Opus 5. By 13:41, they said a cause was identified. To this day, the report never says what it was. The 13:50 update

[02:50] widens it to Mythos and Fable 5.1, Mythos and Fable 5, Opus 5, Opus 4.8, and Opus 4.6. Essentially, the whole frontier lineup. Affected components: Claude.ai, the API, Claude Code, and Cowork. Impact ended 16:16 UTC, which the report gives as 9:16 Pacific. Hold that Pacific number. Grok went down at 6:30 a.m. Pacific for about 3 and 1/2 hours. Claude's users started seeing errors around 6:30 a.m. Pacific, too.

[03:21] OpenAI's report started around 7:30 and cleared at 9:55. Two of those three start on the same minute. And one commenter did the last step in public, noting that xAI cited a Memphis outage, which is where Anthropic was leasing Colossus 1 capacity. Nobody has confirmed that link. The two companies who could have both declined to comment, which brings up the part that should bother you more than the downtime did.

[03:44] The fix for a capacity problem became a new single point of failure. It was never disclosed as one anywhere in the product. If you are on Pro or Max, you were told your limits got better. You weren't told they got better by moving your requests into a building operated by a competitor. Now, the question from the thread that nobody answered, which is why Gemini was fine. Google logged nothing on Gemini that day. Not a degradation and not a raised error rate.

[04:11] And it isn't because Google is better at operations, because Google had already broken two days earlier. On September 1st, US Central 1B went down for 4 hours and 11 minutes. An engineer on a scheduled router upgrade sequentially unplugged 100% of the fiber paths across every device inside 13 minutes. So, Google can absolutely break a data center with a pair of hands. What Google can't do is break a data center it doesn't own, because it doesn't rent one. Gemini runs on Google TPUs in Google buildings on Google fiber.

[04:44] Vertical integration didn't make Google reliable, it made Google's failures Google's own. One bad morning in Memphis was somebody else's problem. Nobody chose that on reliability grounds either. Google owns the stack because it started building TPUs in 2015 and the uptime is a side effect. Here's the detail that changes what you think broke. OpenAI's September 3rd incident lists 19 affected components: login, voice mode, search, the CLI, conversations, image generation, connectors, the VS Code extension, file uploads, the compliance API, Codex, web, and sites. Notice what isn't on that list, which is a model. Login is not a model and file uploads are not a model.

[05:29] And the resolution note says it again from another angle, that some Codex remote control users may need to pair their mobile device again. That's a state problem, not an inference problem. When login and device pairing and file uploads go down together, the thing that broke sits underneath all of them. The word for it is the control plane, and it's the least glamorous, most load-bearing software in any AI product.

[05:53] Anthropic's list is the same shape, every surface at once. Your API key didn't stop working because Opus forgot how to think. That's also why a vendor status page is a bad instrument here. Both companies described what you experienced, error rates on named models, because that's what a status page is for. Neither described what failed. Count the incidents and it gets worse. OpenAI's feed lists 19 resolved incidents in August and six in the first four days of September. Anthropic's runs at least 17 in the same August, and that feed caps at 25 entries. So, 17 is a floor. One incident every other day each on the two most valuable AI companies in the world. None of them is long.

[06:34] Claude's was 2 hours 50 minutes, Grok's 3 and 1/2, OpenAI's 2 and 1/2. By web standards, that's not really an availability crisis. It's something more specific. Everyone is short. Everyone is unexplained. In any given week, you will hit one. AWS US East 1 ran 14 hours last October and got a full public postmortem. September 3rd got an apology tweet. Now, the case where none of this applies to you. If you call one provider from one app and your users can wait 3 hours, do nothing. A fallback you never test is worse than no fallback. It fails on the one morning you need it, and now you're debugging two incidents. Same if your AI feature is a nice-to-have on a page that works without it. Degrading to no AI costs nothing to maintain, and it survived September 3rd perfectly.

[07:19] Everyone else has one piece of homework, and it isn't building a gateway, because most of you already have one. Go read what its fallback points at. If your fallback is a second Claude endpoint, that's a retry, not a failover. If it's Grok, you now know both were leasing capacity in the same building. The fallback has to land on a different provider in a different company's data center, and until this month, nobody thought to check the second half of that sentence. Two things make that quick.

[07:45] Ask each provider's docs or your account rep where inference physically runs, and if the answer names a company that isn't on your invoice, that's your answer. Then point your own call channel at all four status feeds, not just the one you pay for. The company that told you the most that morning was the one you weren't a customer of. The frontier labs will keep leasing each other's capacity because the alternative is telling paying subscribers their limits got worse again. Assume the model you switch to for reliability is running in the same building as the one you switched away from, and pick your fallback by landlord instead of by logo.

---

Source: YouTube video by Kai (<https://www.youtube.com/watch?v=e0NvEaJT7cY>). Transcript from yt-dlp (auto).
