# 0004. TypeScript on Node, no build step

- **Date:** 2026-12-15
- **Status:** Accepted

## Context

The API and the shared types were JavaScript typed with JSDoc, checked by
the TypeScript compiler. The frontends are TypeScript. The goal is
TypeScript wherever it works without extra tooling, with a type check that
fails on any type error.

## Options considered

- **JSDoc, as before:** runs as is, but types live in comments, and the
  shared types differ in language from the frontends that use them.
- **TypeScript with a build step:** a compiler or loader between the
  source and Node.
- **TypeScript run by Node:** Node strips types itself, stable since
  v25.2.0 and v24.12.0, so the API runs on Node 26 without a build step.

## Decision

The API and `@shipments/types` are TypeScript, run directly by Node.
Imports name `.ts` files, and only erasable syntax is allowed
(`erasableSyntaxOnly`). Each has its own strict type check with
TypeScript 7.

## Consequences

- No `enum`, no parameter properties, no `namespace` with runtime code.
- Node refuses TypeScript files under a `node_modules` path. Workspace
  packages still work, because pnpm's links resolve to `packages/`.
- `node --test` finds `.test.ts` files without configuration.
- Type-aware lint rules for the API wait until `typescript-eslint` supports
  TypeScript 7 (see [0003](0003-eslint-and-stylelint.md)).
