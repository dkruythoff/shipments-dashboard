import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { getAll } from "./db/index.js";

export const app = new Hono();

app.use(logger());

app.use(
  "/*",
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    allowMethods: ["GET"],
  }),
);

app.get("/health", (c) => {
  return c.text("ok");
});

app.get("/shipments", (c) => {
  return c.json(getAll());
});