---
video_id: "dfMeOTLSar8"
title: "Google Shrunk 31GB of AI Memory Down to 4GB (TurboQuant)"
channel: "Kai"
speaker: null
published: 2026-07-24
url: "https://www.youtube.com/watch?v=dfMeOTLSar8"
duration: "PT8M10S"
topics:
  - turboquant
  - vector search
  - quantization
  - kv cache
  - rag
---

# Google Shrunk 31GB of AI Memory Down to 4GB (TurboQuant)

## One-sentence summary

Kai explains that Google's TurboQuant compresses vector indexes — not models — by rotating vectors so their coordinates follow a known distribution and can be rounded optimally without ever training on the data, shrinking a 10-million-vector index from about 31 GB to about 4 GB, with the same math also cutting KV-cache memory roughly sixfold.

## Key claims

These are the creator's claims, summarized from the transcript; they have not
been independently verified. Ranges come from the `[mm:ss]` prefixes in the
transcript.

- **[00:02–00:37]** The headline compression applies to the vector index behind RAG, agents and semantic search: 10 million embeddings that occupied about 31 GB of RAM fit in roughly a quarter of that and, in the cited benchmark, searched faster than Meta's FAISS.
- **[00:37–01:17]** Unlike product quantization, which trains a codebook with K-means over your data and must be retrained when data drifts, TurboQuant is data-oblivious: it never looks at the vectors, so its output is identical on any dataset.
- **[01:17–02:05]** A modern embedding can exceed 1,500 dimensions at 4 bytes per 32-bit float, about 6 KB per vector, so 10 million vectors mean tens of gigabytes held in memory all day; older compression also leaks bits back by storing full-precision constants per block.
- **[02:35–03:50]** TurboQuant multiplies every vector by one shared random rotation, after which each coordinate independently follows a known bell curve; rounding boundaries can therefore be computed once from theory with Lloyd-Max quantisation, packing a 1,500-dimension vector from 6 KB into 384 bytes (16:1).
- **[03:50–04:19]** A second one-bit sign trick, QJL, cleans up the residual error, bringing total distortion within about 2.7x of the Shannon limit for that size.
- **[04:19–05:08]** Google published TurboQuant only as a research paper; independent developer Ryan Codrey (as named in the transcript) turned it into Turbovec, written in Rust with Python bindings, online ingest with no training or rebuild step, and integrations for LangChain and LlamaIndex.
- **[05:08–05:57]** Turbovec's hand-written SIMD kernels beat FAISS fast scan by 10–19% on ARM in the speaker's account, filter allowed IDs inside the search rather than after it, and run entirely on the user's own hardware — suited to private, air-gapped retrieval for hospitals or banks.
- **[05:57–06:20]** The same rotation math compresses the KV cache to about three bits with almost no quality drop (roughly 6x), and the four-bit version computes attention up to eight times faster than uncompressed keys on a top data-centre GPU, roughly halving long-context serving cost.
- **[06:20–06:43]** Memory-chip makers Micron and Western Digital slid a few percent on the news, which the speaker reads as backwards under Jevons paradox: cheaper memory historically creates more demand, not less.
- **[06:43–07:53]** The rotation trick already ships inside Qdrant, but Google released a paper and algorithm, not a supported product; the speaker advises that under a few hundred thousand vectors current setups are fine, while millions of vectors or hourly long-context serving make this the first lever to pull.

## Concepts

- Embeddings and vector indexes
- Data-oblivious quantization vs learned codebooks (product quantization)
- Random rotation making coordinates follow a known distribution
- Lloyd-Max rounding and bit packing
- QJL residual correction and the Shannon limit
- KV-cache compression for long-context serving
- Jevons paradox

## Relevance to the book

Supports the retrieval and vector-store cost discussion for RAG systems in Chapter 04, the inference-memory and KV-cache sizing material in Chapter 03, and the practical stack choices in Chapter 05. Benchmark and market figures are the speaker's as of 2026-07-24 and should be rechecked before citing.

## Transcript

The full transcript is
[`transcripts/transcript_dfMeOTLSar8.md`](transcripts/transcript_dfMeOTLSar8.md)
(yt-dlp, automatic English captions, cleaned). Cite ranges from the `[mm:ss]`
prefixes in that file.
