---
video_id: "ug9el1OGGEw"
title: "This question inspired LoRA fine-tuning"
channel: "Julia Turc"
channel_id: "UCMUy_WsUIYbM_hKR9drb9dA"
published: 2026-10-25
url: "https://www.youtube.com/watch?v=ug9el1OGGEw"
duration: "PT21M6S"
language: "en"
caption_source: yt-dlp-auto-captions
method: yt-dlp+python-regex
---

[00:02] Which of these two tasks is harder for a neural network to learn? First, MNIST, recognize a handwritten digit from a small grayscale image. Second, the humanoid, a simulated 3D robot with 13 body parts and 17 motors at its joints, which has to learn to walk by continuously controlling them. In 2018, researchers found a way to put a number on the difficulty of each task.

[00:28] The same number explains why LoRA, the most popular fine-tuning method today, is so efficient. LoRA can take a ginormous model like Kimmy K3, which has 2.8 trillion parameters, and teach it a new skill by training very few extra weights, sometimes less than 0.2%of its size. So, what do handwritten digits and the walking humanoid have to do with fine-tuning LLMs? This video is sponsored by Fireworks. More on them later. They're giving free credits to my Patreon members, even the free tier. You can find details in the pinned comment on how to claim them.

[01:07] But first, let's address the elephant in the room. In a world of incredibly capable LLMs, do we really need to fine-tune them? Can't we just describe the new task in a prompt? Consider auto mode in Cursor, the popular web coding tool. When you toggle it on, the Cursor router directs your request to the cheapest model capable enough to address it.

[01:32] If you're just changing the color of a button, a small model will probably do. But if you're tracking down some race condition across multiple services, then you'll need a beefier model. To do the routing, Cursor could, in theory, call an off-the-shelf LLM to judge the complexity of your query. For example, the prompt could include a detailed scoring guide from one to five.

[01:55] But here's the catch. The LM judge has to be cheap, otherwise it defeats the purpose. And smaller models are notoriously unreliable for absolute scores. A recent study looked at Quen 38B among other models. If you update the prompt to list the scores in arbitrary order, Quen will change its answer for 35%of the queries.

[02:20] Listing scores in descending order will change 46%of its answers. So, prompt quirks have an outsized impact on the model outputs. Fine-tuning works differently. It's more like show, don't tell. You show the model thousands of queries with their ground truth scores, so it learns what a two or a four means from examples, not from a description.

[02:44] Granted, you could include actual examples in the prompt. That's called in-context learning. But then you pay for those input tokens repeatedly on every query to the router. With fine-tuning, you pay the training cost only once. And that's what Cursor chose to do. They trained the query router on more than 600,000 live requests. Though, their model is slightly more involved than a simple one-to-five classifier. Now, fine-tuning updates all the model weights, and even the smaller models have billions of parameters. Do we really need to update every single one of them? Let's visualize fine-tuning on a tiny model with just two weights, theta one and theta two.

[03:28] Every point on this floor is one possible setting for the weights. For instance, the pre-trained model, which I'll call theta zero, might sit over here. Above each point, the height shows the loss, or how bad this model is at routing queries. Obviously, the lower the better. Just like regular training, full fine-tuning simply rolls a ball downhill. The ball makes small steps in the opposite direction of the gradient.

[03:55] Step one, step two, all the way to the final step T, when we reach the fine-tuned model theta T. The travel from the general-purpose LLM to a query router, the ball moved overall by some vector delta, which has one entry per model weight. We'll call it the adaptation, since it adapted the pre-trained model to a new task.

[04:18] Finding an adaptation is the crux of fine-tuning. Full fine-tuning in particular does it in an expensive way. It computes and stores gradients for every single model weight on every step. On top of that, modern optimizers like Adam and new on store additional information that doubles or triples the space taken by gradients.

[04:41] For a model like Chimera 3, where delta has 2.8 trillion entries, full fine-tuning takes at least 30 terabytes of GPU memory. And that's not even counting the intermediate results or activations. So, people develop cheaper methods, broadly known as parameter-efficient fine-tuning or PEFT.

[05:03] A lot of PEFT methods restrict delta so that only a relatively small number of parameters get trained. By far the most popular algorithm in this category is LoRA, or low-rank adaptation. We're already familiar with the adaptation part, that's delta. The word rank hints towards matrices. While full fine-tuning flattens all the model weights into a single vector theta, LoRA is applied to weight matrices individually, and I'll use uppercase W to suggest that.

[05:37] For example, in layer 23 of a transformer model, the various weight matrices for queries, keys, values, and outputs would all get their own separate adaptations. If W is a matrix of size M*N, delta has the same shape. In Kimi key 3, this can go up to 242 million values. That's a single matrix on a single layer.

[06:03] Instead of discovering each one of these values individually, Laura constrains the adaptation to be a product of two matrices B and A with an intermediate dimension R. This way, we're only working with R*N + N values. For say, R = 10, we're down to 400,000 values. That's less than 0.2%of the full matrix.

[06:27] B and A are now the only learnable parameters. When the ball goes downhill, it follows their gradients. The pre-trained weights W0 are held constant or frozen. Now, if you just need to get the job done, you can treat R as a hyperparameter. Try a bunch of values and keep the smallest one that still gives you good accuracy.

[06:52] Sometimes you might even get away with R = 1. &gt;&gt; That to me was very intriguing, and it made me wonder, what does the bottleneck do to the learning process, and what exactly is being constrained here? &gt;&gt; Full fine-tuning allows the ball to move in any direction pointed by the gradient. So, the search space is the entire plane.

[07:14] Laura, on the other hand, clearly constrains the search space in some way. Now, if I had to come up with a way to narrow down the search space, I would first consider a slice of it. But, that's very naive because without knowing in advance where the valley is, I would easily miss it. A smarter restriction is a single line. Because a line extends to infinity, it's a direction U along which we can move by amount alpha.

[07:43] In this particular landscape, where the valley itself runs along its own line, it doesn't even matter which constraint line we choose. This one, and this one, they all eventually guide the ball into the valley as long as they're not perfectly parallel to it. This is the kind of constraint that LoRA imposes. It learns a bunch of directions and decides how much to move along each of them.

[08:09] In 2D, allowing more than one direction would not be restrictive anymore because any two directions can be combined to cover the entire space. But with 2.8 trillion parameters, even thousands of directions cover a very small region. To see these constraints in math form, we can rewrite B*A as a sum. Each term is a column from B multiplied by a row from A. That's just simple linear algebra.

[08:37] The rows in A play a similar role to the vectors U. They establish the allowed directions for the weight updates. The columns in B play a similar role to the coefficients alpha. They say how much to move along each direction. The difference is that alpha is a single number, so the whole model slides along U as one unit. A column B I has one entry per row of W.

[09:04] So, each row slides along A I by its own amount. LoRA combines multiple directions set by the hyperparameter R, in this case three. The adaptation delta sums up all of them. Now, some of these directions might be redundant. For example, direction three is a sum of directions one and two. The rank of a matrix is the number of linearly independent directions, in this case two.

[09:32] So, R is an upper bound for the rank of delta. When we set R to a low value, we implicitly constrain delta to to have a small rank. So, now we have a geometric understanding of how LoRA constrains the search space, but we still don't have an intuition on why the hyperparameter R can be set to such a low value. When we talked about constraints in a 2D space, we noticed that almost any line would intersect this valley.

[10:00] So, for this problem, instead of learning a direction U, we could actually choose it randomly and just learn the coefficients alpha. In 2018, a paper from Chuck's notes, Uber, did exactly this, but on real tasks, including the two you already saw. They weren't necessarily looking for an efficient fine-tuning method, but rather for a way to quantify the difficulty of a task.

[10:28] The difficulty comes from the shape of the loss landscape. In practice, we can't map the entire space, so we don't know its shape. All we can do is probe it by moving the ball through it. And here's the interesting idea. What if we severely constrain the movement of the ball? In 2D, if the ball can only move along a single random line and still find a solution, then the task must be very easy. That's because of its long valley shape. But when the landscape is an isolated crater, most random lines will miss it.

[11:03] This task is significantly harder. Researchers followed this reasoning in higher dimensions for real tasks. They take a randomly initialized model, specifically a tower of fully connected layers with about 200,000 parameters. But instead of training it as usual, they pick a set of directions U, each holding 200,000 random values.

[11:27] And they ask this question, if we keep them fixed and only train their coefficients alpha, how many directions do we need to get good enough performance on a task? By good enough, they mean scoring at least 90%compared to a model trained with full freedom. For every task, they train this baseline model and then sweep over a range of potential direction counts.

[11:51] Then, they identify the minimum count with good relative performance and call it the intrinsic dimension of the task. Technically, the intrinsic dimension has a rigorous mathematical definition and this is just an empirical approximation of it. So, back to the initial question, digit recognition or walking, which one is harder?

[12:14] The intrinsic dimension gives us a numerical answer to this question. But first, let's calibrate on a wider range of tasks. Balancing an inverted pendulum has an intrinsic dimension of four. CIFAR-10, which classifies tiny photos of cats, planes, and trucks, about 9,000. Playing Atari Pong from raw pixels, 6,000.

[12:39] And ImageNet, which contains images from over 1,000 classes, we don't know. They ran out of compute somewhere past 500,000. So, where do our two tasks fall on this scale? MNIST, 750, and the humanoid, 700. By this measure, they're about equally hard, which was unexpected for me because I thought digit recognition was a lot easier. But perhaps vision is harder than we anticipate because we just do it so well and we take it for granted. Now, do take these numbers with a grain of salt because they depend on the model architecture as well as the exact loss function. So, the comparison across tasks is not perfectly apples-to-apples. But the bigger point

[13:27] still stands. Some tasks are easier than we think and they can be trained by updating the parameters in very few directions. All these experiments used randomly initialized checkpoints. Later in 2020, another paper, this time from Facebook, runs similar experiments on pre-trained models. They take Roberta large, a pre-trained LLM with 355 million parameters, and fine-tune it for classification. Given two sentences, decide whether they're paraphrases of each other.

[14:01] They measure the intrinsic dimension and what do they find? Want to take a guess? It's 322. This is how many random vectors with learned coefficients were able to turn a 355 million parameter LLM into a classifier. Let that sink in. That's only a millionth of the model size.

[14:23] Now, measuring the intrinsic dimension was an interesting, but mostly academic thing to do. The LoRA authors saw a practical potential in this idea. If just a few hundred random directions were capable of adapting a huge pre-trained model, could a few learned directions lead to good results? And the rest is already familiar to you. LoRA makes the directions learnable. To keep that tractable, it shrinks them.

[14:50] Instead of vectors U as big as the model, it works on each weight matrix separately. So, the direction rows A index I are much smaller. And instead of a single coefficient alpha, each column B I lets every row move by its own amount. When we stack together all these adjustments, even R equals 1 gives the model more freedom than those 322 random directions.

[15:16] So, a tiny R is constraining, but not as constraining as it sounds. Ultimately, finding the best value for R is an empirical question. Let's answer it together for a query routing task. The model I'll fine-tune is Qwen 3.8-27B, small enough to be a cheap router and big enough to be taken seriously.

[15:38] I'll be using this data set on Hugging Face. It's a collection of prompts with various domains, not just coding, but it's a good enough proxy for our task. For instance, this programming prompt asks to create a Python class that encodes a given number using an encryption algorithm. Its complexity label is four out of five. Note that about 50%of the prompts have a complexity score of two.

[16:04] So, a naive model that always predicts two would score 50%in accuracy. That's the baseline. We'll put aside 200 test examples and compute a few more baselines by just prompting the off-the-shelf model. Following the study from the start of the video, we'll try out two orderings of the scoring guide, ascending and descending.

[16:27] Throughout this demo, I'll be using Fireworks, who are kindly sponsoring this video. They offer a serverless training API, which takes care of all the overhead involved in training and sampling a model. The alternative would be renting a GPU for an entire hour and paying for all of it. That includes the times in between experiments where I'm just staring at a dashboard.

[16:52] But, with a serverless API, you only pay for what you use in training tokens, prefill, and sampling. The difference in accuracy between the two orderings is stark, 26 versus 48.5%. My theory is recency bias. The descending order places the description for score two towards the end of the prompt and biases the model to produce more twos, which is harmful given it's the most common label.

[17:21] And finally, the in-context learning baseline will add two examples per score in the prompt. Accuracy goes up to 59.5%the first very clear win. The downside is that every request is now two and a half times longer and we pay for these extra tokens on every single query.

[17:43] With these baselines, we're now ready to apply LoRA. For the hyperparameter R, we'll try values 1 and 16. Which one do you think will do better? For fine-tuning with LoRA, I'm using the Fireworks serverless training API. I'm simply defining a service client and literally just running forward backward on it. For this 27 billion parameter model, each fine-tuning run cost me about two to three dollars plus a few extra cents to evaluate it on the 200 prompts.

[18:15] And here are the results. I evaluated accuracy every 10 training steps. Both runs climb pretty fast from 48%before training all the way to mid-70s. The best checkpoint is 76%well above every baseline, but keep in mind this is validation accuracy and for good science, you would have to reevaluate it on a fresh test set. Most interestingly, there's no meaningful difference between R = 1 and R = 16. So, the smaller adaptation is just as capable as the larger one.

[18:49] This made me wonder, if we look at the adaptations of the matrices with R = 16, are we going to see any sort of redundancy or any indication that the matrices are bigger than what we need? Remember, R is an upper bound of the true rank of the adaptation. So, what is the true rank of these adaptations? Now, because training is a noisy chain of floating point updates, it's almost guaranteed that in practice the rank is the maximum possible, which is 16. But, to cut through that noise, I'm going to measure something called the stable rank.

[19:30] The stable rank was introduced a while ago, but you can see it being used today like in this paper from Oxford. It uses a classic technique called singular value decomposition to decompose a matrix into orthogonal directions, each with a coefficient called a singular value. Next, it measures the energy of each direction, which is just the square of its singular value.

[19:56] Finally, it identifies the highest energy direction and asks, "How many copies of this direction would provide the same energy as the entire matrix?" So, a stable rank of one means that all the energy comes from this one direction, and a stable rank of 16 means the energy is evenly distributed. So, I plotted the stable ranks across our 448 adaptation matrices. Most of them fall between one and seven, and the median is three.

[20:29] So, out of 16 available directions, the first one carries about a third of the total energy. That's the imbalance I was looking for, proof that R equals 16 is unnecessarily large. I know that LoRA has been around for a while, but hopefully this gave you a new perspective, a new way of seeing it, and an intuition on why we can set the hyperparameter R to such a low value.

[20:56] If you want to dig deeper by yourself, you can find my Jupyter notebook, as well as my entire reading list on Patreon for free. Thanks for watching. I'll see you next time.
