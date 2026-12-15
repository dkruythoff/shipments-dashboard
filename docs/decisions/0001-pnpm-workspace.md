# 0001. One pnpm workspace

- **Date:** 2026-12-15
- **Status:** Accepted

## Context

The repository held three separate npm packages, each with its own
lockfile. Shared code (CSS, types, the Vue library) reached its consumers
through Vite aliases, `tsconfig` paths, environment variables and extra
Docker mounts. Versions of shared dependencies drifted between packages.
More frontends and packages are planned, which multiplies both problems.

## Options considered

- **Separate packages, as before:** every new package adds aliases, paths
  and mounts.
- **npm workspaces:** link local packages, but have no catalog for shared
  versions.
- **pnpm workspace:** links local packages, keeps shared versions in one
  catalog, and gives each package only the dependencies it declares.

## Decision

One pnpm workspace with one lockfile. Code that is imported lives in
`packages/`, code that runs lives in `services/`. Packages depend on each
other through `workspace:*`, and versions shared by several packages come
from the catalog in `pnpm-workspace.yaml`.

Each Docker image installs only its own service and what it depends on
(`pnpm install --frozen-lockfile --filter`), behind a BuildKit cache mount.
Containers don't install at start: the image's pnpm config sets the store
to the cache mount and turns off `verifyDepsBeforeRun`. Published ports
listen on localhost only.

## Consequences

- A package can't use a dependency it doesn't declare.
- Two packages can use different versions of the same dependency. Those
  running in one bundle must share one version (Vue in the app and its
  library), which is what the catalog is for.
- A lockfile change means rebuilding the images and starting with fresh
  volumes (`docker compose build`, then `docker compose up -V`).
- The `playwright` package is pinned to the Playwright image's version, so
  the tests find the image's browsers.
- Working on the host needs pnpm 12.
