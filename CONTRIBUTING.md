# `CONTRIBUTING.md`



```markdown
# Contributing to *The Book of AI*

A reference book only stays useful if people maintain it. Corrections, updated benchmarks, clearer diagrams, and new lab modules are welcome.

## Repository Layout

* `chapters/` — Core book chapters (e.g., `05-building-a-working-stack.qmd`).
* `appendices/` — Reference material, including `glossary.qmd` and `colophon.qmd`.
* `_quarto.yml` — Book structure, navigation, and render settings.
* `.markdownlint.jsonc` — Active Markdown linting rules.

Reusable microlabs and shared snippets use Quarto `{{< include >}}` shortcodes so they can be maintained in one place.

## Local Setup

1. Fork and clone the repository:
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/AI.git
   cd AI

## Don't Edit
- docs/ — Generated site output (do not edit directly).
- glossary.yml — Generated glossary (do not edit directly). Maintained in appendices/glossary.qmd.


## History

_This is a work in progress --started 2025-02-- to document [my](https://github.com/DavidGeeraerts) exploration of Artificial Intelligence, Large Language Models (LLM), Natural Language Models (NLM), Natural Language Processing (NLP), agents, agentic engineering, etc._