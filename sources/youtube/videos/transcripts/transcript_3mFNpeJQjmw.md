---
video_id: "3mFNpeJQjmw"
title: "The physics behind Flow Matching models"
channel: "Julia Turc"
channel_id: "UCMUy_WsUIYbM_hKR9drb9dA"
published: 2026-04-12
url: "https://www.youtube.com/watch?v=3mFNpeJQjmw"
duration: "PT24M2S"
language: "en-US"
caption_source: manual-subtitles
method: yt-dlp+python-regex
---

[00:00] Flow Matching is the newest paradigm for image and video generation. It was adopted by most open source models, including SeeDance, FLUX and Stable Diffusion 3, and probably proprietary ones as well, though we don't know for sure. Compared to traditional diffusion models, Flow Matching refines a noisy frame into a well-formed image in fewer steps, maybe two or three instead of 10 to 20. The two methods have been proven to be mathematically equivalent, but in this video we'll cover the Flow Matching perspective.

[00:31] The algorithm itself looks deceptively simple, almost naive, and makes you wonder why does it work at all? And also, if it's so simple, why didn't we start from here? Why did we go through diffusion? So we'll make sure to dig deeper and uncover its foundations, both in mathematics and in physics. Along with this video, I made a companion tutorial that you can find at diffusion.fyi.

[00:56] You can follow at your own pace and play around with the interactive animations. It's completely free and doesn't even require sign in. If you're interested in diffusion, you can find more tutorials there, or I have an entire YouTube series on it. But for now, back to Flow Matching. Captain Obvious says That images are made of pixels and each pixel can be seen as a separate dimension in a multidimensional space.

[01:22] But as human mortals, we'll have to settle for a 2D visualization, where the two axes represent pixel intensities. This blue cloud represents a probability density. Bright regions are more likely to contain meaningful images, and dark regions are full of noise. We'll call this density p_data because it reflects the true (but unknown) density of the data.

[01:48] The ultimate goal of generative modeling is to learn p_data from a set of training images. That way, at inference time, we can generate new ones, unseen during training. Older models like Generative Adversarial Networks or GANs attempted to learn p_data directly, but their output quality suffered. The issue is this density is ex_tremely complex to learn in one go.

[02:14] It literally makes a judgment about every possible combination of pixels. So to make this problem more tractable, modern methods like Flow Matching and diffusion discover p_data progressively. They start with a much simpler density p_0, chosen programmatically, and gradually evolve it over time. Generative modeling happens in a fictitious time interval from t equals zero to t equals one.

[02:41] It's like a progress bar that moves the density p_t between the source p_0 and the destination p_data. In reality, since we don't know the real p_data, we'll guide the model towards an approximation of it that concentrates probability mass around the training points. This is the target density p_1. This gradual construction mimics how humans create art.

[03:06] A sculpture doesn't just spontaneously appear. It's carved stroke by stroke in small refinements and may take years to complete. We aim to model the individual strokes, namely how our intermediate sculpture p_t, changes with every small time interval. Formally, that's the partial derivative with respect to time. But what does it even mean to take the derivative of a probability density?

[03:34] That's a hard thing to wrap your head around. Fortunately, physics has been dealing with this problem for centuries. It's the fundamental phenomenon of transport. This involves the movement of a conserved quantity, such as electric charge flowing through a wire or water flowing through a pipe. Probability mass behaves similarly. It is also a conserved quantity as it always integrates to one.

[04:01] It doesn't spontaneously appear or disappear. Instead, it simply moves through time and space. This type of transport is described by a classical result from the 19th century, the continuity equation. The continuity equation gives us an expression for the partial derivative that we didn't know how to tackle earlier. It involves a time variant velocity field v_t that transports the density over time.

[04:30] But what exactly is a time variant velocity field? First of all, a field is something that's defined at every position at every point in time. A vector field in particular defines a vector or an arrow at each such position. But instead of arrows it's common to draw vector fields using these streamlines. Vector directions are indicated by arrowheads and vector magnitudes by color.

[04:59] We'll use a standard color scale where purple means low magnitude, and yellow means high. Most of the time, my vector field plots will ignore their magnitude because it's a bit distracting. But occasionally I'll turn it on when relevant. When we drop a particle in this field, it follows the velocity streamlines, slowing down in the purple regions and speeding up in the yellow ones.

[05:24] This motion is described by a simple ordinary differential equation, or ODE for short. It simply says that distance traveled equals velocity multiplied by time passed, but applies the statement to infinitesimally small intervals. This vector field in particular is constant, but vectors can change both direction and magnitude over time.

[05:50] This is a time variant velocity field. Now imagine that we drop an entire cloud of particles onto this field. In fact, infinitely many. That's our blue shape over there. The continuity equation tells us that the evolution of its density in time is determined by how individual particles are transported by the velocity field according to this ODE.

[06:17] It implies a deep connection between global evolution and local movement. So if we train a model to predict this velocity field, then at inference time we could push particles through it. Start from a point x_0 sampled from p_0, follow the field over time, and eventually reach a destination that is likely to be a well-formed image. Learning a velocity field is the idea behind flow-based methods.

[06:46] Flow Matching is the poster child today, but its lineage goes back more than a decade. Normalizing Flow was published in 2015, Continuous Normalizing Flow or CNF in 2018, and Flow Matching in 2023. We won't cover the older methods here, but it's worth asking why they were never state of the art, even back in their eras.

[07:11] Before 2022, the dominant paradigm for image generation were GANs, which were then outranked by diffusion models like Stable Diffusion. The issue was flow-based methods used to be very difficult to train because there's no explicit ground truth velocity field to learn from. The static images in the training set are the final transport destinations and tell us nothing about the journey itself.

[07:37] CNF models used an indirect learning objective that was very expensive to compute. During a single training step, they simulated an entire backwards journey. Start from a training sample x_1, and trace the velocity field in reverse all the way to a noisy point x_0. From this vantage point, evaluate the likelihood that the model assigns to x_1. The training objective pushes the model to maximize this likelihood, since we know it's a real data point.

[08:09] This is known as Maximum Likelihood Estimation, or MLE. Each small segment in this trip is a separate model invocation, to get a point estimate for the velocity field. This is what made training so expensive that CNF models simply could not scale enough compared to GANs or diffusion models. Flow Matching drastically simplifies training.

[08:34] It removes the need for this round trip by coming up with a way to produce supervised velocity labels. We'll call them v*. In their presence, the model can be trained with a simpler objective that minimizes the square distance between the model predictions v_theta and the labels v*. This is called the mean squared error, or MSE.

[08:59] Compared to CNFs, this training iteration requires a single model invocation. It's therefore much faster and under the same computational budget enables training bigger models on more data. But the million dollar question is where do the supervised labels come from? I will start by presenting the Flow Matching algorithm end to end. But if you're like me, you might find yourself thinking, this just seems like a random thing to do.

[09:26] Why does it work at all? So if that's your reaction too, bear with me because we'll take every single step that looks simple and naive and we'll dissect it to understand the reasoning behind it. So here's what a single training iteration in the Flow Matching algorithm looks like. Pick an image x_1 from the training set. Pick a noise sample x_0 from the source density.

[09:51] Consider a particle moving in a straight line between these two endpoints. Now pick an arbitrary point in time. Calculate the particle velocity here. Assuming it moves at a constant speed, the label v* conveniently simplifies to x_1 minus x_0. Now invoke the model at this fixed point x_t to get a prediction v_theta. Compute the mean squared error between the model prediction and the supervised label, and update the model parameters accordingly.

[10:23] Now rinse and repeat in a training loop to train a model that learns a time variant velocity field. There are so many things that at first glance look arbitrary in this algorithm. To begin with, x_1 and x_0 are chosen independently from each other. Compare this to CNF where x_0 was derived from x_1 by following velocity predictions in reverse.

[10:48] Then why draw a straight line between them? Clearly, the true velocity field has some curvature in it. Where will the model learn curvatures from? And don't get me started on the constant velocity label . The true velocity field clearly changes in time. So where will the model learn the time dependency from? Maybe you're smarter than me, and the answers to these questions are obvious to you, in which case, I'll see you in the next video.

[11:16] But for the rest of us, let's see where these arbitrarily looking decisions come from. At a high level, Flow Matching proposes a divide and conquer approach to training. The big problem to be conquered is transporting p_0 into a single monolithic p_1. Flow Matching breaks it down into multiple, simpler tasks. Each training step selects a real image x_1, then it transports p_0 into a Gaussian centered around it.

[11:45] So a single training iteration teaches the model how to transport p_0 into a density p_1 conditioned on x_1. To simulate these simpler transports, we need the corresponding conditional velocity fields. Instead of v_t, we'll simulate v_t conditioned on x_1, and we'll discuss soon how to do that.

[12:08] Now a model that only learns how to perform simple p_0 to Gaussian and transports is not very useful. It needs to know the destination x_1 in order to produce the velocity field that leads to it. And of course, at inference time, we don't have access to x_1. The whole point is to generate it. However, here's the magic behind Flow Matching. When a model is trained on these basic tasks, the skill to perform the challenging p_0 to p_1 transport can emerge automatically.

[12:41] In other words, a model that observes conditional velocity fields can implicitly learn an unconditional velocity field, also called marginal. The Flow Matching algorithm verifiably has this property. It was really not obvious that such a free lunch existed, and that's probably why flow-based methods took a while to arrive at this formulation. While this realization is incredible, the math behind it is actually quite straightforward.

[13:09] So instead of going through boring calculus, we're going to try to reverse engineer what went through somebody's mind when they realized that training on a conditional velocity field induces a marginal velocity field. To understand the relationship between conditional and marginal fields, we first need to figure out how to produce the conditional field that transports p_0 into a Gaussian, and that acts as a training signal.

[13:36] The first thing to notice is that this field is not unique. The paths could go straight, bend downwards, or even go through a loop. So we need the principled way to choose one of these. There's a branch of mathematical optimization called optimal transport that seeks to answer the following question. Out of all the ways to move a density to another, which one minimizes the squared distance traveled.

[14:04] This is an appealing way of framing the problem because it formalizes a notion of efficiency and an efficient velocity field will lead to shorter paths and faster inference. That's why we'll choose the conditional field using optimal transport theory. Now answering this question is generally very hard. If it were easier, optimal transport could give us a recipe for transporting p_0 directly into p_1.

[14:32] But for Gaussians in particular, there's a straightforward answer. The optimal transport is an affine map. That just means a scaling operation plus a translation. So every point x_0 sampled from our density p_0 is scaled by sigma and translated by x_1. But this map only tells us about the endpoints.

[14:57] In order to gradually morph one density into another, we can use a result that dates back to 1997. It tells us that the optimal way to deform one Gaussian into another is to linearly interpolate between x_0 and its image T(x_0). This gives us an expression for all the intermediate points x_t on the conditional path.

[15:23] This is actually the expression that I used to draw these shaded cones. And it's actually the linear interpolation in the Flow Matching algorithm just with standard deviation sigma set to zero. Setting it to zero is very common practice in real world models. A non-zero sigma helps avoid all sorts of edge cases in theoretical math, but doesn't make a difference in reality.

[15:48] Once we understand optimal transport between two Gaussians, the first three steps of the training algorithm should now make sense. x_1 is the mean of the target conditional distribution. Sampling a single x_0 and drawing a straight line to x_1 is a way of taking a transport sample from this shaded cone. Drawing a straight line is not an arbitrary decision anymore.

[16:12] It's a way of implementing optimal transport, not between two arbitrary points, but between two Gaussian intensities. The next uncomfortable part of the training algorithm is this constant velocity label. It's derived from the optimal transport paths. Since velocity is distance over time or dx over dt, the math simplifies to x_1 minus x_0.

[16:38] But to me, this is still unsatisfactory. Even if the math works out, a constant velocity label still seems to be at odds with our ultimate goal of learning a time dependent velocity field v_t. So where does the disconnect come from? Well, v* is not representative of the entire conditional field. We evaluate it at a very restrictive region of space time, along the optimal transport paths and at times when particles are plausibly there.

[17:11] But the full conditional velocity field spans over the entire space time. It includes this corner that will never be visited by particles, and it includes this position even at time t equals one when no particles would be there anymore. This larger velocity field is indeed time dependent. The vector directors don't change, but their magnitudes do.

[17:36] Remember, purple means low magnitude and yellow means high. As time passes by, increasingly more of the field is covered in yellow. With less time left for a particle to reach its destination, the velocity field needs to push extra hard. In fact, at t equals one, when time completely runs out, magnitudes explode to infinity. But again, we choose to evaluate this velocity field along the optimal paths.

[18:03] If we track a single particle, we'll see that it moves along this field in a way that catches up with the change in field magnitude. From its perspective, velocity's constant. But rest assured, the full conditional velocity field is still time dependent. But there is one more issue with these velocity labels. Consider two training steps.

[18:27] The first one samples endpoints x_0, x_1 and time t. The second one samples two different endpoints but the same time t. Their interpolations intersect at point x_t. Now here's the conundrum. For the same input, our model will now see two different velocity labels. They can't both be correct.

[18:49] So are we training the model on garbage labels? The saving grace is the specific choice for the loss function. As we saw before, Flow Matching uses the Mean Squared Error loss to minimize the distance between a model prediction v_theta and the velocity label x_1 minus x_0. Given conflicting labels for the same input, it can be shown that a model trained with the MSE loss will learn their weighted average.

[19:19] So in this case, the learned model prediction v_theta will be somewhere in between the two v*s. Okay, so the model has a well-defined behavior on conflicting labels, but is learning their average useful? Well, it turns out that this weighted average is the marginal velocity field. So the MSE loss drives the model towards the correct marginal because of the conflicting labels, not despite them.

[19:50] To build on intuition, consider many conditional training paths at once. The teal cone is a region swept out by many training paths heading towards x_1, while the orange cone is an analogous region for many training paths heading towards x_1 prime. The learned model paths are drawn in red. Let's look at their behavior. Outside the cone intersections, each path follows the straight supervised signal towards the original destination.

[20:19] But within the cone intersection, where velocity labels are conflicting, the averaging effect of the MSE loss leads to this curvature. The model ends up pairing the endpoints differently from training. x_0 is connected to x_1 prime and x_0 prime is connected to x_1. There are no more intersections, just curved paths. This is the intuition behind learning a marginal velocity field.

[20:48] If you want a more rigorous proof, you can find it in the original Flow Matching paper. So once a model v_theta is trained, generating new samples is straightforward. Start from noise and follow the learned velocity field forward in time, using this ordinary differential equation. Solving the ODE from t equals zero to t equals one yields a generated sample x_1. In practice, we can't solve the ODE analytically through integrals, so we approximate it numerically.

[21:20] The simplest approach is the Euler method which chops the time interval from zero to one into smaller discrete intervals. Each step requires one model invocation, one forward pass through the neural network. The exact number of required steps depends on how curved the learnt velocity field is. If the field induces nearly straight trajectories, even a single step might suffice.

[21:46] If the trajectory curve significantly, then more steps are needed to stay on track. This is why trajectory curvature, the phenomenon we saw emerge from conflicting velocity labels, directly impacts the inference speed. This brings us to Rectified Flow, the concurrent work to Flow Matching that independently discovered the same foundational idea: learn a marginal velocity field from conditional straight line velocity labels.

[22:16] But on top of that shared foundation, Rectified Flow proposes one extra step to reduce the curvature of the learned velocity field. So the root cause of curvature are the intersecting training paths and the root cause of intersections is the independent coupling of the endpoints in the vanilla Flow Matching algorithm. Remember, I complained about this?

[22:40] So how could we choose x_0 and x_1 more strategically? The key idea Rectified Flow proposes a second training procedure. Once a vanilla Flow Matching model is trained, it acts as an endpoint matchmaker: start from a random point x_0, follow the trained model velocity field, and land on a real image x_1. The (x_0, x_1) pair is no longer independent.

[23:05] Producing a fresh training set this way will result in fewer intersections than random coupling. The second training stage is called reflow. With every reflow, the induced model paths are straighter and straighter, up to a point where a single Euler step might be enough. This is effectively a one step generative model as fast as GAN, but trained with a much more stable Flow Matching objective.

[23:34] Hopefully the Flow Matching training algorithm looks a lot less arbitrary by now. The one big topic I haven't covered is the equivalence between Flow Matching and diffusion. If you wanna see a side-by-side comparison, let me know in the comments. Otherwise, I'm ready to move on to other topics. Don't forget to check out diffusion.fyi. It's free with no sign in required, but feedback is much appreciated.

[23:59] Thanks for watching and I'll see you next time.
