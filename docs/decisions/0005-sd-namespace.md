# 0005. One `Sd` namespace for components, classes and tokens

- **Date:** 2026-12-24
- **Status:** Accepted

## Context

Components were named with a lowercase prefix per framework (`vTable` in
Vue, `rTable` in React), CSS blocks with a `c-` prefix, and tokens had no
prefix at all. Frameworks set different rules for component names: React
and Svelte require a capital first letter, Vue's style guide wants names of
more than one word, and Angular selectors need a hyphen. The components and
their CSS are meant to run on pages the project doesn't own, where
unprefixed classes and custom properties can collide with the host's.

## Options considered

- **A prefix per framework** (`vTable`, `RTable`): what the project had.
  Breaks React's capital rule in lowercase form, and gives the same
  component a different name in every frontend.
- **No prefix:** single-word names such as `Table` fail Vue's multi-word
  rule and clash with native elements, and the CSS has no namespace.
- **One `Sd` prefix everywhere:** meets every framework's rule, names a
  component the same in each frontend, and gives the CSS a namespace too.

For the CSS, the utility class `.scroll-h` and the state class `.is-active`
could have stayed unprefixed, as shared helpers. They are prefixed too, so
that everything the project ships stays inside one namespace and a linter
can check it without exceptions.

## Decision

- Components, their files and folders, and their types: `SdTable`,
  `SdTable.vue`, `SdTableProps`.
- CSS classes: BEM in the `sd-` namespace (`.sd-table`,
  `.sd-navigation__item`, `.sd-navigation__item--active`), utilities too
  (`.sd-scroll-h`). Component CSS files are named after their block
  (`sd-table.css`).
- Custom properties: `--sd-…` (`--sd-color-navy-800`, `--sd-space-4`).
- Test ids follow the block: `data-testid="sd-table"`.
- Stylelint enforces the class and custom property names
  (`selector-class-pattern`, `custom-property-pattern`, which also checks
  names used in `var()`).
- `add-component` adds the prefix unless the name already has it, and keeps
  the exports in `components/index.ts` sorted alphabetically.

App code is not part of the library and takes no prefix.

Names go from general to specific: what a thing is comes first, which one
it is follows (`SdPageShipmentsList`, `ViewShipments`), so related things
sort together. This is the Vue style guide's strongly recommended rule
"Order of words in component names".

## Consequences

- Every frontend imports the same component names, so examples and docs
  carry over between frameworks.
- Names are longer, in templates and in CSS.
- A third-party class or custom property in the CSS fails the lint and
  needs a rule-level exception.
- Native web components can take the same namespace as `<sd-table>`; how
  they are styled is still open.
