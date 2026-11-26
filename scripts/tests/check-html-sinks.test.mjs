import assert from "node:assert/strict";
import { test } from "node:test";
import { runCheck } from "./support/run-check.mjs";

const manifest = JSON.stringify({ name: "@zealakit/chrono-vanilla", private: false });

test("[G5] check:html-sinks fails on a real HTML sink", () => {
  const result = runCheck("check-html-sinks.mjs", {
    "packages/vanilla/package.json": manifest,
    "packages/vanilla/src/bad.ts":
      'export const write = (el: HTMLElement) => { el.innerHTML = "<b>x</b>"; };\n',
  });
  assert.equal(result.status, 1, result.stdout);
  assert.match(result.stderr, /bad\.ts: innerHTML/);
});

test("[G5] check:html-sinks scans Core too (its dist ships in every adapter)", () => {
  const result = runCheck("check-html-sinks.mjs", {
    "packages/core/package.json": JSON.stringify({ name: "@zealakit/chrono-core", private: true }),
    "packages/core/src/bad.ts": "export const html = { dangerouslySetInnerHTML: {} };\n",
  });
  assert.equal(result.status, 1, result.stdout);
  assert.match(result.stderr, /dangerouslySetInnerHTML/);
});

test("[G5] a source without sinks passes", () => {
  const result = runCheck("check-html-sinks.mjs", {
    "packages/vanilla/package.json": manifest,
    "packages/vanilla/src/ok.ts": "export const ok = 1;\n",
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /no HTML sinks/);
});
