import assert from "node:assert/strict";
import { test } from "node:test";
import { runCheck } from "./support/run-check.mjs";

const manifest = JSON.stringify({ name: "@zealakit/chrono-vanilla", private: false });

test("[G6] check:internal-leak fails when a public .d.ts mentions /internal", () => {
  const result = runCheck("check-internal-leak.mjs", {
    "packages/vanilla/package.json": manifest,
    "packages/vanilla/dist/index.d.ts":
      'import type { GestureClaim } from "@zealakit/ui-engine/internal";\nexport declare const ok: GestureClaim;\n',
  });
  assert.equal(result.status, 1, result.stdout);
  assert.match(result.stderr, /index\.d\.ts: mentions @zealakit\/ui-engine\/internal/);
});

test("[G6] check:internal-leak requires a built dist", () => {
  const result = runCheck("check-internal-leak.mjs", {
    "packages/vanilla/package.json": manifest,
  });
  assert.equal(result.status, 1, result.stdout);
  assert.match(result.stderr, /no dist — run the build first/);
});

test("[G6] a public surface without /internal passes", () => {
  const result = runCheck("check-internal-leak.mjs", {
    "packages/vanilla/package.json": manifest,
    "packages/vanilla/dist/index.d.ts": "export declare const ok: string;\n",
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /no \/internal type/);
});
