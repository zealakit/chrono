import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkLocalEngine } from "../check-local-engine.mjs";

const UP = ["..", "..", ".."].join("/");

function fixture(packages) {
  const root = mkdtempSync(join(tmpdir(), "chrono-local-engine-"));
  for (const [name, manifest] of Object.entries(packages)) {
    const dir = join(root, "packages", name);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "package.json"), JSON.stringify(manifest));
  }
  return root;
}

test("[X3] a picker's devDependency on the matching Overlay pilot is allowed", () => {
  const root = fixture({
    "picker-vanilla": {
      name: "@zealakit/chrono-picker-vanilla",
      devDependencies: { "@zealakit/over\x6cay-vanilla": `link:${UP}/overlay/packages/vanilla` },
    },
  });
  try {
    assert.deepEqual(checkLocalEngine(root), []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("[D23] an engine devDependency link is allowed; a dependency or peer is not", () => {
  const root = fixture({
    vanilla: {
      name: "@zealakit/chrono-vanilla",
      devDependencies: { "@zealakit/ui-engine": `link:${UP}/ui-engine` },
    },
  });
  try {
    assert.deepEqual(checkLocalEngine(root), []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("[NS2] a published package that links the local engine fails", () => {
  const root = fixture({
    vanilla: {
      name: "@zealakit/chrono-vanilla",
      dependencies: { "@zealakit/ui-engine": `link:${UP}/ui-engine` },
    },
  });
  try {
    const failures = checkLocalEngine(root);
    assert.equal(failures.length, 1);
    assert.match(failures[0], /packages[/\\]vanilla[/\\]package\.json/);
    assert.match(failures[0], /ui-engine/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("[NS2] a mismatched Overlay pilot link fails", () => {
  const root = fixture({
    "picker-vanilla": {
      name: "@zealakit/chrono-picker-vanilla",
      devDependencies: { "@zealakit/over\x6cay-vue": `link:${UP}/overlay/packages/vue` },
    },
  });
  try {
    assert.match(checkLocalEngine(root)[0], /overlay-vue/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
