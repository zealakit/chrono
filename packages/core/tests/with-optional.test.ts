import assert from "node:assert/strict";
import { test } from "node:test";
import { withOptional } from "../dist/foundation/store/with-optional.js";

type State = { id: string; count: number; label?: string };

// The `@ts-expect-error` lines are the test: `pnpm typecheck` fails if the
// helper ever starts accepting a wrong value.
test("withOptional returns the same object and forgives only undefined optionals", () => {
  const label: string | undefined = undefined;
  const value = { id: "a", count: 1, label };
  const state: State = withOptional(value);
  assert.equal(state, value);
  assert.ok("label" in state, "the key stays, as before");

  // @ts-expect-error a required property cannot be undefined
  const missing: State = withOptional({ id: undefined, count: 1 });
  // @ts-expect-error the wrong type is still rejected
  const wrong: State = withOptional({ id: "a", count: "1" });
  // @ts-expect-error an optional property keeps its type
  const wrongOptional: State = withOptional({ id: "a", count: 1, label: 2 });
  assert.ok(missing && wrong && wrongOptional);
});
