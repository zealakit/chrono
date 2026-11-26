import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));

test("[NQ11] the server renders the same trigger and panel ids on every request (X11)", () => {
  // A fresh process without the DOM setup, compiling `.svelte` for the server.
  const result = spawnSync(
    process.execPath,
    ["--import", here("./svelte-ssr-loader.ts"), here("./support/ssr-ids.ts")],
    { encoding: "utf8" },
  );
  assert.equal(result.status, 0, result.stderr);
  const renders = JSON.parse(result.stdout.trim().split("\n").at(-1) ?? "[]") as string[][];
  assert.equal(renders.length, 3);
  const [first = []] = renders;
  assert.ok(
    first.some((id) => id.endsWith("-trigger")),
    `a trigger id is rendered: ${first.join(",")}`,
  );
  for (const render of renders) assert.deepEqual(render, first);
});
