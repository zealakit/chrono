import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

/**
 * Guards for the engine-usage checker itself (plan 08-1 Step 1): it must pass on
 * this repo and every allow-list entry must point at a file that still exists, so
 * a stale exception cannot hide a duplicate for ever.
 */

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const script = join(root, "scripts", "check-engine-usage.mjs");

test("[G1] check-engine-usage passes on the repository", () => {
  const output = execFileSync(process.execPath, [script], {
    cwd: root,
    encoding: "utf8",
  });
  assert.match(output, /check-engine-usage: OK \(\d+ source files, \d+ allow-listed/);
});

test("[G1] every allow-listed file still exists", () => {
  const text = readFileSync(script, "utf8");
  const files = [...text.matchAll(/file: "([^"]+)"/g)].map((match) => match[1]);
  assert.ok(files.length > 0, "the allow-list has entries");
  for (const file of files) {
    assert.ok(existsSync(join(root, file)), `allow-listed file is gone: ${file}`);
  }
});
