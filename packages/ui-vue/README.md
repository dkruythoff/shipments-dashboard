# Shipment dashboard: Style guide (Vue)

The living style guide for the shipment dashboard.
Consists of a collection of components, and a Storybook setup to display and edit them.
Meant to be packaged as `@shipments/ui` for usage in any Vue apps.

## Stack

- [Vue](https://vuejs.org)
- [TypeScript](https://typescriptlang.org)
- [Vite](https://vite.dev)
- [Storybook](https://storybook.js.org)

## Development

Run the Storybook service: `docker compose up styleguide-vue`
The Storybook can be viewed at `http://localhost:6006`

## Adding components

Use the component generator to scaffold a new component:
`docker compose run styleguide-vue npm run add-component -- <ComponentName>`

## Components

- **SdHeader** — page header element
- **SdLayout** — page layout with header, aside, and main slots
- **SdNavigation** — sidebar navigation supporting links and actions
- **SdPage** — full page composition combining SdLayout and SdNavigation
- **SdPageShipmentsList** — page variant displaying a shipments table
- **SdTable** — data table with optional head and foot sections

## Testing

Run the testing service: `docker compose up styleguide-vue-test-watch`
This service runs the tests in watch mode. A visual change makes the
screenshot tests fail. If the change is intended, update the screenshots:
`docker compose run --rm styleguide-vue npm run test:update`
