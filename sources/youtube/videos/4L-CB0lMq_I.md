---
video_id: "4L-CB0lMq_I"
title: "Synthetic Data Generation for Smarter AI Workflows"
channel: "IBM Technology"
speaker: "Legare Kerrison"
published: 2026-02-24
url: "https://www.youtube.com/watch?v=4L-CB0lMq_I"
duration: "PT3M50S"
topics:
  - synthetic data generation
  - data pipelines
  - unstructured data extraction
  - privacy-preserving AI
  - model fine-tuning
  - chatbot development
---

# Synthetic Data Generation for Smarter AI Workflows

## One-sentence summary

Legare Kerrison describes how synthetic data generation can turn unstructured source material into validated question-and-answer training data, with local pipelines intended to preserve privacy and support reproducible AI workflows.

## Key claims

These are the speaker's claims, taken from the timed transcript.

- **[00:00–00:41]** Kerrison frames the problem with a scientific paper: paragraphs, tables, and equations are unstructured text that models cannot learn from directly, so the material must first be structured. He adds that even after structuring, there may not be enough data to shift a base model's existing weights by adding the information.
- **[00:41–01:28]** He says the first step is extracting meaningful context such as sections, headings, and text. Open source tools like Docling can convert PDFs or scanned documents into structured data using OCR and parsing. The next step is teaching the model how to respond by training it on question-and-answer pairs that exemplify the desired behavior, called Q&A seed data.
- **[01:28–02:23]** With seed data in place, Kerrison says a model that understands the distribution and relationships in the real data can generate new examples following the same patterns. For chatbots, this can mean expanding a few manually written Q&A pairs into more realistic ones. He describes open source projects like SDGHub as supporting synthetic data generation flows: pipelines that generate, transform, and validate examples, checking faithfulness to the source, relevance to the source, and data diversity.
- **[02:23–02:55]** He says these flows can run locally so source data never has to leave the environment, while connecting under the hood to an OpenAI-compatible endpoint, Claude, an Ollama VLM, or a hosted model to generate Q&A pairs, critique them, and score their faithfulness. Validated data can then be exported as CSV or JSON and added to a model training or development pipeline. He summarizes the point as control, not just text generation.
- **[02:55]** Kerrison claims synthetic data can preserve privacy by being statistically similar to the source while containing no real identifiers. He also says it can balance rare classes, augment limited domains, and test pipelines before deployment, and that the process is reproducible for enterprise AI workflows. He presents this as useful whether fine-tuning a small domain-specific model or building an agent that answers questions from technical papers.

## Concepts

- Synthetic data generation
- Q&A seed data
- Data generation, transformation, and validation pipelines
- Faithfulness, relevance, and diversity checks
- Unstructured document extraction with OCR and parsing
- Local execution and privacy preservation
- Reproducible enterprise AI workflows
- Fine-tuning and domain-specific models

## Relevance to the book

This source connects to Chapter 03's local-first execution model and Chapter 05's treatment of evaluations, context, and building a stack. It illustrates a pipeline pattern in which source data is extracted, synthetic examples are generated and validated, and outputs are exported into training or development workflows. Its privacy and reproducibility claims are also relevant to Chapter 06's governance and production concerns, though the speaker's product and capability statements should be treated as claims rather than verified results.

## Transcript

The full transcript is
[`transcripts/transcript_4L-CB0lMq_I.md`](transcripts/transcript_4L-CB0lMq_I.md).
Cite ranges from the `[mm:ss]` prefixes in that file.
