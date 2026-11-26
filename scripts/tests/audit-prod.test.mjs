import assert from "node:assert/strict";
import { test } from "node:test";
import { classifyAudit } from "../audit-prod.mjs";

test("classifies audit runs", () => {
  assert.equal(classifyAudit({ status: 0 }), "ok");
  assert.equal(
    classifyAudit({
      status: 1,
      stderr: "getaddrinfo ENOTFOUND registry.npmjs.org",
    }),
    "network",
  );
  assert.equal(classifyAudit({ status: 1, stdout: "2 vulnerabilities found" }), "vulnerable");
});

// No package folders exist in the fixture, so `pnpm audit` cannot even start:
// the script must report that as a failure, offline, however it was started.
test("[NS6] audit:prod runs and fails, also when run through a symlink", async () => {
  const { runCheck } = await import("./support/run-check.mjs");
  for (const viaSymlink of [false, true]) {
    const result = runCheck("audit-prod.mjs", {}, { viaSymlink });
    assert.equal(result.status, 1, `viaSymlink=${viaSymlink}: ${result.stdout}`);
    assert.match(result.stderr, /packages\/core/);
  }
});
