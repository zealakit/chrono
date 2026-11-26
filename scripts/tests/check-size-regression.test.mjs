import assert from "node:assert/strict";
import { test } from "node:test";
import { runCheck } from "./support/run-check.mjs";

const manifest = JSON.stringify({ name: "@zealakit/chrono-vanilla", private: false });
/** Deterministic pseudo-random text so the gzip size clearly exceeds the 1 KB tolerance. */
function bulkText(count) {
  let seed = 0x2f6e2b1;
  const chars = [];
  for (let index = 0; index < count; index += 1) {
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    chars.push(String.fromCharCode(32 + (((value ^ (value >>> 14)) >>> 0) % 95)));
  }
  return chars.join("");
}
const bulky = `export const data = ${JSON.stringify(bulkText(12_000))};\n`;

test("[NP6] check:size-regression fails when an entry grows past 1 KB or 10 %", () => {
  const result = runCheck("check-size-regression.mjs", {
    "packages/vanilla/package.json": manifest,
    "packages/vanilla/dist/index.js": bulky,
    "size-baseline.json": JSON.stringify({
      note: "test",
      packages: { "@zealakit/chrono-vanilla": { gzip: 0, raw: 200_000 } },
    }),
  });
  assert.equal(result.status, 1, result.stdout);
  assert.match(result.stderr, /grew past 1 KB or 10 %/);
  assert.match(result.stderr, /@zealakit\/chrono-vanilla: \d+ B gzip, baseline 0 B/);
});

test("[NP6] check:size-regression fails without a baseline", () => {
  const result = runCheck("check-size-regression.mjs", {
    "packages/vanilla/package.json": manifest,
    "packages/vanilla/dist/index.js": "export const ok = 1;\n",
  });
  assert.equal(result.status, 1, result.stdout);
  assert.match(result.stderr, /size-baseline\.json is missing/);
});

const core = JSON.stringify({ name: "@zealakit/chrono-core", private: true });

test("[NP6] Core growth fails: private, but bundled into every published adapter", () => {
  const result = runCheck("check-size-regression.mjs", {
    "packages/core/package.json": core,
    "packages/core/dist/index.js": "export const ok = 1;\n",
    "packages/core/dist/calendar/big.js": bulky,
    "size-baseline.json": JSON.stringify({
      note: "test",
      packages: { "@zealakit/chrono-core": { gzip: 0, raw: 10 } },
    }),
  });
  assert.equal(result.status, 1, result.stdout);
  assert.match(result.stderr, /@zealakit\/chrono-core: \d+ B gzip, baseline 0 B/);
});

test("[NP6] an entry inside the tolerance passes, and other private packages are skipped", () => {
  const result = runCheck("check-size-regression.mjs", {
    "packages/vanilla/package.json": manifest,
    "packages/vanilla/dist/index.js": "export const ok = 1;\n",
    "packages/internal-tool/package.json": JSON.stringify({ name: "x", private: true }),
    "size-baseline.json": JSON.stringify({
      note: "test",
      packages: { "@zealakit/chrono-vanilla": { gzip: 50, raw: 10 } },
    }),
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /1 entries within 1 KB \/ 10 % of the baseline/);
});
