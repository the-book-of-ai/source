---
video_id: "zqowMgMgSjA"
title: "How GPUs Accelerate Data & Analytics with AI"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-09-10
url: "https://www.youtube.com/watch?v=zqowMgMgSjA"
duration: "PT5M22S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] So why is GPU changing analytical workloads? AI has relied on GPU for years to accelerate complex workloads. Now that same technology is beginning to change analytics. As teams analyze more data and support more AI workloads, traditional CPU-based analytics are becoming more and more expensive to scale. GPU acceleration introduces a new approach using both CPUs and GPUs to work better together. In this video, we'll explore why the cost and performance of analytical workloads are changing, how GPUs fit into modern analytics, and why this hints at a broader shift in the future of data processing.

[00:43] Modern analytical workloads are fundamentally changing. Teams are processing billions of records, supporting thousands of users and preparing data for AI applications all on the same platform. But everyone working with large sets of data experience that as the size of your data grows, The query execution speed will slow down. Therefore, the industry is beginning to rethink how analytical workloads are executed.

[01:13] GPU acceleration offers a new approach by improving both performance and infrastructure efficiency without changing how users write SQL or analyze data. GPU accelerated analytics doesn't replace the CPU, and depending on the size and shape of the data, CPU might still be faster, as you can see right here in this graph. Or using an approach called heterogeneous computing, CPUs and GPUs can work together.

[01:44] There would be a host working on CPU. Which processes the incoming query. And returns the outcome in result. Depending on the nature of the workload, it might use CPU. Or a GPU to execute the query. The CPU continues coordinating query execution and managing your overall workflow, while GPU accelerate the highly parallel portions of analytical workloads that benefit from this parallel computation.

[02:21] The key question is, why are GPUs suddenly becoming relevant for analytics? The answer comes down to parallelism. Many analytic workloads perform the same operation across enormous amounts of data. And it turns out to be exactly the kind of problem GPUs were designed to solve. Let's look at three reasons why. The first reason is that GPU and CPU have different strengths by design. CPUs are incredibly powerful and are relying on a small number of cores.

[02:52] They execute complex instructions, manage applications, and coordinate workloads extremely well. GPUs are different. They contain thousands of smaller processing units that are great at handling things in parallel. Rather than replacing CPUs, GPUs complement them, as you can see in this overview right here. Overall, GPU will give you a better compute density and therefore better performance per unit of compute costs, depending on the nature of your workloads, of course.

[03:23] The second reason is that analytical workloads are highly parallel. Many SQL operations repeat the same calculations across millions or billions of rows. You might be filtering, grouping, or aggregating. Assume you are selecting data, you're selecting it from a number of tables. And you might be having some classes such as where to filter. In between, you might have additional things like ons or joins.

[03:51] And at the end, you may be grouping. Or ordering your data as well. Depending on your SQL engine, these operations can be executed at the same time instead of one by one. And this would make them well suited for GPU acceleration. The third reason is better performance changes the economics. The real benefit isn't just making your query execute faster, it's also making sure your cost will stay low. Because the longer your query takes to execute, the higher the cost will be.

[04:24] It's changing compute efficiency and execution characteristics when queries complete more quickly. Because your infrastructure runs for less time, more users can share the same compute resources, and your compute cost per query execution decreases. Because your insights are arriving sooner, performance and cost improve together. This is an architectural shift in compute execution models. GPU acceleration isn't about replacing existing analytic platforms.

[04:51] It's about evolving how analytics engines execute work. Workloads will continue to grow but compute capacity and cost constraints won't grow at the same pace. That's why the future of analytics won't rely on CPUs alone. Instead, we will have CPUs and GPUs working together to allow teams to deliver faster.
