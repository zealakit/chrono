import assert from "node:assert/strict";
import { test } from "node:test";
import { runCheck } from "./support/run-check.mjs";

test("[guard] check:size fails on a real violation, also through a symlinked path", () => {
  const violation = {
    "packages/core/package.json": JSON.stringify({ name: "@zealakit/chrono-core" }),
    "packages/core/dist/foundation/index.js": "export const value = 1;\n",
    "size-budgets.json": JSON.stringify({ "core/foundation": 0 }),
  };
  for (const viaSymlink of [false, true]) {
    const result = runCheck("check-size.mjs", violation, { viaSymlink, nodeModules: true });
    assert.equal(result.status, 1, `viaSymlink=${viaSymlink}: ${result.stdout}${result.stderr}`);
    assert.match(result.stderr, /over the 0 KB budget/, `viaSymlink=${viaSymlink}`);
  }
  const clean = runCheck(
    "check-size.mjs",
    {
      "packages/core/package.json": JSON.stringify({ name: "@zealakit/chrono-core" }),
      "packages/core/dist/foundation/index.js": "export const value = 1;\n",
      "size-budgets.json": JSON.stringify({ "core/foundation": 100 }),
    },
    { viaSymlink: true, nodeModules: true },
  );
  assert.equal(clean.status, 0, clean.stderr);
});
