# 0003. ESLint and Stylelint as the linters

- **Date:** 2026-12-15
- **Status:** Accepted

## Context

Scripts, Vue templates and CSS need linting. Later rules will enforce the
design system: no raw element where a library component exists in
templates, and only design tokens for values in CSS.

## Options considered

- **Oxlint:** much faster, but lints only the `<script>` blocks of Vue
  files, and its ESLint-compatible JS plugins are alpha.
- **Biome:** lint and format in one tool, but Vue template support is
  experimental.
- **ESLint with `eslint-plugin-vue`, and Stylelint:** lint templates fully,
  and support custom rules and plugins for the design-system rules.

## Decision

ESLint with the recommended rule sets of `@eslint/js`, `typescript-eslint`
and `eslint-plugin-vue`, and Stylelint with `stylelint-config-standard`,
adjusted to the project's conventions: BEM class names, `@import` with a
string, the `grid-template` longhands, and blank lines left to the author.
Rules that clash with Prettier are turned off. `pnpm lint` always runs both
linters, each with a cache.

Findings that belong to a later roadmap step are left failing until that
step fixes them.

## Consequences

- `typescript-eslint` supports TypeScript up to 6.0, so the root installs
  TypeScript 6 for linting, and type-aware rules wait until it supports
  TypeScript 7.
- If linting gets slow as the repository grows, Oxlint can run in front of
  ESLint, with `eslint-plugin-oxlint` turning off the rules both cover.
