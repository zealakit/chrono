import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { createSSRApp, h } from "vue";
import { renderToString } from "vue/server-renderer";
import { resetDom } from "./support/dom.ts";
import { ReferenceCalendar, ReferenceMini } from "./support/reference.ts";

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
const warnings: string[] = [];
let originalWarn: typeof console.warn;
let originalError: typeof console.error;
beforeEach(() => {
  resetDom();
  warnings.length = 0;
  originalWarn = console.warn;
  originalError = console.error;
  console.warn = (...args: unknown[]) => warnings.push(args.map(String).join(" "));
  console.error = (...args: unknown[]) => warnings.push(args.map(String).join(" "));
});
afterEach(() => {
  console.warn = originalWarn;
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

async function hydrate(component: object, options: Record<string, unknown>, tag: string) {
  const app = () => createSSRApp({ render: () => h(component, { options }) });
  const server = await renderToString(app());
  const container = document.createElement("div");
  document.body.append(container);
  container.innerHTML = server;
  const before = snapshot(container);
  app().mount(container);
  await new Promise((resolve) => setTimeout(resolve, 20));
  const hydrationWarnings = warnings.filter((message) => /hydrat|mismatch/i.test(message));
  assert.deepEqual(hydrationWarnings, [], `${tag}: no hydration warnings`);
  assert.deepEqual(snapshot(container), before, `${tag}: ids and ARIA unchanged`);
  return container;
}

test("[NQ11] the calendar hydrates with zero mismatch warnings and the same ids/ARIA", async () => {
  const container = await hydrate(ReferenceCalendar as object, base, "calendar");
  assert.ok(container.querySelector("[data-chrono-calendar]"));
});

test("[NQ11] the mini calendar hydrates with zero mismatch warnings and the same ids/ARIA", async () => {
  const container = await hydrate(ReferenceMini as object, { ...base, id: "mini" }, "mini");
  assert.ok(container.querySelector("[data-chrono-key]"));
});
