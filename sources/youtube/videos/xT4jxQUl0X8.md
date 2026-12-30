---
video_id: "xT4jxQUl0X8"
title: "DeepSeek's GRPO (Group Relative Policy Optimization) | Reinforcement Learning for LLMs"
channel: "Julia Turc"
speaker: "Julia Turc"
published: 2025-03-19
url: "https://www.youtube.com/watch?v=xT4jxQUl0X8"
duration: "PT23M16S"
topics:
  - GRPO
  - reinforcement learning
  - policy gradients
  - PPO
  - reasoning models
---

# DeepSeek's GRPO (Group Relative Policy Optimization) | Reinforcement Learning for LLMs

## One-sentence summary

Julia Turc explains DeepSeek's Group Relative Policy Optimization as a
simplification of PPO that replaces the learned critic with the average
reward of a group of sampled responses.

## Key claims

These are the speaker's claims, taken from the timed transcript. Cost
comparisons are reported claims.
- **[00:02–04:03]** She says GRPO is the core reinforcement learning
  algorithm behind DeepSeek and is being adopted by others such as Qwen. It
  follows pre-training and instruction fine-tuning, and is a successor of
  PPO used for reasoning fine-tuning with verifiable rewards.
- **[04:03–07:19]** Reinforcement learning involves an agent, actions,
  states, rewards, and trajectories. For a math problem, each generated
  token is an action, and a reward is given only at the end if the final
  answer is correct.
- **[07:19–13:03]** Policy gradient methods ascend the expected reward.
  REINFORCE (1992) uses discounted returns, and subtracting a baseline
  reduces variance; actor-critic methods such as PPO estimate the baseline
  with a separate value function, which adds memory and complexity.
- **[13:51–17:07]** GRPO drops the value function and uses one advantage for
  all time steps, with the baseline equal to the mean reward of a group of
  sampled trajectories, typically four to eight, normalized by the group's
  standard deviation. DeepSeek's experiments with intermediate process
  rewards on GSM8K showed small gains that she says do not justify the
  overhead.
- **[17:07–21:10]** Large updates cause variance and can collapse a policy.
  PPO clips the probability ratio between new and old policies, taking the
  minimum of clipped and unclipped terms, and GRPO reuses this loss while
  subtracting a KL divergence term against a reference policy to compensate
  for its simplifications.
- **[21:10–23:16]** She compares one training step of PPO and GRPO and
  closes by noting that papers can be hard to read because of notation.

## Concepts

- Reinforcement learning with verifiable rewards
- Policy gradients and REINFORCE
- Baselines and advantage
- Actor-critic methods
- Group-relative advantage
- PPO clipping
- KL regularization

## Relevance to the book

This source explains a reinforcement learning method used to train reasoning
models and why it is cheaper than PPO, relevant to model training in Chapter
02.

## Transcript

The full transcript is
[`transcripts/transcript_xT4jxQUl0X8.md`](transcripts/transcript_xT4jxQUl0X8.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes for this
fetch are in [`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
