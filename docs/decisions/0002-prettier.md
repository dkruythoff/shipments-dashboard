# 0002. Prettier as the formatter

- **Date:** 2026-12-15
- **Status:** Accepted

## Context

Code style has to be kept by tools, not by review, for every file type in
the repository: TypeScript, Vue single-file components, CSS, JSON, YAML and
Markdown.

## Options considered

- **Biome:** fast, and lints too, but formats whole `.vue` files only
  behind an experimental flag (December 2026).
- **Oxfmt:** fast, and aims to match Prettier's output, but still in beta
  (0.x), and its own formatter for Vue templates was new in v0.77.0
  (November 2026).
- **Prettier:** stable support for every file type here.

## Decision

Prettier, pinned to an exact version so its output changes only on
purpose. It takes its settings from `.editorconfig` (tabs, two wide; spaces
in YAML, `package.json` and Markdown) and has no config file of its own.
`pnpm format` writes, `pnpm format:check` checks.

## Consequences

- Editors must format with Prettier for every language. An editor's
  built-in formatter for one language (CSS, say) undoes Prettier's output
  on save.
- Prettier leaves blank lines and end-of-line comments where the author put
  them.
- Moving to Oxfmt later, if it proves worth it, is one formatting commit.
