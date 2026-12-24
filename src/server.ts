import { buildApp } from "./app.ts";
import { readConfig } from "./config.ts";

const { host, port } = readConfig(process.env);
const app = buildApp({ logger: true });

await app.listen({ host, port });
