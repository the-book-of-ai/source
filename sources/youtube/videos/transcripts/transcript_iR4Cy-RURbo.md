---
video_id: "iR4Cy-RURbo"
title: "Why AI Agents Need Sandboxes for Security & Access Control"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-11-29
url: "https://www.youtube.com/watch?v=iR4Cy-RURbo"
duration: "PT6M18S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] Agentic operating systems like OpenClaw and Hermes are super cool because they let you orchestrate teams of agents that actually have access to a lot of the things going on on your computer. So they can touch your email, they can touch your JIRA, they can open the internet, they can see your file systems and their ability to reach for those things is what makes them really powerful and fun to build with, but it also makes them really capable of real harm.

[00:30] And these agents are non-deterministic and they read everything you give them. So if you have a PDF that comes their way, that has some sort of line in it that's hidden in white text, that has malicious instructions to the agent, it might act on that. And in a production environment that puts the data that you're responsible for and the promises that you've made to your customers at risk. Okay. Open-Shell is an open-source project from Nvidia for this problem that actually sandboxes your agentic system and has three components of this technology that we're going to go over today.

[01:11] So the first one is this policy-governed sandbox, and then a supervisor that runs inside of it and then a gateway. And together that lets you say two things. One, my agent is never going to get my secrets, and two, I am controlling where my agent can go. Open-Shell runs your agent inside a sandbox governed by policy that you write.

[01:37] That policy covers network egress, file system access and process privileges. Anything that your policy doesn't explicitly allow is denied. So it is default: DENY. So when that prompt injection occurs and your agent dutifully tries to curl your credentials to an attacker-controlled site, the request stops right there because the destination is not in policy.

[02:10] Therefore, your agent can only go to the places that you okay. Now, even if we were working with a destination that was in policy, our secrets and our credentials never actually enter our sandbox. So Open-Shell handles secrets through an abstraction called providers. So you can give your JIRA token to Open-Shell without your agent ever actually seeing it. It's only going to see a placeholder.

[02:39] And at request time, the real key is going to get swapped in, and only for the endpoints that the credential is bound to. In this case that's our JIRA instance. So now if we suppose that somebody tricks our agent into sending the JIRA token somewhere that it's allowed to go, like a GitHub repo where it post issues, there's no real key for our agent to leak because the agent never had it. Open-Shell goes another step further, and when it sees a known placeholder headed to an endpoint it isn't bound to, it rejects the request with a 403 and logs the mismatch.

[03:14] So who and what is exactly doing the blocking and the swapping here? So every sandbox contains a supervisor. Now this is the enforcer. It starts before your agent and pulls its policy and credentials from the gateway, then launches the agent as a restricted child process so that all of the agent's outbound traffic going to go through the supervisor's policy proxy.

[03:46] From the agent side, it's going to look like the network connection is normal and every request gets checked against your policy first. So rules can name the program making connection along with the destination. If you want a GitHub CLI to reach a GitHub API while blocking bear curl or a Python script that could be malicious, you can write exactly that. Now the supervisor gets its instructions from the gateway. Open-Shell's control plane.

[04:16] The gateway provision sandboxes, tracks their state and delivers policy and credentials to each supervisor. Now the gateway decides what the policy is and the supervisor is deciding where it's getting applied. And deploying Open-Shell mostly means configuring the gateway. Now the gateway creates sandboxes through pluggable compute drivers, and the same workflow can spin up a Docker container on your Mac or a pod on OpenShift.

[04:48] Now, today, this project supports Docker, Podman, Kubernetes and MicroVM backed runtimes. The supervisor keeps a live connection back to the gateway and pushes its logs there. From the Open-Shell CLI on your laptop, you can connect to the gateway and from there you can see what the sandbox is actually doing and where the agent is trying to go and update its policy live. So maybe if your agent tries to go to a website you didn't explicitly allow, but don't think it's a bad idea, you can do that without restarting the sandbox.

[05:20] But file systems and process restrictions are locked in when the sandbox starts, which means changing those requires restarting the sandbox. So make sure you give your sandbox a persistent place to store state. And that's the whole picture. Hermes, OpenClaw or whatever agent you're running now, keeping every tool it had, but with a boundary drawn around it so your agent only reaches what you allow.

[05:48] Never hold your real secrets, and it can be watched and adjusted from outside the sandbox. To try it the Open-Shell quickstart gets a local gateway running with Docker, and on OpenShift the install path is currently marked experimental. Hope you find this project useful. Happy sandboxing!
