---
video_id: "yTXHZxXXjPI"
title: "It’s von Neumann’s fault | GPU · TPU · LPU"
channel: "Julia Turc"
channel_id: "UCMUy_WsUIYbM_hKR9drb9dA"
published: 2026-11-02
url: "https://www.youtube.com/watch?v=yTXHZxXXjPI"
duration: "PT29M48S"
language: "en-US"
caption_source: manual-subtitles
method: yt-dlp+python-regex
---

[00:00] For every dollar spent on AI chips, NVIDIA makes 80 cents. But big tech companies are now making their own chips, Google, Amazon, Meta, and even OpenAI. There are also newcomers raising billions of dollars. So how are all these chips different from GPUs, and should NVIDIA be worried? You're gonna see a lot of people trying to do chips because it's gonna be very easy to design one.

[00:25] But it's very hard to take one to production, and so it's gonna become the baby turtle problem. This is Jonathan Ross. He started Google's very first TPU as a twenty percent project. Then he founded Groq with a Q to build an alternative AI chip for inference, the LPU, or language processing unit. In December 2025, NVIDIA paid $20 billion to license it and hired Jonathan along with it.

[00:52] I reached out to NVIDIA myself, and they agreed to an interview. The AI boom is fairly recent, but AI chip manufacturers are trying to solve a challenge that's been around for decades. How do you keep the processor busy at all times? And all these AI chips have a different answer. In 2013, a small group of researchers at Google are looking at a sobering projection.

[01:14] They've just built a remarkable speech recognition system that cut the error rate by twenty percent, which is the biggest jump in twenty years. It's a neural network with about forty million parameters, not far from the sixty million in AlexNet, which launched the deep learning boom the year before. But the problem is they can't roll it out to everyone. Google simply doesn't have enough compute.

[01:39] The problem was they couldn't put it into production. They had actually limited the deployment to… You remember the Nexus phone?- Mm … the old Android one? Of course. I have one. Oh, you- okay. So they limited it to Nexus, not so much as a feature, but because they had so little compute they could only support the Nexus user base. If people used voice search for only three minutes a day, Google would have to double its data centers just for this one feature. That's too expensive, even for one of the most valuable companies in the world.

[02:06] The projection assumed that compute would come from ordinary CPUs. CPUs are designed to do everything from running an operating system to handling internet packets. Their superpower is to manage unpredictability. A program might branch based on a user input or read from a memory address it only knows at runtime. For speed, CPUs dedicate a lot of their machinery to anticipating what comes next and recovering from wrong predictions.

[02:34] This is called control logic. But neural networks barely need any of it. They mostly just do one predictable thing over and over, matrix multiplication. Okay, but what about GPUs? At the time, they were already specialized for gaming. Architecturally, this made them a better fit than CPUs. Instead of a handful of powerful cores, GPUs had thousands of small ones, each doing the same simple arithmetic on different slices of pixels.

[03:04] In fact, AlexNet had just been trained on two GPUs, and Google themselves were openly buying off-the-shelf GPUs for training. In the 2010s, training required high precision, 32-bit floating point arithmetic, which is exactly what GPUs were built for. However, to speed up inference, a trained model is often compressed or quantized to lower precision, say eight-bit integers.

[03:32] But at the time, GPUs didn't support integer operations, plus they had a lot of general purpose machinery. This was an overkill for model inference. Jeff Dean did analysis and was like, "Hmm, given what we're gonna spend on this and the capacity, let's just do an ASIC instead." An ASIC or application-specific integrated circuit is a chip designed for a very narrow task, in this case, running neural networks and nothing else.

[03:59] My response was, "How hard could it be?" Mm-hmm. Turns out it was very hard, but we didn't know, so jumped in. Step one: throw out all the predictive machinery and use the space for a dedicated matrix multiply unit. It was a grid of 256 by 256 multiply accumulate units or MACs. A MAC is the basic building block of matrix multiplication. It takes in two numbers, multiplies them, then adds the results to a running sum.

[04:28] In a neural network, the two numbers play very different roles. One of them is a weight, a value that is learned during training and then stays fixed for every input the model will ever see. The other one is an activation, an intermediate result computed from the model input and discarded once it's used. For a 70 billion parameter LLM, every single generated token means about 70 billion of these multiply accumulate operations.

[04:58] Since the first TPU was optimized for eight-bit integer operations, the MAC units were tiny. At its peak, it executed ninety-two trillion operations per second, about thirty-five times more than the CPU running in Google servers at the time. The key phrase here is at its peak, meaning every MAC is busy on every clock cycle.

[05:21] Remember, a MAC needs two input numbers, a weight and an activation, which have to come from memory. Now, memory is not a single thing, and here's where things get more complicated. When you are designing the processor, the trade-offs are always between the memory bandwidth obviously, so memory speed, right, how close or far the memory is from the processing unit in general, and the size of the memory. So you have to create a trade-off between these three dimensions.

[05:47] This was the very first TPU circuit board. The die in the middle is the actual TPU. It comes with twenty-eight megabytes of on-chip memory, which is static RAM or SRAM. It's purely made of transistors, so it can be manufactured at the same time with the rest of the chip. However, an SRAM cell requires six transistors, which take up a lot of space, so the chip can only fit so much of it.

[06:15] These two rows of black chips soldered onto the circuit board are dynamic RAM or DRAM. Because it contains capacitors, DRAM is usually manufactured separately from the processor chip and placed somewhere on the circuit board. This one in particular is the DDR3 generation, which sits like a centimeter away from the TPU and is connected through wires. Compared to SRAM, DRAM is cheaper and ten to twenty times smaller.

[06:43] That's why it could afford eight gigabytes of it. At a high level, GPUs have the same split between on-chip SRAM and external DRAM. Take a look at NVIDIA's K80, the GPU that was running in Google's data centers at the time. It's actually two GPU dies on one card, and each one comes with its own DRAM soldiered around it.

[07:06] Before running a model on a TPU, its weights were loaded into DRAM. During inference, when needed for computation, the relevant weights made their way from external DRAM into the on-chip matrix multiply unit through the DRAM ports. But here's the problem. This channel could only carry thirty-four billion bytes per second. That's known as memory bandwidth.

[07:29] Now, imagine a naive version of this chip where each of its sixty-five thousand MACs fetches its own fresh weights from memory on every clock cycle. At seven hundred megahertz, that's a demand of forty-six trillion bytes per second, three orders of magnitude more than what the memory can deliver. In this naive world, the processor would sit idle ninety-nine point nine percent of the time waiting for weights to arrive.

[07:56] Clearly, this requires a more sophisticated design. And it's not just a 2010s deep learning requirement, it's a challenge as old as computer science. In 1945, John von Neumann proposes a new computer design. It separates a processor that performs operations from a memory that holds data and instructions, and between them there's a wire. This simple design would be known as the von Neumann architecture and would power almost every computer built since.

[08:29] About thirty years later, in 1977, John Backus, the inventor of Fortran, one of the most popular programming languages of its time, walks onto a stage in Seattle, Washington, to accept one of the highest honors for a computer scientist, the Turing Award. A few years later, in 1982, Professor H.T. Kung from Carnegie

[09:19] Mellon University publishes a paper that proposes a way around it. In a von Neumann architecture, the processor, which he called a processing element, does one memory access per operation. Fetch, compute, fetch, compute, and the cycle repeats. One way to ease the memory bottleneck is to do multiple operations for each fetch, read a piece of data, pass it through multiple processing elements, then store the result back in memory.

[09:47] It's a way of amortizing the cost of memory access. This array of processing elements acts as a conveyor belt. On each clock cycle, a new piece of data joins the belt and moves through the pipeline of processing elements at a constant rate. Back then, scientists were still romantics. Kung imagined the memory as a pulsating heart. In the systole phase, the heart contracts and pushes blood out.

[10:13] Just like the blood flows through the organs, so does the data through the processing elements. That's why he called it a systolic array. The same idea powers Google TPUs. They borrow the systolic array from Kung, but expand it from a vector into a grid. Each cell in the grid is a multiply accumulate unit connected to its four neighbors.

[10:36] This is what Google calls the matrix multiply unit. With each heartbeat, activations flood it, much like a wave of blood. But how exactly does this motion multiply two matrices? For simplicity, let's pick a three by three weight matrix and a batch of three activations, knowing that the algorithm generalizes to any 2D shapes. The TPU uses a particular systolic design called weight stationary.

[11:03] The weights are streamed in through the north edge row by row. Once loaded, they remain in place for the rest of the process. But before flooding the grid with activations, we'll rearrange their matrix a bit. Transpose, then offset the rows by one cell each like a staircase. Every clock cycle, the block of activations shifts right by one position. On the first cycle, activation A makes its way into the top left MAC unit, where it gets multiplied by the stationary weight one.

[11:35] This product is added to a running sum that comes from the north edge, trivially zero from the top. Then the accumulated sum is passed down through the south edge. On the second cycle, the activation block shifts right again, bringing in activations D and B. As the cycle repeats, accumulated sums keep flowing down and activations keep shifting right.

[12:01] The sums that accumulate at the bottom of the systolic grid are exactly elements of the output matrix we aim to compute. So how many memory transfers is the systolic array saving here? Well, let's just look at one of the weights, say eight. We brought it from memory once but used it three times in the output, once for each activation in the batch.

[12:24] So with a systolic array, the weight traffic drops by a factor of B. To utilize the TPUv1 at peak capacity, Google had to use a batch size of two hundred and fifty. But gathering such a big batch from live traffic means the very first query has to wait a lot longer to be satisfied. It's a classic trade-off between throughput and latency. To find out more about Google's design philosophy, let's zoom out and look at the TPU floor plan.

[12:53] A quarter of it goes to the matrix multiply unit, the systolic array. The buffer that feeds it with activations takes up another third of the surface. But crucially, the control logic, the one that does a lot of predictive work in a regular CPU, covers only two percent. Now, let's compare this to the floor plan of a GPU die from NVIDIA's K80. The die is tiled with over a dozen identical blocks called streaming multiprocessors, which share a large cache in the middle.

[13:26] Each streaming multiprocessor has its own instruction cache, warp schedulers, register files, and so on. A significant portion of the die is dedicated to things that are simply not needed for model inference. The TPU removed all of it. No caches, branch prediction, out of order execution, multiprocessing, speculative prefetching, and so on.

[13:50] And the same minimalism carried over to the instruction set. While Intel's x86 has about a thousand instructions, the first TPU barely supported a dozen. The star of the show was, of course, matrix multiply, complemented by basic operations like read weights or read host memory for the model inputs. Plus, the TPU doesn't even fetch these instructions itself.

[14:16] It actually depends on an external host CPU connected through PCIe that sends them to a local instruction buffer. So in Google's own words, the first TPU was closer in spirit to a floating point co-processor than it was to a GPU. It turned out to be a very practical strategy. The first TPU was fifteen times faster than NVIDIA's K80 at less than half the power.

[14:44] But NVIDIA would shrink that gap over the next few years. Was the von Neumann bottleneck finally solved 40 years after John Backus named it? Well, not entirely. While the TPU sped up all the workloads that Google benchmarked, four out of six were still bound by memory. Throughout the next decade, eight TPU generations have been continuously chipping away at this problem.

[15:09] In the meantime, NVIDIA has been developing its own line of machine learning GPUs. It started in 2017 with the Volta architecture and includes the well-known Hopper, Blackwell, and now Rubin. What differentiates them from gaming GPUs is an on-chip component called Tensor Core, dedicated to matrix multiplication. Unlike Google, NVIDIA hasn't disclosed the exact mechanism.

[15:37] But we do know of a meaningful difference. While a TPU multiplies two big matrix tiles at once, a GPU has many tensor cores, each multiplying two very small tiles. This decomposition gives more power to the scheduler. At runtime, it can decide which thread runs next, and that includes which little matrix slice gets multiplied next.

[16:03] Beyond that, Google and NVIDIA have been pulling similar levers. One is memory bandwidth. Between v1 and v8, the TPU saw a 200x increase with a single biggest jump in v2. Remember, in v1, DRAM chips were soldiered onto the circuit board, wired to the TPU across the board. The second generation switched to high bandwidth memory, or HBM.

[16:30] It's still DRAM, but the dies are stacked vertically. Both the HBM and the processor sit on the same slab of silicon with thousands of microscopic wires etched into it. It's a shorter distance with more wires, hence the high bandwidth. NVIDIA had made the switch to HBM even before Volta. And since HBM is made by third party manufacturers, both sides get the improvements for free.

[16:58] Which is also why a TPU and a GPU from the same year end up with roughly the same bandwidth. Alongside memory, peak compute grew over the years as well. Between TPU v2 and v7 at bfloat16 precision, it went up fifty times. It's mostly the usual story. Smaller transistors, more of them, higher clock rates. And the scaling story doesn't end at the chip level.

[17:25] Google now places four or even eight TPU chips on the same board and connects thousands of boards into what they call a pod. V7 can put together more than 9,000 TPUs. NVIDIA does the same with NVLink. 72 GPUs wired into a single rack. But scaling out doesn't change the memory bottleneck. Each individual device still struggles with it.

[17:51] In 2023, DeepMind served a quantized Llama 3 70B model on a TPU v5e and still needed a batch size of 120 to keep the TPU busy. The math works out very similarly even for the newest TPUs and GPUs since they still rely on the HBM. So a decade in, the HBM is still a von Neumann bottleneck for both of these chips.

[18:17] But what if we remove the HBM? What we did with the LPU was we were able to scale to multiple chips without using any external memory and spread the model out across those chips so we could use much faster SRAM, which allowed us to generate tokens faster. That is the Groq philosophy. No DRAM at all.

[18:39] The weights live on the chip itself in SRAM, which can be read roughly ten times faster than even the best HBM. In early 2024, they were able to run a Llama 2 70B model at 240 tokens per second, twice as fast compared to the runner-up. But there's always a catch. The Groq chip or LPU had only 230 megabytes of SRAM, so a 70 billion parameter model had to be split across 576 chips.

[19:12] At this point, it looks like we've traded waiting on memory for the overhead of coordinating hundreds of chips. Here's the thing about SRAM that helps with more than just bandwidth. In contrast to DRAM, a read from SRAM takes exactly the same number of cycles every time, and once every operation on the chip has a known duration, you can plan everything ahead.

[19:35] Let's use an example in calendar scheduling. If I wanna have a bunch of short meetings, and the meetings are 15 minutes long, I have to schedule them because the person I'm meeting with has to show up in, at the right time, we have to have that amount of time and leave. And so what you need to do is you need to schedule all those operations so that each portion of the computation gets done quickly and frees up the hardware for the next part, so you're not stalling all the work that has to come behind it.

[20:01] The Groq compiler plans every instruction, every memory access, and every message between chips down to the clock cycle. Granted, compiling ahead of time is nothing new. Google's TPU does it too. Its XLA compiler, short for accelerated linear algebra, takes the computational graph of a model and emits the instruction stream to be run on the chip. If there are multiple TPUs, it even splits the work across them.

[20:30] But XLA only determines the order of instructions, not the exact timing. It actually can't, because reads from DRAM take an unpredictable number of clock cycles. Before a matrix multiplication, the compiled program starts copying the weights from DRAM into the chip, then waits on a flag that flips when the copy is done. Groq's compiler never has to insert that wait.

[20:57] They call it software-defined hardware because it doesn't get any of the usual responsibility at runtime. No polling, no checking whether a neighbor's output is ready. So the static scheduler is a crucial component for efficient communication between chips, but there are other basic things you need to get right. For instance, their clocks drift and need to be periodically resynchronized. This resulting determinism has a really convenient consequence.

[21:25] In a 2022 paper, Groq engineers predicted the latency of a BERT model before running it and were off by only one percent. In production, that brings reliability. The same request takes exactly the same number of cycles every time. Now, that sounds great, but planning everything ahead does have a known cost. The problem with XLA is that it generates code which is very specific to the SRAM of that particular model you're running on.

[21:57] So if you end up committing more parameters or less parameters, it will trigger a recompilation. That basically was built intentionally into the compiler to make sure that we utilize the processing units to the full of its potential. Developers that are using JAX, for example, to write TPU code, they do this thing called bucketing. So they kind of write all the code, put it in buckets that are of fixed size, and then those buckets can fit on the processing units.

[22:22] Bucketing basically makes sure that all the queries have the same shape. In a batch, you would pad all the prompts to the same length. But in newer models, there's one more way that makes queries uneven. A lot of state-of-the-art LLMs today use a mixture of experts architecture, and at inference time for every query, potentially a different set of experts gets activated.

[22:46] How does that work on a chip that does static scheduling? So, uh, the question is what's being statically scheduled? Mm-hmm. And in this case, um, I have this 15-minute slot on my calendar, but who I meet with can change. Mm. So in the LPU, we have the ability to do scatters and gathers, and that means that depending on which expert is needed, we will fetch a different expert. It still runs for the same amount of time, it's just a different expert.

[23:13] And in fact, if we have different size experts, we can even route to another chip or we can even have that chip change, but then there's a little bit of a bubble in the pipeline. But the determinism gives you a lot more of an ability to predict the timing. It doesn't restrict you to what you can run. Now, even with perfect scheduling, there's still logical sequencing among chips. Each one holds a slice of a model layer, and since the output of layer N is the input of layer N plus 1, some chips can only execute after others.

[23:45] But Groq eases this by streaming intermediate results between layers as soon as they're available. Take two consecutive matrix multiplications. Row i of Z depends only on row i of Y. So the moment layer N emits its first row, layer N plus 1 can already start working on it while layer N is still computing the rest.

[24:09] As we've seen so far, the effect of software defined hardware is that a lot of the complexity moves into the compiler, which becomes harder to write. When Groq was started, we didn't have LLMs to write the software. We had to do it all ourselves, and we had a small team. And so we built a chip that didn't have a lot of the, the complexity around compiling to it. Well, just like AI will get better over time and will produce better kernels, if the hardware that you're compiling to is easier to reason about, it will produce even better kernels.

[24:41] Mm. So we've actually been using AI to program the LPUs and been getting very good results because it's so easy to, to wrap your head, or in this case your LLM, around the problem. Zooming out, Grok ends up echoing Kung's beating heart, just at a higher level. In the TPU, the systolic array lives inside the chip. The processing elements are multiply accumulate units.

[25:07] The weights are stationary, and activations flow through one operation at a time. If you squint at it, you can kind of see the same pattern in Grok. The processing elements are the chips themselves, each holding a slice of a layer. The weights are stationary in SRAM, and the activations flow through from chip to chip on a schedule fully predetermined by the compiler. Officially, Groq's architecture is categorized as data flow, not systolic, but multiple people have made the connection.

[25:38] So is Groq fully replacing TPUs and GPUs? Well, remember that even for a modest Llama 2 70B, we needed 576 LPUs. That's a lot of silicon holding weights instead of doing multiplications. The cost might or might not be worth it depending on what you're optimizing for. It's important to think about the trade-offs. There is no such thing as a free lunch.

[26:02] If you want the absolute best cost per token, you're just gonna use a GPU as it is. You're gonna use a very large batch size, and it's not gonna be as fast as it otherwise could be. In other words, a GPU amortizes the time spent copying from the HBM with a large batch, which makes the cost per token very low. Groq skips the copying altogether and immediately responds to a query, but now you need hundreds of chips with SRAM, which gets pricey, somewhere between 15 and $20,000 per chip.

[26:35] It turns out you can get the best of both worlds. LLM inference consists of two stages. First, prefill, when the prompt tokens are processed in parallel, like a batch of tokens. This is a natural fit for the GPU. Second, decode, which generates the response one token at a time, and as we saw, is easily bottlenecked by memory.

[26:58] Generally, that's a great match for the LPU, but there's one wrinkle I've omitted so far. When generating a new token, an LLM attends to every previous token. To avoid recomputing them, it stores two activations per past token, a key and a value, in what's called a KV cache. That cache grows with every token and every user into gigabytes, far more than the LPU's SRAM can hold.

[27:28] So attention stays on the GPU. What's left for Groq are the feed-forward layers, which is where most of the model weights live anyway. Suppose that I ask you to build out a logistics network for the entire United States. You can either use 18-wheelers or delivery vans. The best answer is both. And in this analogy, the GPU is the 18-wheeler. It can handle a whole bunch of tokens all at once, but it takes a little while to load it up and to, to, you know, get it somewhere.

[27:57] The delivery van's a little bit more like the LPU. It's not quite as efficient, but like the, for the last mile, it's more efficient than having this thing do it, right? And so putting the two together is like putting 18-wheelers and delivery vans together. We put the projection on the LPUs, and we put the attention on the GPUs, and then we get the best of both worlds. In March 2026 at the GTC Conference, NVIDIA showed this division of labor for the first time.

[28:22] A rack of 256 Groq chips, now branded the LPX, designed to sit next to a rack of its Rubin GPUs. You know what they say, if you can't fight them, join them. When it comes to the TPU competition, NVIDIA's public attitude is pretty relaxed. The GPU was designed to be more general and support data heavy workloads beyond just machine learning.

[28:47] We built a very different thing. What Nvidia built is accelerated computing, not a tensor processing unit. accelerated computing is used for all kinds of things, you know, molecular dynamics and quantum chromodynamics, and it's used for data processing, data frames, structured data, unstructured data. It's used for fluid dynamics, particle physics, you know. And in addition, we use it for AI.

[29:13] In the last few years, there's been an explosion of AI accelerators that have raised a lot of venture capital money. We'll see if Jonathan's baby turtle analogy will hold. So far, one of the other big successes is Cerebras, which went public earlier this year and is providing compute to OpenAI. I would love to cover more of these companies, but compared to Groq, they're really secretive.

[29:40] But if you're okay with more surface level content about them, let me know in the comments. Thanks for watching, and I'll see you next time.
