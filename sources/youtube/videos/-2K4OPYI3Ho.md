---
video_id: "-2K4OPYI3Ho"
title: "\"The GitHub Era Is Over\" — Andreas Kling on Building a Browser With Rust, AI & $500K a Year"
channel: "JetBrains"
speaker: "Andreas Kling and Vitaly Bragilevsky"
published: 2026-12-15
url: "https://www.youtube.com/watch?v=-2K4OPYI3Ho"
duration: "PT1H20M10S"
topics:
  - Ladybird
  - independent browser engine
  - open source contribution
  - coding agents
  - C++ to Rust port
  - agent workflow
---

# "The GitHub Era Is Over" — Andreas Kling on Building a Browser With Rust, AI & $500K a Year

## One-sentence summary

Vitaly Bragilevsky interviews Andreas Kling about Ladybird as a from-scratch, sponsor-funded browser, and about Kling's claim that cheap AI-written code has ended the GitHub pull-request model of open source.

## Key claims

These are the speakers' claims, taken from the timed automatic transcript. Budget, sponsor, language-share, and port figures were not checked against Ladybird's books, GitHub, or the adopting-Rust post. The upload description says Ladybird shipped an alpha on 23 November 2026; in the conversation the interviewer still treats the alpha as upcoming and says it is already October, so the talk was recorded before that date. The same description promotes JetBrains Air as a way to run Claude Agent, Codex, Gemini CLI, and Junie side by side. That product pitch is not part of the interview. Bibliography key: `jetbrains2026githuberaisover`.

- **[00:24–01:51]** Kling says the usual way to build a browser is a large team, a large budget, and a large codebase, and that Ladybird is an indie experiment with a fraction of each. He says Opera and Internet Explorer dropped their own engines for Chromium, and that making browsers should not have to cost a billion dollars. Bragilevsky introduces him as Ladybird's creator, a former Safari engineer who left Apple in 2017.
- **[01:51–05:31]** Kling says he was hired for Safari UI, moved to WebKit, and worked on memory, battery, and performance across macOS and iOS. He credits Apple's in-house stack with fast fixes, and says he left in 2017 because workplace politics after the 2016 US election distracted people from programming.
- **[05:31–11:58]** Kling describes years of drug addiction, a crash after leaving Apple, and a three-month outpatient rehab program in Sweden. After the program ended he had empty days and started programming. This stretch is biography, not a technical claim.
- **[11:58–13:18]** Independent, in Kling's account, means a from-scratch engine plus funding from no-strings sponsorships and donations. He says seven people are paid to work on the project, plus volunteer maintainers, and that the yearly budget is about half a million dollars.
- **[13:18–16:53]** Kling says most sites already work in Ladybird, with many small bugs left and performance as the main weakness, because other engines have had about twenty years of optimization. He says browsers usually make money by selling default search placement, and that one year Google paid Apple something like $20 billion for that traffic. Ladybird refuses user monetization. Bragilevsky says Mozilla dropped a similar promise in 2025. Kling says Ladybird is a nonprofit committed to no user monetization and no-strings funding, and that if sponsors stop, the project should shut down.
- **[16:53–21:37]** Kling names the long tail of unknown websites as the hardest part of a from-scratch browser, and says AI agents can now help find and test those pages. He says a normal non-technical person should not switch yet. The reasons he offers are ideological independence and a thinner, smoother product feel that he says Ladybird does not have today. He also says Ladybird is already more multi-threaded than the major browsers.
- **[21:37–29:15]** Bragilevsky says Ladybird stopped accepting outside pull requests on June 5, and quotes Kling two months earlier saying that closing the gate was not sustainable. Kling says he got that earlier view wrong: once anyone can make code cheaply, the value of a stranger's patch falls while the review risk stays. He says the project had maybe 40 or 50 contributors in a month, many of them one-time. His claim is that "the GitHub era of open source is over," that issues and problem reports become the contribution path, and that Ladybird remains open source under a two-clause BSD license because the source can still be downloaded, changed, and redistributed.
- **[29:15–32:04]** Kling describes grief over lost programming rituals. He says that if you want to be paid to write software, you will have to use AI; that writing software by hand is already mostly irresponsible because agents can do a better job; and that human-only review is irresponsible. He adds that human review may later become irresponsible because it slows the work.
- **[32:04–38:43]** Kling declines to list sponsors, saying many sponsors keep the project from depending on one of them. Bragilevsky says the largest check was $1 million from GitHub co-founder Chris Wanstrath. Kling says Wanstrath also helped set up the nonprofit, sat on the early board, and stepped down after a year, and that the money let the paid team grow from two people toward five, six, and then seven. Bragilevsky names Shopify and Cloudflare as sponsors. Kling says sponsors cannot steer the product, get a logo and a thank-you, and that some companies offered conditional money that Ladybird refused. He says attention and sponsorship come from public marketing. He agrees that in 2022 his personal income was $4,200 a month and says the lifestyle is basically the same, without burning savings.
- **[39:04–54:49]** Kling says C++ was a comfortable rather than ideal choice, that project-specific C++ dialects are a "disease," and that neither house style, their own language Jakt, nor a 2024 Swift interop attempt produced a rewrite, because improving the browser kept winning over converting it. He says Christmas 2025 Opus 4-series models, then Codex and Claude Code in February, made a Rust port practical. He still calls Rust clunky for large browser object graphs and criticizes parts of the Rust community, and says agents remove the need for him to write the language by hand. He credits Rust with memory safety and easier parallelism. Bragilevsky cites GitHub stats of 36% C++ and 29% Rust. Kling says the majority of the codebase will probably be Rust, plus some project DSLs, and that they would switch again if a better language appeared.
- **[54:49–58:17]** Kling says AI brought his love of programming back because time, not ideas, had been the limit. His example is a one-hour messaging app that can only send the word "bro."
- **[58:14–1:04:00]** Bragilevsky says that in February 2026 Kling used agents to port about 25,000 lines of the JavaScript engine from C++ to Rust in two weeks. Kling describes a straight port of the parser and compiler, lockstep comparison of AST and bytecode against the C++ version, and a later move of that pipeline onto a background thread. He says the two weeks cost about $400 on maxed Codex and Claude Code subscriptions. The main AI failure he names is copying strings instead of using views and slices; correctness was less of a problem than allocation and repeated work. He says he reviewed the generated code because he did not yet trust it, and that browser and programming expertise mattered more than being a Rust specialist.
- **[1:04:00–1:10:51]** Kling says he now starts longer agent runs of a day or two, is bottlenecked by local browser builds rather than inference, and prefers a stronger agent as the conversation partner that delegates grunt work. He types rather than talks, and uses harness "BTW" side questions so status checks do not fill the main context. He says he mainly uses frontier models from OpenAI and Anthropic, feels no loyalty to a lab, and treats AI as a utility like water or electricity. He says more people can now make basic apps, while experts who can pilot AI gain more leverage.
- **[1:11:19–1:15:51]** Kling contrasts a quieter, colder life in Sweden with the US, and says public healthcare and a safety net make it easier to leave a stable job or try a startup. He says he could build a browser anywhere, and that Ladybird as it exists followed from leaving Apple, addiction, and rehab. He names Swedish death metal bands including In Flames and Dark Tranquility.
- **[1:15:51–1:19:41]** Asked about a 2026 alpha and a 2028 stable release, Kling names Linux and macOS packaging, signed Apple builds, auto-update versus Linux package managers, and unfinished privacy and trademark policies as blockers. He hopes the privacy policy can stay a few sentences. He says the alpha will ship in 2026. Success, for him, is thousands of people who love the browser, and a teenager telling a parent to try Ladybird.

## Concepts

- Independent browser engine versus Chromium, WebKit, and Gecko
- Default-search monetization and no-strings nonprofit funding
- Closing public pull requests when generated code is cheap
- Issue reports as a contribution path
- Agent-assisted C++ to Rust ports with lockstep verification
- Long-running coding agents, delegated grunt work, and context side-channels
- AI as a switchable utility rather than a single-lab dependency

## Relevance to the book

This interview is a source for Chapter 04 on agents and harnesses: Kling describes long-running coding agents, a stronger model delegating work, and side questions that keep status chatter out of the main context. It also supports Chapter 05 on a working stack, where Codex, Claude Code, local build machines, and review of generated ports sit next to the editor and the compiler. Chapter 07 can list the video as a one-off interview. The claims about budget, sponsors, the $20 billion search deal, GitHub language shares, and the 25,000-line port are the speakers' statements, not measurements made for this book.

## Transcript

The full transcript is
[`transcripts/transcript_-2K4OPYI3Ho.md`](transcripts/transcript_-2K4OPYI3Ho.md).
Cite ranges from the `[mm:ss]` and `[h:mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
