



# Contributing to *The Book of AI*

> This is a reference for contributing to *The Book of AI*.

A reference book only stays useful if people maintain it. Corrections, updated benchmarks, clearer diagrams, and new lab modules are welcome.

## Repository Layout

- `chapters/` — Core book chapters (e.g., `05-building-a-working-stack.qmd`).
- `appendices/` — Reference material, including `glossary.qmd` and `colophon.qmd`.
- `_quarto.yml` — Book structure, navigation, and render settings.
- `.markdownlint.jsonc` — Active Markdown linting rules.

Reusable micro-labs and shared snippets use Quarto `{{< include >}}` shortcodes so they can be maintained in one place.

## Local Setup

1. Clone or fork the repository.

- clone is easier for contributors with write access, while fork is better for external contributors.

## Don't Edit

- docs/ — Generated site output (do not edit directly).
- glossary.yml — Generated glossary (do not edit directly). Maintained in appendices/glossary.qmd.

## Graphs (using Mermaid)

### Inline

```{mermaid}
%%| file: ../assets/diagrams/shared/agentic-engineering-stack.mmd
%%| label: fig-agentic-stack
%%| fig-cap: "The agentic engineering stack."
```

### Online Editor

[Mermaid live editor](https://mermaid.live/) is a great way to quickly prototype diagrams. You can copy the contents of any `.mmd` file into the editor, make changes, and then copy the updated code back into the source file.

## Glossary technical reference

Examples of how to link to glossary terms in the text:

```text
[{{< glossary "(AI) Artificial Intelligence" display="AI" popup="hover" >}}](https://the-book-of-ai.github.io/source/appendices/glossary.html#ai-artificial-intelligence)
```

## History

*This is a work in progress --started 2025-02-- to document [my](https://github.com/DavidGeeraerts) exploration of Artificial Intelligence, Large Language Models (LLM), Natural Language Models (NLM), Natural Language Processing (NLP), agents, agentic engineering, etc.*
