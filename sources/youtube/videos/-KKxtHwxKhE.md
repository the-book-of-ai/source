---
video_id: "-KKxtHwxKhE"
title: "How Linear Algebra Powers Machine Learning (ML)"
channel: "IBM Technology"
speaker: "Fangfang Lee"
published: 2026-03-19
url: "https://www.youtube.com/watch?v=-KKxtHwxKhE"
duration: "PT11M19S"
topics:
  - linear algebra
  - machine learning foundations
  - vectors and matrices
  - embeddings
  - dimensionality reduction
  - singular value decomposition
---

# How Linear Algebra Powers Machine Learning (ML)

## One-sentence summary

Fangfang Lee explains how linear algebra converts images, text, audio, and other raw data into scalars, vectors, matrices, and tensors, then uses operations such as distance metrics, matrix multiplication, and SVD to support machine learning and neural networks.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:26]** Machine learning models translate images, text, audio, and video into mathematics. Linear algebra provides the framework to represent, manipulate, and transform that data, including expressing an image as a numerical matrix in a high-dimensional space where relationships and patterns can be measured and learned.
- **[00:58–02:26]** Linear algebra converts raw data into mathematical objects through four fundamental types: scalars, vectors, matrices, and tensors. A scalar is a single number, a vector is a one-dimensional list, a matrix is a two-dimensional row-and-column structure, and a tensor generalizes this to higher dimensions; an image can be represented as a matrix of pixel intensities.
- **[02:57–03:27]** After raw data is vectorized, frameworks such as PyTorch, Keras, and TensorFlow can perform vector operations at scale. Text can be tokenized and represented as vectors that capture semantic meaning, and sentence similarity can be compared by measuring distance between their embeddings.
- **[03:27–05:11]** The speaker describes Euclidean distance as a point-wise difference summed across dimensions and square-rooted, producing an unbounded scalar, while cosine similarity measures the angle between vectors using their dot product divided by their magnitudes and produces a value between negative one and one.
- **[05:44–06:59]** Cosine similarity is presented as a standardized bounded metric; perpendicular vectors are described as representing independent features. The vector dot product extends to matrix dot product, which the speaker says is used in neural networks ranging from simple vanilla networks to state-of-the-art transformers.
- **[07:54–09:39]** Singular value decomposition factorizes a large matrix into three smaller matrices: U, Sigma, and V-transposed. In the speaker's movie-rating example, U captures row or user-space features, Sigma is diagonal and ordered by importance, and V-transposed captures column or movie-space features; the smaller matrices can be reconstructed and the most informative features retained.
- **[10:15–10:49]** Linear algebra transforms raw data into structured numerical representations, enables efficient computation through matrix operations, and supports large-scale optimization through libraries such as PyTorch and TensorFlow. SVD further reduces dimensionality and highlights the most informative structure in the data.

## Concepts

- Scalars, vectors, matrices, and tensors
- Vectorization and embeddings
- Euclidean distance and cosine similarity
- Matrix dot product
- Singular value decomposition
- Dimensionality reduction
- Neural network computation

## Relevance to the book

This source provides foundational background for Chapters 01 and 02, where model representations and mathematical foundations are introduced. Its treatment of embeddings, similarity metrics, matrix operations, and SVD also supports later discussion of context, memory, and efficient representation in Chapter 05.

## Transcript

The full transcript is
[`transcripts/transcript_-KKxtHwxKhE.md`](transcripts/transcript_-KKxtHwxKhE.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
