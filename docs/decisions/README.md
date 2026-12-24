# Decisions

Architecture decision records: one file per decision, numbered in the order
they were made. A record is not edited once accepted, apart from its status;
a changed decision gets a new record that supersedes the old one.

When a **Decide** line in [ROADMAP.md](../../ROADMAP.md) is settled, the
decision gets a record here.

- [0001. One pnpm workspace](0001-pnpm-workspace.md): accepted
- [0002. Prettier as the formatter](0002-prettier.md): accepted
- [0003. ESLint and Stylelint as the linters](0003-eslint-and-stylelint.md):
  accepted
- [0004. TypeScript on Node, no build step](0004-typescript-on-node.md):
  accepted
- [0005. One `Sd` namespace for components, classes and
  tokens](0005-sd-namespace.md): accepted
- [0006. Integration tests in three kinds](0006-integration-tests.md):
  accepted

## Format

```markdown
# NNNN. Title

- **Date:** YYYY-MM-DD
- **Status:** Accepted | Superseded by NNNN

## Context

What made a decision necessary.

## Options considered

The alternatives, and why each was or wasn't chosen.

## Decision

What was decided.

## Consequences

What follows from it, good and bad.
```
