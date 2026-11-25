import assert from "node:assert/strict";
import { test } from "node:test";
import { isSiblingReference } from "../check-independence.mjs";

test("[X3] an example may link the local Overlay pilot", () => {
  assert.equal(
    isSiblingReference(
      "examples/vanilla/package.json",
      '    "@zealakit/overlay-vanilla": "link:../../../overlay/packages/vanilla",',
    ),
    false,
  );
  assert.equal(
    isSiblingReference("pnpm-lock.yaml", "  specifier: link:../../../overlay/packages/vanilla"),
    false,
  );
});

test("[X3] the exception covers only examples and the lockfile", () => {
  // A sibling path anywhere else is still a violation, even in an example.
  assert.equal(
    isSiblingReference("examples/vanilla/src/main.ts", 'import "../overlay/packages/vanilla"'),
    true,
  );
  // The wrong target inside the examples manifest is still a violation.
  assert.equal(
    isSiblingReference("packages/core/package.json", "link:../../../overlay/packages/vanilla"),
    true,
  );
  assert.equal(
    isSiblingReference(
      "examples/vanilla/package.json",
      "link:../../../disclosure/packages/vanilla",
    ),
    true,
  );
});
