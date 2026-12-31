---
video_id: "7xTGNNLPyMI"
title: "Deep Dive into LLMs like ChatGPT"
channel: "Andrej Karpathy"
speaker: null
published: 2025-02-05
url: "https://www.youtube.com/watch?v=7xTGNNLPyMI"
duration: "PT3H31M23S"
topics:
  - large language models
  - pretraining and post-training
  - reinforcement learning
  - hallucinations
---

# Deep Dive into LLMs like ChatGPT

## One-sentence summary

Karpathy walks a general audience through the three training stages behind
LLMs like ChatGPT, pretraining, supervised fine-tuning, and reinforcement
learning, and explains the "psychology" that follows from them, including
hallucinations, tool use, weak spelling and counting, and jagged abilities.

## Key claims

These are the speaker's claims, taken from the timed automatic-caption
transcript. Dataset sizes, costs, and leaderboard positions are as stated in
the video from February 2025. They have not been checked against the papers
or leaderboards he shows.

- **[00:50–07:15]** Pretraining starts by downloading and filtering internet
  text. He uses Hugging Face's FineWeb as a representative dataset, about 44
  TB built mostly from Common Crawl through steps such as URL filtering, text
  extraction, language filtering, deduplication, and removal of personal
  information.
- **[07:15–13:50]** Text is turned into a one-dimensional sequence of tokens.
  Byte pair encoding merges common pairs, and he says GPT-4 uses a vocabulary
  of 100,277 tokens.
- **[13:50–25:59]** Training takes windows of tokens, predicts the next token
  as a probability over the vocabulary, and nudges the parameters so the
  correct token gets a higher probability. He describes the Transformer as a
  fixed, stateless mathematical expression.
- **[25:59–30:51]** Inference samples from the predicted distribution one
  token at a time, so the system is stochastic. When using ChatGPT, the
  trained parameters are fixed and only inference happens.
- **[30:51–42:10]** GPT-2 (2019) had 1.6 billion parameters, a context of
  1,024 tokens, and about 100 billion training tokens. He says his llm.c
  reproduction took about a day and about $600, against an estimated $40,000
  in 2019, and shows training on an 8x H100 node, watching the loss fall.
- **[42:10–59:21]** A base model is an internet-text token simulator. Using
  Llama 3.1 405B base, he shows it continuing prompts stochastically,
  reciting a Wikipedia article on zebras from memory, guessing about events
  after its end-of-2023 cutoff, translating with a few-shot prompt, and acting
  as an assistant when prompted as a conversation between a helpful assistant
  and a human.
- **[1:00:59–1:17:56]** Post-training keeps the same algorithm and swaps in
  conversations encoded with special tokens such as im_start. He describes
  InstructGPT's human labelers and labeling instructions, notes that modern
  supervised fine-tuning datasets are largely synthetic, and says a reply is
  statistically imitating a human labeler.
- **[1:20:18–1:31:35]** Hallucinations arise because training answers are
  confident, so older models such as Falcon 7B invent identities for a made-up
  name. He describes Meta's mitigation for Llama 3: probe the model with
  questions, and add "I don't know" answers where it fails.
- **[1:32:24–1:41:14]** A second mitigation is tool use, where special search
  tokens make the app fetch pages into the context window. He contrasts
  knowledge in the parameters, a vague recollection, with tokens in the
  context window, the working memory, and recommends pasting source text in.
- **[1:41:14–1:46:51]** Asking a model what it is gets unreliable answers
  unless identity is programmed through fine-tuning examples, as in OLMo's
  hardcoded conversations, or through a hidden system message.
- **[1:46:51–2:01:22]** Each token gets a roughly fixed, limited amount of
  computation, so models need tokens to think. Asked to answer in one token, a
  harder version of an apples-and-oranges problem came out wrong, and he
  recommends asking for intermediate steps or code. Counting dots failed in
  the model's head but worked when it wrote Python.
- **[2:01:22–2:06:58]** Models see tokens rather than characters, which he
  links to weak spelling, including the earlier failures on counting the r's
  in "strawberry". He calls abilities "jagged", citing 9.11 versus 9.9, and
  says he was told that neurons associated with Bible verses activate there.
- **[2:11:01–2:27:52]** Reinforcement learning is compared to textbook
  practice problems: the model samples many solutions, and solutions that
  reach the known answer are reinforced. He argues human labelers cannot know
  which solution trace suits the model best.
- **[2:27:52–2:41:53]** He presents DeepSeek-R1 as the paper that publicly
  detailed RL fine-tuning. Accuracy and response length rose during training,
  and the model learned to re-evaluate and backtrack. He says OpenAI shows
  only summaries of its reasoning traces, partly over distillation risk.
- **[2:42:41–2:48:18]** He compares this with AlphaGo, where reinforcement
  learning surpassed imitation of human experts and produced the unexpected
  move 37, and suggests LLMs might likewise find strategies humans would not.
- **[2:48:18–3:06:13]** RLHF trains a reward model on human orderings of
  responses so RL can run in unverifiable domains such as jokes. Because the
  reward model can be gamed by adversarial outputs, he says RLHF is run for
  only a few hundred updates and calls it "not RL" in the magical sense.
- **[3:09:25–3:14:16]** Looking ahead, he expects native multimodality, longer
  running agents that need supervision, computer use such as Operator, and
  research such as test-time training, since deployed models do not learn
  from experience and context windows are finite.
- **[3:15:05–3:18:20]** To keep track of progress he names LMArena, which he
  says has become somewhat gamed, the AI News newsletter, and X.

## Concepts

- Pretraining data and tokenization
- Base models versus assistant models
- Supervised fine-tuning and conversation formats
- Hallucinations and mitigations
- Tool use and the context window as working memory
- Tokens needed for reasoning, counting, and spelling
- Reinforcement learning on verifiable problems
- RLHF and reward-model gaming
- Jagged intelligence

## Relevance to the book

The video explains how the models used by agents are trained and why they
hallucinate, need tools, and fail unevenly, which matters when deciding how
much to trust and verify agent output. It supports the model discussion in
Chapter 02 and the reasoning-mode discussion there, and gives background for
the agents and harnesses material in Chapter 04.

## Transcript

The full transcript is
[`transcripts/transcript_7xTGNNLPyMI.md`](transcripts/transcript_7xTGNNLPyMI.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes are in
[`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
