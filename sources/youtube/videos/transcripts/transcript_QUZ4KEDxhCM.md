---
video_id: "QUZ4KEDxhCM"
title: "What Is torch.compile? Dynamo, PyTorch & Faster AI Models Explained"
channel: "IBM Technology"
channel_id: "UCKWaEZ-_VweaEx1j62do_vQ"
published: 2026-11-01
url: "https://www.youtube.com/watch?v=QUZ4KEDxhCM"
duration: "PT6M52S"
language: "en"
caption_source: manual-subtitles
method: yt-dlp
---
[00:00] You have a PyTorch model that runs correctly and you want to make it faster. You add one line model equals torch.compile. The first run may take longer because PyTorch has to compile the code. After that, the model may run faster. But what is PyTorch actually doing? And why does compilation help some models much more than it helps others? To answer that, we need to look at the three stages. Dynamo, AOT, Autograd, and inductor. In normal PyTorch execution, Python runs your model and dispatches operations as it reaches them.

[00:31] Some operations already call highly optimized libraries. Others may require separate kernel launches. A kernel is a piece of code that runs on hardware such as a GPU. For small operations, the overhead of launching work and moving intermediate data can become significant. Torch compile gives PyTorch an opportunity to capture a section of the computation, optimize it and generate code that executes it more efficiently. The important word here is opportunity.

[01:01] Compilation does not guarantee a speed up and it does not necessarily turn and the entire model into a single graph. Here is the line you write model equals torch.compile. This creates a compiled wrapper around the model you already have. With the standard setup, compilation is lazy. This means that PyTorch starts tracing and compiling when you first call the model with the inputs.

[01:28] That first call provides information such as tensor shapes, data types, and devices. PyTorch uses this information to specialize the generated code. Now let's look at what happens during that first call. The first stage is Dynamo. Dynamo traces your Python execution and captures the tensor operations it can represent in an FX graph. An FX graph is a representation of the operations.

[02:00] Dynamo doesn't just trace the operations. It also records the information that flows between them. Rather than simply storing your original code, Python source code, Dynamo also records assumptions about the inputs and the program state. These are called the guards. For example, a compiled program may be valid for a particular tensor shape or data type. On later calls, PyTorch checks whether those assumptions still hold before reusing the compiled code. If the assumptions no longer hold, PyTorch may decide it needs to compile a new version again.

[02:32] So, Dynamo's job is not just to record operations. It determines what can be captured and under which conditions that captured code can be reused. The second stage is AOT autograd. Its role is to prepare the captured computation for the backend. This includes decomposing some higher level operations into lower level operations that the compiler can work with.

[03:00] It's better to think of this as preparing the graph, not simply making it smaller. A decomposition, for example, can actually turn one operation into several. For training. AOT Autograd also captures the backward computation used to calculate the gradients. It can prepare forward and backward graphs so the compiler has opportunities to optimize both. For inference where gradients are not required, there are no training backward graphs to generate.

[03:27] At this point, we have a representation of the computation that is ready for the backend compiler. This third stage is inductor, the default PyTorch backend compiler. Inductor takes the prepared graph and generates code for the hardware target. It can fuse compatible operations, choose how their work is scheduled and reduce unnecessary intermediate memory traffic. For example, suppose a model adds a bias and then applies an activation function.

[03:58] Instead of launching separate kernels and storing an intermediate result, the compiler may be able to fuse those operations into one kernel. On GPUs, inductor commonly generates Triton kernels. On CPUs, it generates C++ code. It can also call optimized libraries such as those for matrix multiplication when that is the better implementation. Not every operation is fused, though. Large matrix multiplications and other specialized operations may still use separate library kernels.

[04:26] The goal is to generate efficient code for the workload, not produce the smallest possible number of kernels. Now, what happens when Dynamo reaches code that it can't capture? With the default setting, it may create a graph break. Dynamo finalizes the graph it has captured so far and sends it to the back end. It runs the unsupported code in regular Python and then resumes tracing. For example, a Python condition that depends on the value inside a tensor can cause a graph break.

[04:51] A call to item can also cause one depending on the code and compiler settings, the program may still run correctly, but the compiler now has smaller regions to optimize. That can reduce fusion opportunities and add overhead at the boundaries. It does not mean that the entire model loses its speed up. There's also a stricter option setting full graph to true which requires the function to be captured as one graph and raises an error when that's not possible. So when performance is disappointing, graph breaks are one of the first things worth checking.

[05:20] There is also a cost to the compilation itself. The first call pays the cost while later calls can reuse the same cache compiled code if the guards still match. If the input shapes or other assumptions change, PyTorch may need to recompile. Dynamic shape support can reduce some of these recompilations, but it does not eliminate every possible specialization. That is why performance measurements should separate compilation time from steadystate execution time for GPU measurements.

[05:48] You also need proper synchronization so that you measure the work that actually complete it. So behind torch compile, remember the three stages. Dynamo captures the computation and records the conditions under which it can be reused. AOT Autograd prepares the graph and handles the backward graph capture for training. Inductor generates code for the hardware. When compilation doesn't help, I would ask four questions.

[06:12] Did we capture enough of the model? Are graph breaks limiting optimizations? Are changing inputs causing recompilation? And are we measuring the compilation cost or the steadystate execution time? Those questions will tell you much more than simply knowing that the model was compiled. The real value of torch compile is that it gives PyTorch the chance to optimize across operations that would otherwise be executed separately. Whether that opportunity turns into a speed up depends on the model and the workload.
