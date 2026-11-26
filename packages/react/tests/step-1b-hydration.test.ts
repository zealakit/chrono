import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { renderToString } from "react-dom/server";
import { hydrateRoot, type Root } from "react-dom/client";
import { resetDom } from "./support/dom.ts";
import { referenceCalendar, referenceMini } from "./support/reference.ts";

/**
 * `[NQ11]` hydration: render the server markup, hydrate it in a DOM with no
 * mismatch warnings, and assert every id reference and ARIA attribute is the
 * same before and after hydration.
 */

const base = {
  id: "cal",
  locale: "en-US",
  timeZone: "UTC",
  now: Date.UTC(2026, 10, 17, 12),
  weekStartsOn: 1,
};
const roots: Root[] = [];
const warnings: string[] = [];
let originalError: typeof console.error;
beforeEach(() => {
  resetDom();
  warnings.length = 0;
  originalError = console.error;
  console.error = (...args: unknown[]) => {
    warnings.push(args.map(String).join(" "));
  };
});
afterEach(async () => {
  for (const root of roots.splice(0)) {
    root.unmount();
  }
  console.error = originalError;
  document.body.replaceChildren();
});

const snapshot = (root: Element) => ({
  ids: [...root.querySelectorAll("[id]")].map((element) => element.id),
  aria: [
    ...root.querySelectorAll(
      "[aria-controls],[aria-labelledby],[aria-describedby],[aria-activedescendant]",
    ),
  ].map(
    (element) =>
      `${element.tagName}:${element.getAttribute("aria-controls") ?? ""}:${element.getAttribute("aria-labelledby") ?? ""}:${element.getAttribute("aria-describedby") ?? ""}:${element.getAttribute("aria-activedescendant") ?? ""}`,
  ),
});

async function hydrate(element: ReturnType<typeof referenceCalendar>, tag: string) {
  const container = document.createElement("div");
  document.body.append(container);
  container.innerHTML = renderToString(element as never);
  const before = snapshot(container);
  const root = hydrateRoot(container, element as never);
  roots.push(root);
  await new Promise((resolve) => setTimeout(resolve, 20));
  const hydrationWarnings = warnings.filter((message) =>
    /hydrat|did not match|mismatch/i.test(message),
  );
  assert.deepEqual(hydrationWarnings, [], `${tag}: no hydration warnings`);
  assert.deepEqual(snapshot(container), before, `${tag}: ids and ARIA unchanged`);
  return container;
}

test("[NQ11] the calendar hydrates with zero mismatch warnings and the same ids/ARIA", async () => {
  const container = await hydrate(referenceCalendar(base as never), "calendar");
  assert.ok(container.querySelector("[data-chrono-calendar]"));
});

test("[NQ11] the mini calendar hydrates with zero mismatch warnings and the same ids/ARIA", async () => {
  const container = await hydrate(referenceMini({ ...base, id: "mini" } as never) as never, "mini");
  assert.ok(container.querySelector("[data-chrono-key]"));
});
