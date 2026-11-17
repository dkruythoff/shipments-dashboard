import assert from "node:assert/strict";
import { test } from "node:test";
import { app } from "./app.js";

test("app: GET /health", async () => {
  const res = await app.request("/health");
  const body = await res.text();

  assert.equal(res.status, 200);
  assert.equal(body, "ok");
});

test("app: GET /shipments", async () => {
  const res = await app.request("/shipments");
  /** @type {Record<string, unknown>[]} */
  const body = await res.json();

  const stripped = body.map(({ createdAt, updatedAt, ...rest }) => rest);

  assert.deepEqual(stripped, [
    {
      id: 1,
      origin: "Imaginary Street 43\n12345 Vaporage\nTestcountry",
      destination: "Destination Lane 56\n67890 Testage\nFooBar",
      status: "pending",
    },
    {
      id: 2,
      origin: "Imaginary Street 43\n12345 Vaporage\nTestcountry",
      destination: "Destination Lane 56\n67890 Testage\nFooBar",
      status: "transit",
    },
    {
      id: 3,
      origin: "Imaginary Street 43\n12345 Vaporage\nTestcountry",
      destination: "Destination Lane 56\n67890 Testage\nFooBar",
      status: "delayed",
    },
    {
      id: 4,
      origin: "Imaginary Street 43\n12345 Vaporage\nTestcountry",
      destination: "Destination Lane 56\n67890 Testage\nFooBar",
      status: "delivered",
    },
  ]);
});