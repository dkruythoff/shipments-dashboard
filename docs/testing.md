# Testing

What each level of the test pyramid covers, which tool runs it and where.
The levels are put in place in roadmap step 8; this file states the target.

## Levels

- **Static:** types and code style. TypeScript, ESLint, Stylelint,
  Prettier.
- **Unit:** plain TypeScript logic. `node:test` on Node, Vitest through
  Vite.
- **Component:** each `Sd` component on its own. Vitest browser mode.
- **Integration:** parts working together. `node:test`, Vitest browser
  mode.
- **End-to-end:** user journeys through the running stack, recorded.
  Playwright Test.

### Static

A type error or lint finding counts as broken code. `pnpm typecheck`,
`pnpm lint` and `pnpm format:check` run from the root.

### Unit

Plain TypeScript, no framework: API handlers and the seed, the Zod schemas
in `@shipments/types`, the app's API layer and the adapters that turn API
data into component props. Business logic stays out of components, so it is
tested here and not through a rendered view.

The runner follows where the code runs: `node:test` for code Node runs
directly (the API, the shared types), Vitest for code that goes through
Vite (the app, the component library), since Vite resolves imports that
Node does not. Every unit covers its happy path and its error paths.

### Component

Each component in `packages/ui-vue` is rendered in a real browser through
Vitest browser mode, in Chromium and Firefox. A component test checks:

- rendering, from the component's mocks;
- interaction: events and their payloads;
- appearance: a screenshot compared with the committed baseline;
- accessibility: no axe violations.

Baselines change only through `test:update`, never in a watch run.

### Integration

Three kinds, decided in
[ADR 0006](decisions/0006-integration-tests.md):

- **API in-process:** requests through the Hono app (`app.request()`)
  against the real seeded database, no network.
- **Contract:** every API response in those tests is parsed with the
  `@shipments/types` Zod schemas, so the API and the frontends agree on the
  shape of the data.
- **App views:** a view rendered in Vitest browser mode with the real `Sd`
  components, and its API layer stubbed at the boundary with `vi.mock`.

### End-to-end

Playwright Test drives the app in Chromium and Firefox against the running
stack (`docker compose up`), from a Compose service of its own. A few
journeys, not every case: the list loads, an API error shows its error
state, and filtering once the API supports it. Each page is checked with
axe (`@axe-core/playwright`).

Every test is recorded on video, and the run produces Playwright's HTML
report. The report is the main record of whether a change works: it goes
with every pull request, so a reviewer can watch the result instead of
reading every diff.

## Where tests run

Everything runs in Docker, in the Playwright image for anything that needs
a browser. `pnpm test` runs the unit, component and integration levels in
every package. `pnpm test:e2e` runs the end-to-end level and needs the
stack running.

## Browsers

Chromium and Firefox. WebKit is left out: it caused problems in an earlier
setup. Whether it is needed gets checked again later.

## Open

To settle in step 8, when the tools are installed:

- whether `@playwright/test` can share the `playwright` 1.60.0 version
  that Vitest browser mode uses;
- how axe runs inside Vitest browser mode (`axe-core` directly, or a
  wrapper);
- whether the HTML report shows the videos, or links to them.
