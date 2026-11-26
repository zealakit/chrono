import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { cleanup, render } from "@testing-library/react";
import { createElement as h } from "react";
import { DateInput, DatePanel, DateRangePanel } from "../dist/date/index.js";
import { DateTimePanel } from "../dist/datetime/index.js";
import { TimeInput, TimePanel } from "../dist/time/index.js";
import { resetDom } from "./support/dom.ts";
import { referenceCalendar, referenceMini } from "./support/reference.ts";

/**
 * `[eOPT]` explicit `undefined` option values on the creation paths.
 *
 * `exactOptionalPropertyTypes` forced the React hooks to stop passing
 * `undefined` keys to the controllers. A creation option that is absent and one
 * explicitly `undefined` must behave the same (the controllers read the default
 * with `??`), so these cases passed before the type-only change and must keep
 * passing: the component renders and stays uncontrolled.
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
};

beforeEach(resetDom);
afterEach(cleanup);

test("[eOPT] Calendar and MiniCalendar render with explicit undefined options", () => {
  const { container, unmount } = render(referenceCalendar(withUndefined as never));
  assert.equal(
    container.querySelector("[data-chrono-calendar]")?.getAttribute("data-view"),
    "month",
  );
  assert.equal(container.querySelectorAll('[data-chrono-key][tabindex="0"]').length > 0, true);
  unmount();

  const mini = render(referenceMini(withUndefined as never));
  assert.ok(mini.container.querySelector("[data-chrono-key]"), "mini rendered");
});

test("[eOPT] Date, range and time panels and inputs render with explicit undefined options", () => {
  const panel = render(h(DatePanel, withUndefined as never));
  assert.ok(panel.container.querySelector("[data-chrono-key]"), "date panel rendered");
  panel.unmount();
  const range = render(h(DateRangePanel, withUndefined as never));
  assert.ok(range.container.querySelector("[data-chrono-key]"), "range panel rendered");
  range.unmount();
  const dateInput = render(h(DateInput, withUndefined as never));
  assert.ok(dateInput.container.querySelector("[data-chrono-part]"), "date input rendered");
  dateInput.unmount();
  const timeInput = render(h(TimeInput, withUndefined as never));
  assert.ok(timeInput.container.querySelector("[data-chrono-part]"), "time input rendered");
  timeInput.unmount();
  const timePanel = render(h(TimePanel, withUndefined as never));
  assert.ok(timePanel.container.querySelector("[data-chrono-key]"), "time panel rendered");
  timePanel.unmount();
  const dateTimePanel = render(h(DateTimePanel, withUndefined as never));
  assert.ok(dateTimePanel.container.querySelector("[data-chrono-key]"), "datetime panel rendered");
});
