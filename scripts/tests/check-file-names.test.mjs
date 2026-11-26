import assert from "node:assert/strict";
import { test } from "node:test";
import { runCheck } from "./support/run-check.mjs";

test("[G8] check:file-names fails on a non-kebab-case source file", () => {
  const result = runCheck("check-file-names.mjs", {
    "packages/vanilla/src/MyFile.ts": "export const ok = 1;\n",
  });
  assert.equal(result.status, 1, result.stdout);
  assert.match(result.stderr, /MyFile\.ts" is not kebab-case/);
});

test("[G8] check:file-names fails on a non-kebab-case folder", () => {
  const result = runCheck("check-file-names.mjs", {
    "packages/vanilla/src/MyFolder/ok.ts": "export const ok = 1;\n",
  });
  assert.equal(result.status, 1, result.stdout);
  assert.match(result.stderr, /MyFolder" is not kebab-case/);
});

test("[G8] kebab-case sources and folders pass", () => {
  const result = runCheck("check-file-names.mjs", {
    "packages/vanilla/src/my-folder/my-file.ts": "export const ok = 1;\n",
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /kebab-case/);
});
