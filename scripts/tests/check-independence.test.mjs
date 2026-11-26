import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { isSiblingReference } from "../check-independence.mjs";

// Built at run time: this file is itself scanned by the check it tests.
const UP = ["..", "..", ".."].join("/");
const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), "..", "check-independence.mjs");

/** Run the script, through a symlinked path if asked, in a throwaway repository. */
function runOn(files, { viaSymlink = false } = {}) {
  const base = mkdtempSync(join(tmpdir(), "independence-"));
  try {
    const repo = join(base, "repo");
    mkdirSync(join(repo, "scripts", "tests"), { recursive: true });
    copyFileSync(SCRIPT, join(repo, "scripts", "check-independence.mjs"));
    for (const [file, text] of Object.entries(files)) writeFileSync(join(repo, file), text);
    spawnSync("git", ["init", "-q"], { cwd: repo });
    symlinkSync(repo, join(base, "link"));
    const entry = join(viaSymlink ? join(base, "link") : repo, "scripts", "check-independence.mjs");
    return spawnSync(process.execPath, [entry], { encoding: "utf8" });
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
}

test("[X3] an example may link the local Overlay pilot", () => {
  assert.equal(
    isSiblingReference(
      "examples/vanilla/package.json",
      '    "@zealakit/over\x6cay-vanilla": `link:${UP}/overlay/packages/vanilla`,',
    ),
    false,
  );
  assert.equal(
    isSiblingReference("pnpm-lock.yaml", `  specifier: link:${UP}/overlay/packages/vanilla`),
    false,
  );
});

test("[X3] the exception covers only examples and the lockfile", () => {
  // A sibling path anywhere else is still a violation, even in an example.
  assert.equal(
    isSiblingReference("examples/vanilla/src/main.ts", `import "${UP}/overlay/packages/vanilla"`),
    true,
  );
  // The wrong target inside the examples manifest is still a violation.
  assert.equal(
    isSiblingReference("packages/core/package.json", `link:${UP}/overlay/packages/vanilla`),
    true,
  );
  assert.equal(
    isSiblingReference("examples/vanilla/package.json", `link:${UP}/disclosure/packages/vanilla`),
    true,
  );
});

test("[X3] a second sibling path on an excepted line is still a violation", () => {
  assert.equal(
    isSiblingReference(
      "examples/vanilla/package.json",
      `"a": "link:${UP}/overlay/packages/vanilla", "b": "${UP}/disclosure"`,
    ),
    true,
  );
});

test("[X3] the script reports a violation, also when run through a symlink", () => {
  const files = { "probe.mjs": `import "${UP}/overlay/packages/core";\n` };
  for (const viaSymlink of [false, true]) {
    const result = runOn(files, { viaSymlink });
    assert.equal(result.status, 1, `viaSymlink=${viaSymlink}: ${result.stdout}`);
    assert.match(result.stderr, /probe\.mjs:1/);
  }
  assert.equal(runOn({ "probe.mjs": "export {};\n" }, { viaSymlink: true }).status, 0);
});

test("[X3] script tests are scanned too", () => {
  const result = runOn({ "scripts/tests/probe.mjs": `import "${UP}/overlay";\n` });
  assert.equal(result.status, 1, result.stdout);
  assert.match(result.stderr, /scripts\/tests\/probe\.mjs:1/);
});

test("[X3] a picker may link the matching local Overlay pilot", () => {
  assert.equal(
    isSiblingReference(
      "packages/picker-vanilla/package.json",
      `    "@zealakit/over\x6cay-vanilla": "link:${UP}/overlay/packages/vanilla",`,
    ),
    false,
  );
  assert.equal(
    isSiblingReference(
      "packages/picker-vanilla/package.json",
      `    "@zealakit/over\x6cay-vue": "link:${UP}/overlay/packages/vue",`,
    ),
    true,
  );
  assert.equal(
    isSiblingReference("packages/vanilla/package.json", `link:${UP}/overlay/packages/vanilla`),
    true,
  );
});
