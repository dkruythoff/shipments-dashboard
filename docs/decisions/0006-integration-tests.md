# 0006. Integration tests in three kinds

- **Date:** 2026-12-24
- **Status:** Accepted

## Context

Unit tests cover plain logic and component tests cover each component on
its own; end-to-end tests cover the whole stack but are slow and few. In
between, the parts need to be tested working together: the API with its
database, the API with the frontends that read its data, and a view with
the components it renders. See [testing](../testing.md) for the full
strategy.

## Options considered

- **API in-process:** requests through the Hono app (`app.request()`)
  against the real seeded in-memory database. Fast, no network, and already
  in place.
- **Contract:** API tests parse every response with the `@shipments/types`
  Zod schemas. Cheap, and catches drift between the API and the shared
  types that frontends compile against.
- **App views with a stubbed API:** a view rendered with the real `Sd`
  components and its API layer stubbed with `vi.mock`. Catches wiring
  between the app and the library without a running API.
- **A mock server such as MSW** for the app views: stubs at the network
  level, closer to reality, but one more dependency, and the API layer is
  already a clear boundary to stub.
- **Only end-to-end:** fewer test kinds, but slow feedback, and a failure
  doesn't say which part broke.

## Decision

All three of the first options: API in-process, contract, and app views
with the API layer stubbed through `vi.mock`. No mock server.

## Consequences

- Each kind points at its own boundary when it fails: the database, the
  data shape, or the app's wiring.
- The contract only holds while the Zod schemas are the single source of
  the data shape; a type declared beside them would bypass it.
- A stubbed API layer can drift from the real one; the contract tests and
  the end-to-end level catch that.
