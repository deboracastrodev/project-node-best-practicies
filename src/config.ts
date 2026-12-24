export interface Config {
  host: string;
  port: number;
}

const MAX_PORT = 65535;

export function readConfig(env: NodeJS.ProcessEnv): Config {
  return {
    host: parseHost(env.HOST ?? "127.0.0.1"),
    port: parsePort(env.PORT ?? "3000"),
  };
}

// An empty host would make the server listen on every network interface.
function parseHost(value: string): string {
  if (value.trim() === "") {
    throw new Error(`HOST must not be empty, got ${JSON.stringify(value)}`);
  }
  return value;
}

function parsePort(value: string): number {
  const port = Number(value);
  if (!/^\d+$/.test(value) || port > MAX_PORT) {
    throw new Error(`PORT must be an integer from 0 to ${MAX_PORT}, got ${JSON.stringify(value)}`);
  }
  return port;
}
