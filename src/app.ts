import Fastify, { type FastifyInstance, type FastifyServerOptions } from "fastify";

export function buildApp(options: FastifyServerOptions = {}): FastifyInstance {
  const app = Fastify(options);

  // Liveness only: it must not depend on the database or any other service.
  app.get("/health", async () => ({ status: "ok" }));

  return app;
}
