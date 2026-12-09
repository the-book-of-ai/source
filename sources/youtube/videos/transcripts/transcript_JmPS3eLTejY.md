---
title: "Qwen 3.6 + DFlash Is INSANE (Beats Claude + 6x Faster + OpenSource)"
channel: "Kai"
channel_id: "UCgUfJoPtkt7-RiiuYh4vmGA"
published: 2026-07-26
url: "https://www.youtube.com/watch?v=JmPS3eLTejY"
language: en
caption_source: auto
method: yt-dlp
---

**Qwen 3.6 + DFlash Is INSANE (Beats Claude + 6x Faster + OpenSource)**
(by Kai — full transcript)

[00:02] Two coding models. One costs $15 a million tokens and lives behind an API you can never open. The other is free to download, beats it on real benchmarks, and this month it started running six times faster. This is Qwen 3.6 from Alibaba's Qwen lab. Hand it a nasty bug and it fixes it. Same league as Claude Opus, the best coding model on Earth, except the weights are public. You can run this one yourself. Then came the part nobody expected. A second lab, Z lab, shipped a trick called Dflash. Bolt it onto a model like this and it makes the exact same model generate up to six times faster. Watch the tokens fly. And here is the wild part. The output is byte identical, not similar, identical.

[00:45] Same weights, same answer, same every character, just far fewer trips through the GPU. No retraining, no fine-tune, no quality tax. Start with the model itself. On Frontier SWE, long, messy, real engineering tasks, Qwen 3.6 scores 74.9. Claude Opus 4.8 scores 75.1. That gap is 2/10 of a point. On SWE Bench Pro, it posts 62.8 and walks straight past GPT 5.5 at 58.6.

[01:19] On Terminal Bench, it jumps to 82, up from 63 in the version before. This is not a toy. Now the money. Claude Opus runs about $15 per million tokens. Qwen 3.6 runs at roughly 1/6 of that. And the weights ship under an Apache 2.0 license, one of the most permissive there is. The leader undercut for free. So, the model is cheap and it is good.

[01:43] Dflash is what makes it fast. It is a smarter way to generate text. The model guesses several tokens ahead, then checks its own guesses in one pass instead of one word at a time. Put them together and you get the headline. A free open model that already trades blows with Claude, now running up to six times faster on the same hardware. Qwen brings the brains. D Flash brings the speed. Three parts. First, why Qwen 3.6 is a genuine Claude beater. Second, how D Flash actually squeezes out that speed. Third, the honest catch, because there is always a catch. Let us get into it. Qwen 3.6 is a mixture of experts model. Around 480 billion parameters in total, but for any single token, only about 35 billion actually fire. Picture a giant firm where only the people who

[02:32] know the answer walk into each meeting. Full knowledge, a fraction of the work. It holds a full million tokens of context. Roughly 15 novels or an entire code base in mind at once. It pulls that off with sparse attention. Instead of comparing every word to every other word, it only compares the ones that matter. Line the scores up. Terminal bench 82. SWE bench pro 62.8. Frontier SWE 74.9, 2/10 behind Opus. On design and front-end tasks, it ranks first above GPT 5.5. For an open model, this was not supposed to happen yet. Watch it work. Point Claude code at Qwen 3.6.

[03:12] Hand it a failing test. It reads a stack trace, edits three files across the repo, and turns the whole suite green. The same agent loop you would run with Opus on weights that you own. Here's the same job priced three ways. Claude Opus, $15 a million out. GPT 5.5, right in that range. Qwen 3.6, under three. Same task, 1/6 the bill, and you are allowed to read every last weight. Because it is Apache licensed, the whole thing sits on Hugging Face for anyone to download. No waitlist, no per seat fee, no terms that can be revoked overnight. If the Qwen lab vanished tomorrow, the copy you pulled keeps working forever, and you do not need a new tool. Claude, Code, Cursor, any agent that speaks the Anthropic API, point its base URL at Qwen instead. Keep the harness you

[04:00] already know. Swap the brain underneath. The agent never notices the difference. So, why is Qwen, or any large model, slow? Because it writes one token at a time. To produce a single word, it runs the entire network, gets one token back, then does it all over again for the next. Every word is a full round trip. Speculative decoding breaks that rule. A small, fast draft model sprints ahead and guesses the next several tokens.

[04:26] Then the big model checks all of those guesses in one pass. The right ones are kept for free. It is spell check for the future. But classic speculative decoding has a weakness. The draft is dumb. So, the big model rejects a lot of guesses. And every rejected guess is wasted work. Push too hard and you actually slow down. The whole game is guessing well and knowing when to stop. Deflash attacks both sides at once. It has three pieces working together. A parallel backbone, a Markov head, and a confidence head. Each one fixes a different weakness of the old approach.

[04:59] The parallel backbone proposes every token in a block at once, in a single forward pass. Semi-autoregressive, not one-by-one. Then a lightweight Markov head stitches those tokens together so they read like a real sentence, not a bag of words. The clever part is the confidence head. It scores how likely each guest token is to survive. And Deflash only bothers verifying the ones worth checking. It literally decides what not to verify.

[05:24] Skip the sure things, spend the compute where it counts. It even watches the GPU. When the machine has headroom, it drafts longer blocks. When it is busy, it backs off. The result, measured against DeepSeek's own previous best, up to six times faster on the lighter models, and still four to five times on the heavier flagship, depending on the load. And remember, none of this changes the answer. Verification guarantees the output is exactly what the model would have written token by token, byte for byte identical. You are not trading quality for speed. You are getting the speed for free. Here is why these two belong together. D-Flash needs a compatible base with a draft checkpoint, and it already works on open architectures like the one Quen is cut from. A model built in the open is exactly what a trick like this can grab onto. You do not even train it from scratch. Nvidia shipped a recipe in NeMo

[06:13] to train a D-Flash drafter for a model in an afternoon. Feed it the base, get back the little guesser, and the speedup is yours to keep. And the on-ramp is short. The weights land on Hugging Face. An open server like vLLM loads the mixture of experts, and the D-Flash drafter clips on top. Open model, open server, open speedup. Not a single piece of the stack locked behind a login. So, here's the full picture. Download Quen 3.6, attach a D-Flash drafter, and run a Claude class coding model on your own box at several times the speed it shipped with. No API bill, no rate limit, no one watching over your shoulder. Now stack the savings. The model is already 1/6 of Claude's price.

[06:55] D-Flash cuts the compute per answer by up to six times on top of that. Cheaper weights times fewer forward passes. The cost of a hard task drops toward pocket change. Step back and the pattern is obvious. Two open labs, months apart, close two different gaps. One on quality, one on speed. The frontier used to be a private garden. It is starting to look a lot more like a public library. Now the honest part. That six times is the ceiling, not the promise.

[07:22] The real number swings lower, and it depends on batch size, sequence length, and how loaded your server is. Under heavy traffic, the win shrinks, and it is not free magic. To be fair, you need a draft checkpoint trained for your exact model, or the acceptance rate collapses and you gain nothing. Speculative decoding rewards a good guesser. A bad one just piles on overhead. Then there is the elephant. It is still a model with hundreds of billions of parameters. The mixture of experts means only about 35 billion fire at once, which helps, but you still need serious memory to hold all the weights.

[07:58] Free to download is not free to run. Four numbers to keep. Around 480 billion parameters, 35 billion active, 2/10 of a point behind Opus on Frontier's W E. 1/6 of the price and up to six times faster for byte identical output. The takeaway is simple. The best models are no longer only the closed ones and the fastest tricks no longer live only inside the biggest labs. Qwen 3.6 proved open can compete. Dflash proved open can be quick. Together they proved you can have both. So here is the real question. If a free model can match the best and a free trick can make it fly, what exactly are you still paying for? That is the one to sit with and I will see you in the next one.

---

Source: YouTube video by Kai (<https://www.youtube.com/watch?v=JmPS3eLTejY>). Transcript from yt-dlp (auto).
