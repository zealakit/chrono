import assert from "node:assert/strict";
import { after, afterEach, test } from "node:test";
import { resetDom } from "./support/dom.ts";
import {
  calendarSource,
  cleanupFixtures,
  miniSource,
  mountSource,
  settle,
  type Mounted,
} from "./support/reference.ts";

/**
 * `[eOPT]` explicit `undefined` option values on the creation paths.
 *
 * `exactOptionalPropertyTypes` forced the Svelte parts to stop spreading
 * `undefined` keys into the controllers and internal components. A creation
 * option that is absent and one explicitly `undefined` must behave the same
 * (Svelte gives a prop its default when the value is undefined), so these cases
 * passed before the type-only change and must keep passing: the component
 * renders and is uncontrolled.
 */

const base = {
  locale: "en-US",
  timeZone: "UTC",
  now: Date.UTC(2026, 10, 17, 12),
  weekStartsOn: 1,
};
const withUndefined = {
  ...base,
  id: undefined,
  min: undefined,
  max: undefined,
  messages: undefined,
  disabled: undefined,
  readOnly: undefined,
  defaultValue: undefined,
  onValueChange: undefined,
  onValueCommit: undefined,
  onDateChange: undefined,
  onViewChange: undefined,
};

const live: Mounted[] = [];
afterEach(() => {
  for (const mounted of live.splice(0)) mounted.destroy();
  resetDom();
});
after(cleanupFixtures);

test("[eOPT] Calendar and MiniCalendar render with explicit undefined options", async () => {
  const calendar = await mountSource(calendarSource(), withUndefined);
  live.push(calendar);
  await settle();
  assert.equal(
    calendar.target.querySelector("[data-chrono-calendar]")?.getAttribute("data-view"),
    "month",
  );
  assert.equal(
    calendar.target.querySelectorAll('[data-chrono-key][tabindex="0"]').length > 0,
    true,
  );

  const mini = await mountSource(miniSource(), withUndefined);
  live.push(mini);
  await settle();
  assert.ok(mini.target.querySelector("[data-chrono-key]"), "mini rendered");
});
