---
title: "Agent Zero 🤖 On Your Phone! 📱"
channel: "Agent Zero"
channel_id: "UCm4Sy7W36u_ZFOZWX9cd07w"
published: 2025-05-18
url: "https://www.youtube.com/watch?v=QBh_h_D_E24"
language: en
caption_source: auto
method: yt-dlp
---

**Agent Zero 🤖 On Your Phone! 📱**
(by Agent Zero — full transcript)

[00:02] Agent Zero has a new feature and this one is my favorite in quite some time because now I can use Agent Zero from my phone. Also, the setup is very simple. Let me show you. Agent Zero is completely free and open source. You can see the web agent-z.ai where you can find more information about the project and its features and you can join our community. AgentZero is quite a big system. It lives inside its own operating system, runs in a docker container. So you cannot run it natively on your phone, but you can still use it from your phone. It is possible thanks to the addition of cloud flare tunnel in settings, external services, flare tunnel. And here with a click of a single button, you can create a public URL for your agent zero that you can

[00:50] access from any device over the internet. When I click the button now, I get this warning. Please do not ignore it. It's quite important. It says that no authentication is configured for your agent zero instance. That is true. I did not protect my web UI with any login and password. Right now, I don't really need it because I connect locally to my Docker container. But if you're going to expose the web UI over the internet, you definitely want to set login and password first because otherwise anyone with the URL you will be given by Cloudflare can use and misuse your agent zero instance. So what you first want to do is set a login and password. For the sake of this video, I will do A and B,

[01:40] but you will surely do better. Now I save and I am immediately prompted for username and password meaning my web UI is now protected. When I refresh the page you can see I cannot get to my end user instance without entering name and password. Now with name and password I can proceed without any further warnings and I can see my tunnel has been created.

[02:16] It takes just a few seconds and now I am assigned a public URL address that I can open on my mobile device. The way this works is that Cloudflare provides us with a generated public URL for our single instance and there's a service running inside the Docker container of agent zero communicating with Cloudflare and routing the traffic from the public URL to our local instance.

[02:44] it is only forwarding communication to a single port that is the web UI port. So your docker container and your host machine is not entirely exposed to the internet. But still keep in mind that anyone gaining access to your instance of agent zero can be very dangerous especially if you have some history with agent zero or if you have some shared folders between your host machine and the docker container. So always be careful and use username and password.

[03:16] So here I am on my mobile on the left and on my desktop browser on the right connected to the same instance to the same chat and I can now for example take a picture of something on my table and ask agent zero what's that. The UI of Agent Zero is already mobile friendly, including some nice features like expanding the input box.

[03:56] So, you should have no trouble using Agent Zero on the go. I can stop or restart the tunnel at any time if I need to. One thing to keep in mind is that a new public address will be assigned when you stop the tunnel. The same goes for restarting the Docker container. What you can do is restart the Python process of agent zero. If something gets stuck, then the tunnel will survive. So you can restart or nudge your agent without any problems. I'm sure you're going to enjoy this new feature. Let us know if there are more mobile focused features you would like to add in the future. Thank you for your time and see you next time.

---

Source: YouTube video by Agent Zero (<https://www.youtube.com/watch?v=QBh_h_D_E24>). Transcript from yt-dlp (auto).
