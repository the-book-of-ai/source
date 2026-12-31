---
video_id: "kqj22mWIdjU"
title: "Building a Team of AI Agents: Roles, Feedback, & Teamwork Explained"
channel: "IBM Technology"
speaker: "Lauren McHugh Olende"
published: 2026-04-21
url: "https://www.youtube.com/watch?v=kqj22mWIdjU"
duration: "PT9M58S"
topics:
  - multi-agent systems
  - agent roles
  - ReAct pattern
  - feedback loops
  - model selection
  - context engineering
---

# Building a Team of AI Agents: Roles, Feedback, & Teamwork Explained

## One-sentence summary

Lauren McHugh Olende argues that complex agent tasks are best handled by decomposing work into specialized roles—such as planner, doer, tool operator, learner, critic, supervisor, and presenter—and then improving each role through prompting, model selection, tuning, and careful context curation.

## Key claims

- **[00:00–00:34]** Olende claims that complex tasks requiring more than a standalone LLM's pretrained knowledge need teams of collaborators, and that designing an agent team resembles designing a human team with distinct roles.
- **[01:10–01:37]** She frames agent-team design around two questions: which roles are needed, and how each role will be made especially good at its job. She describes the doer as the basic execution role, analogous to junior workers who write or code individual steps.
- **[02:10–02:44]** She describes the planner as breaking a complex problem into smaller steps and producing a documented plan, and the tool operator as interacting with APIs, Python code, or web services by creating structured tool calls and returning results.
- **[03:48–04:32]** She describes the learner as retrieving external information—often through a RAG flow or rules-based retrieval—and the critic as reviewing outputs for hallucinations, writing and executing QA tests, or scoring multiple candidates to select the best one.
- **[05:04–05:33]** She describes supervisor roles as checking progress at the task or project level and identifying where a step fails, and the presenter as assembling the pieces and communicating the result back to the user.
- **[06:10–06:50]** She maps the ReAct pattern onto these roles: action as tool operator, reasoning as planner, observation as feedback or critic, and the final answer as presenter. She claims that as agents need to perform consistently across more tasks, the team grows to add planning, focused execution, and internal feedback loops.
- **[07:42–08:49]** She claims roles can be improved through prompting, model selection based on specialization, size, reasoning capability, and persona, and model tuning using good and bad examples. She notes that tuning requires human-created ground-truth data and computational resources to retrain or fine-tune weights.
- **[08:49–09:30]** She argues that context should be curated like onboarding a new team member—providing the right systems, files, databases, and subscriptions without overwhelming them—and compares an agent's initial small set of roles to a startup team that later expands to fix weaknesses and polish the product.

## Concepts

- Multi-agent role decomposition
- Planner, doer, tool operator, learner, critic, supervisor, and presenter roles
- ReAct pattern
- Internal feedback loops
- Model selection by specialization, size, reasoning, and persona
- Fine-tuning with positive and negative examples
- Context curation and onboarding analogy
- Startup-team scaling analogy

## Relevance to the book

This source supports Chapter 04's discussion of agent harnesses, role decomposition, tool use, and feedback loops, and Chapter 05's treatment of evaluations, context, and model selection. It is useful for explaining why multi-agent designs are organizational choices about roles, oversight, and context rather than merely additional model calls.

## Transcript

The full transcript is
[`transcripts/transcript_kqj22mWIdjU.md`](transcripts/transcript_kqj22mWIdjU.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
