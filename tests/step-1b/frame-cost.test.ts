import assert from "node:assert/strict";
import { test } from "node:test";
import "../../packages/core/tests/setup.ts";
import { countLayoutReads } from "./frame-cost.ts";

test("[NP9] the frame-cost helper counts rect, computed style and offset reads", () => {
  const element = document.createElement("div");
  document.body.append(element);
  const reads = countLayoutReads(() => {
    element.getBoundingClientRect();
    globalThis.getComputedStyle(element);
    void element.offsetWidth;
  });
  assert.equal(reads.rect, 1);
  assert.equal(reads.computedStyle, 1);
  assert.equal(reads.offset, 1);

  const none = countLayoutReads(() => {
    document.createElement("span");
  });
  assert.equal(none.rect + none.computedStyle + none.offset, 0);
});
