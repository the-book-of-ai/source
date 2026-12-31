---
video_id: "TCH_1BHY58I"
title: "Building makemore Part 2: MLP"
channel: "Andrej Karpathy"
speaker: null
published: 2022-09-12
url: "https://www.youtube.com/watch?v=TCH_1BHY58I"
duration: "PT1H15M39S"
topics:
  - neural networks
  - multilayer perceptron
  - character-level language models
  - embeddings
---

# Building makemore Part 2: MLP

## One-sentence summary

Karpathy implements the multilayer perceptron language model from Bengio et
al. 2003 as a character-level model for names, covering embeddings, the hidden
and output layers, cross-entropy loss, minibatch training, learning-rate
search, and train, validation, and test splits, and ends with a validation
loss of about 2.17.

## Key claims

These are the speaker's claims, taken from the timed automatic-caption
transcript. Loss values and parameter counts are as stated in the video. They
have not been checked by rerunning the code.

- **[00:01–02:04]** A bigram model uses only one character of context, and a
  count table grows exponentially with context length: 27 possibilities for
  one character, 729 for two, and about 20,000 for three. He moves to a
  multilayer perceptron following Bengio et al. 2003, which modeled words
  rather than characters.
- **[08:52–12:19]** He builds the dataset with a block size of three, so three
  characters predict the fourth, padding the start with dots.
- **[12:19–28:49]** He implements the embedding lookup table, explains how
  PyTorch tensor storage and views work, and builds the hidden layer and the
  output layer.
- **[29:47–37:33]** He computes the negative log likelihood loss by hand, then
  switches to F.cross_entropy, which is more efficient and numerically safer.
  The model has about 3,400 parameters.
- **[37:33–41:11]** Overfitting a batch of 32 examples drives the loss down,
  but not to zero, because the same context, such as the starting dots, is
  followed by different characters in the data.
- **[41:11–53:20]** He trains on the full dataset with minibatches, searches
  for a learning rate by sweeping exponentially from 0.001 to 1, and then
  decays the learning rate. He reports a loss of about 2.3, compared with
  2.45 for the earlier bigram model.
- **[53:20–1:00:47]** Because larger models can memorize the training set, he
  splits the data into training, validation, and test sets, roughly 80%, 10%,
  and 10%. Parameters are fit on the training split, hyperparameters are tuned
  on the validation split, and the test split is evaluated once at the end.
- **[1:00:47–1:11:30]** A larger hidden layer did not clearly help at first.
  Moving to 10-dimensional embeddings with 200 hidden neurons, about 11,000
  parameters, brought training and validation loss down to about 2.17 and
  2.2, and he notes the two starting to separate, a sign of overfitting.
- **[1:11:30–1:14:55]** His best validation loss was 2.17, and he invites
  viewers to beat it by changing layer sizes, embedding size, context length,
  or optimization settings. Samples from the model look more name-like than
  the bigram model's.

## Concepts

- Bigram models and context length
- Bengio et al. 2003 neural language model
- Character embeddings
- Negative log likelihood and cross entropy
- Minibatch gradient descent
- Learning-rate search and decay
- Training, validation, and test splits
- Overfitting and underfitting

## Relevance to the book

The lecture introduces embeddings, loss functions, and validation splits,
which are background for understanding how language models are trained and
evaluated, as discussed in Chapter 02. It is a teaching source rather than
guidance on current agent tooling.

## Transcript

The full transcript is
[`transcripts/transcript_TCH_1BHY58I.md`](transcripts/transcript_TCH_1BHY58I.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`, and the yt-dlp notes are in
[`../yt-dlp-transcripts.md`](../yt-dlp-transcripts.md).
