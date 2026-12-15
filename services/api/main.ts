import { serve } from "@hono/node-server";
import { app } from "./app.ts";
import { close as closeDatabase } from "./db/index.ts";

const port = 8000;
const shutdownTimeout = 10_000;

// Startup: await external connections here, before serve(). The in-memory
// database opens synchronously when db/index.ts loads, so there are none yet.

const server = serve({ fetch: app.fetch, port }, () => {
	console.log(`Listening on port ${port}`);
});

const shutdown = (signal: NodeJS.Signals) => {
	console.log(`${signal} received, shutting down`);

	setTimeout(() => {
		console.error("Shutdown timed out");
		process.exit(1);
	}, shutdownTimeout).unref();

	server.close(() => {
		closeDatabase();
		console.log("Shut down");
		process.exit(0);
	});
};

process.once("SIGTERM", shutdown);
process.once("SIGINT", shutdown);
