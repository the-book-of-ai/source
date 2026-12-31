---
video_id: "anLahYrEFiQ"
title: "What is Multimodal RAG? Unlocking LLMs with Vector Databases"
channel: "IBM Technology"
speaker: "Martin Keen and Josh Spurgin"
published: 2026-02-16
url: "https://www.youtube.com/watch?v=anLahYrEFiQ"
duration: "PT11M13S"
topics:
  - multimodal RAG
  - vector databases
  - embeddings
  - retrieval
  - context engineering
---

# What is Multimodal RAG? Unlocking LLMs with Vector Databases

## One-sentence summary

Martin Keen and Josh Spurgin explain three approaches to multimodal RAG—converting everything to text, hybrid retrieval with a multimodal LLM, and full multimodal retrieval over a shared vector space—and compare their trade-offs in fidelity, cost, and complexity.

## Key claims

These are the speakers' claims, taken from the timed transcript.

- **[00:00–00:57]** RAG retrieves external information such as current documents or search results and embeds relevant passages into the prompt sent to a large language model. In their example, a VPN-policy question causes RAG to pull the latest policy document and insert only the relevant paragraphs into the input prompt.
- **[00:57–01:54]** Real-world data is not only text: policies may include network diagrams, screenshots, scanned PDFs, video, and audio. Multimodal RAG is needed so the model can understand and retrieve images and text together, and non-text modalities require their own preprocessing and embeddings.
- **[01:54–03:33]** In the classic RAG setup, documents are chunked and passed through an embedding model offline, and the resulting vectors are stored in a vector database. At query time, the retriever embeds the question with the same model, looks up the closest vectors, returns the top matching chunks, and bundles them into a context block next to the original query.
- **[03:33–04:56]** The simplest multimodal approach, which they call "text-ify everything RAG," sends images and screenshots through a captioning model and video or audio through speech-to-text, then runs ordinary text RAG. The catch is that captioning can lose visual context and spatial relationships, such as a red primary path and a blue failover path in a network diagram.
- **[04:56–07:24]** Hybrid multimodal RAG keeps text-based retrieval but uses a multimodal LLM that can take text, images, audio, and video as input. The system stores pointers back to the original non-text data, so when a caption is retrieved it can pass both the context text and the actual image to the multimodal model alongside the prompt.
- **[07:24–08:46]** The trade-off in hybrid multimodal RAG is that retrieval is still only as good as the text side: weak captions or transcripts may prevent the retriever from ever surfacing the right image or clip. The approach struggles when the important signal is mainly visual or not easily represented by a textual description.
- **[08:46–10:38]** Full multimodal RAG uses a multimodal embedding stack with encoders for text, images, audio, and other modalities that have been trained or aligned to map into a shared vector space. A single query vector can then directly retrieve policy paragraphs, network diagrams, or key video frames; the trade-off is cost and complexity, requiring strong multimodal encoders, more compute, and sometimes summarization to avoid blowing up the context window.
- **[10:38]** The recap distinguishes the three approaches: text-ify everything RAG converts all modalities to text; hybrid multimodal RAG retrieves over text but lets a multimodal LLM see the originals; full multimodal RAG makes both retrieval and generation fully multimodal.

## Concepts

- Retrieval-augmented generation (RAG)
- Multimodal RAG
- Vector databases and similarity search
- Embedding models and shared vector spaces
- Image captioning and speech-to-text preprocessing
- Hybrid retrieval with pointers to original media
- Multimodal LLMs
- Context-window management

## Relevance to the book

This source supports Chapter 05's treatment of context engineering, retrieval, memory, and building a stack: it shows how retrieval design determines what evidence reaches the model and how modality choices trade fidelity against cost and complexity. It also connects to Chapter 02's foundations on embeddings and model inputs, and to Chapter 03's discussion of local-first stacks where vector databases and embedding models are selected as components.

## Transcript

The full transcript is
[`transcripts/transcript_anLahYrEFiQ.md`](transcripts/transcript_anLahYrEFiQ.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain
and the file's frontmatter (`title`, `channel`, `channel_id`, `published`,
`url`, `language`, `caption_source`, `method`) are in
`.agents/skills/youtube-source/SKILL.md`.
