import { expect, test } from "vitest";
import { readConfig } from "../src/config.ts";

test("listens on localhost:3000 when nothing is set", () => {
  expect(readConfig({})).toEqual({ host: "127.0.0.1", port: 3000 });
});

test("uses HOST and PORT from the environment", () => {
  expect(readConfig({ HOST: "0.0.0.0", PORT: "8080" })).toEqual({ host: "0.0.0.0", port: 8080 });
});

test.each(["0", "65535"])("accepts the boundary port %s", (port) => {
  expect(readConfig({ PORT: port }).port).toBe(Number(port));
});

test.each(["", " ", "abc", "-1", "65536", "80.5", "1e3", "0x50"])("rejects PORT=%j instead of falling back", (port) => {
  expect(() => readConfig({ PORT: port })).toThrow(/PORT/);
});

test.each(["", " "])("rejects HOST=%j instead of listening on every interface", (host) => {
  expect(() => readConfig({ HOST: host })).toThrow(/HOST/);
});
