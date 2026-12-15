import * as z from "zod";

export const ShipmentStatusOptions = /** @type {const} */ ([
  "pending",
  "transit",
  "delayed",
  "delivered",
]);

/** @typedef {(typeof ShipmentStatusOptions)[number]} ShipmentStatus */

export const ShipmentSchema = z.object({
  id: z.number(),
  origin: z.string(),
  destination: z.string(),
  status: z.enum(ShipmentStatusOptions),
  updatedAt: z.number().nullable(),
  createdAt: z.number(),
});

/** @typedef {z.infer<typeof ShipmentSchema>} Shipment */