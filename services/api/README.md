# Shipment dashboard: API

Tiny Node REST API to feed the dashboard.

## Stack

- [Node](https://nodejs.org), TypeScript run directly through Node's type
  stripping (no build step)
- [Hono](https://hono.dev)
- [SQLite (in-memory)](https://sqlite.org/), through `node:sqlite`

## Tests

`docker compose run --rm api npm test`

## Type check

`docker compose run --rm api npm run typecheck`

## Endpoints

### /shipments

#### GET response

```
[
  {
    "id": 1,
    "origin": "Imaginary Street 43\n12345 Vaporage\nTestcountry",
    "destination": "Destination Lane 56\n67890 Testage\nFooBar",
    "status": "pending",
    "updatedAt": null,
    "createdAt": 1779398487
  }
]
```

Notes:

- createdAt is a UNIX timestamp
- status is any of pending | transit | delayed | delivered
