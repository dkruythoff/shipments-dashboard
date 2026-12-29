# Roadmap

Shipments dashboard is one dashboard built several ways: a shared API, shared
CSS and types, and frontends in different frameworks. This file lists the
project's goals and the work towards them. A task is done when it meets the
goals.

Tasks are ticked in the commit or pull request that completes them. A
**Decide** line marks a choice still open; once made, the decision replaces
it and gets a record in [docs/decisions](docs/decisions/README.md).

## Goals

- **One code style.** One set of rules for all code, bent as little as
  possible for framework-specific files.
- **Style enforced by tools.** A configured formatter and linters keep the
  code in style, not review.
- **Type safety.** TypeScript where it works out of the box; elsewhere plain
  JavaScript with JSDoc types. Either way a type checker runs, and a type
  error counts as broken code.
- **Tested at every level.** Unit tests cover happy and error paths, and
  every rendered unit has visual regression tests. Integration tests cover
  how the parts work together. End-to-end tests produce a short report with
  recorded evidence: the main record of whether a change works.
- **Shared across frameworks.** Where frameworks differ in how components
  work together (props, events, slots, styling), the project picks the
  approach that is easiest to share between them.

## Stage 1: Vue, finished

The Vue frontend, the API and the shared packages, complete against the
goals, ready to serve as the example for every other frontend.

- [x] 1. **Workspace.** One pnpm workspace instead of three separate
      packages.
  - [x] Imported code moves to `packages/`; `services/` keeps what runs:
    - `shared/css` → `packages/css` (`@shipments/css`)
    - `services/api/types` → `packages/types` (`@shipments/types`)
    - `services/styleguide-vue` → `packages/ui-vue` (`@shipments/ui-vue`,
      still runs Storybook)
    - the app is renamed `@shipments/app-vue`
  - [x] Root `package.json` (private, `packageManager`, `test` and
        `typecheck` across all packages), `pnpm-workspace.yaml` with a catalog
        for shared versions, one `pnpm-lock.yaml` replacing the three
        `package-lock.json` files, a root `.dockerignore`.
  - [x] Packages depend on each other through `workspace:*`;
        `@shipments/types` declares its own `zod`. Removed: Vite aliases,
        `paths` entries, `SHIPMENTS_*_PATH` variables, extra mounts.
  - [x] TypeScript stays on 6 in the Vue packages and on 7 in the API, until
        `vue-tsc` is confirmed on 7.
  - [x] Docker: images build from the repo root and install with
        `pnpm install --frozen-lockfile --filter`, behind a BuildKit cache
        mount. Compose mounts the repo with a volume per `node_modules`.
        Storybook runs as a non-root user. Compose services renamed `ui-vue`
        and `ui-vue-test-watch`.
- [x] 2. **Formatting, linting, typing.**
  - [x] `.editorconfig`: tabs (2 wide), LF, UTF-8, a final newline, trailing
        whitespace trimmed; spaces in YAML, `package.json` and Markdown;
        trailing whitespace kept in Markdown.
  - [x] Prettier as the formatter, run over the whole repo in one
        formatting-only commit.
  - [x] ESLint and Stylelint for scripts and CSS.
  - [x] A type check in every package, run from the root. The API and the
        shared types are TypeScript, run by Node without a build step.
- [x] 3. **Naming.** One `Sd` prefix for components, files, CSS classes and
      tokens (`SdTable`, `.sd-table`, `sd-table__row`, `--sd-color-…`).
      `add-component` follows, and keeps the exports in
      `components/index.ts` sorted alphabetically.
- [x] 4. **Test strategy.** What each level of the test pyramid covers, where
      it runs and with which tools: [docs/testing.md](docs/testing.md).
      Integration tests in three kinds: API in-process, contract, app views
      with a stubbed API layer.
- [ ] 5. **Library cleanup.** Table API, row keys, navigation as real links
      with an optional router hook, typed slots. **Decide:** the table API.
- [ ] 6. **API growth.** A richer data model, with filtering as the way to
      interact. The data is a display-only dummy: read-only, seeded at every
      start, with dates relative to the start time. **Decide:** login or not;
      when to version the API; how large the data model grows.
- [ ] 7. **Vue frontend.** The full design and the views on the new data,
      with loading and error states.
- [ ] 8. **Tests completed.** Every level from step 4 in place, including the
      end-to-end report with recording.
- [ ] 9. **Production mode.** Multi-stage builds, one origin for the app and
      the API, a separate production command. Every Storybook is built as a
      static site. **Decide:** how the app and the Storybooks are served
      (subdomains are the first option to weigh).
- [ ] 10. **Docs and handoff.** `CONVENTIONS.md`, `CONTRIBUTING.md`, README
      and `ARCHITECTURE.md`; the setup for workers that pick up roadmap tasks.
      **Decide:** where workers run.

## Later phases

- **React.** A React frontend on the same API, following the Vue example.
- **Static HTML.** The API renders the app from its own templates, chosen
  through content negotiation.
- **Svelte.** A Svelte frontend on the same API.
- **Metaframeworks.** Nuxt, Next.js and SvelteKit on top of the existing
  components. Effort and order are weighed first.
- **Other backends.** The API recreated in other languages or runtimes.
- **Native custom elements.** Low priority. An experiment in how far custom
  elements get without a framework, dependencies or a build step: light DOM,
  taking over server-rendered HTML. Stopping there is a valid outcome.
