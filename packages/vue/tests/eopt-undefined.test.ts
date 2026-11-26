import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { mount, type VueWrapper } from "@vue/test-utils";
import { nextTick } from "vue";

import { DateInput, DatePanel, DateRangeInput, DateRangePanel } from "../dist/date/index.js";
import { DateTimePanel } from "../dist/datetime/index.js";
import { TimeInput, TimePanel } from "../dist/time/index.js";
import { resetDom } from "./support/dom.ts";
import { ReferenceCalendar, ReferenceMini } from "./support/reference.ts";

/**
 * `[eOPT]` explicit `undefined` option values on the creation paths.
 *
 * `exactOptionalPropertyTypes` forced the Vue composables to stop passing keys
 * that are `undefined` to the controllers. A creation option that is absent and
 * one that is explicitly `undefined` must behave the same (the controllers read
 * the default with `??`), so these cases passed before the type-only change and
 * must keep passing: the component renders and is uncontrolled.
 */

const base = {
  locale: "en-US",
  timeZone: "UTC",
  now: Date.UTC(2026, 10, 17, 12),
  weekStartsOn: 1,
};
const undefinedKeys = {
  id: undefined,
  min: undefined,
  max: undefined,
  messages: undefined,
  disabled: undefined,
  readOnly: undefined,
  defaultValue: undefined,
  onValueChange: undefined,
  onValueCommit: undefined,
  onOpenChange: undefined,
};
const mounted: VueWrapper[] = [];
beforeEach(resetDom);
afterEach(() => {
  for (const wrapper of mounted.splice(0)) wrapper.unmount();
});

function mountIt(component: object, props: Record<string, unknown> = {}) {
  const wrapper = mount(component as never, {
    props: { ...base, ...undefinedKeys, ...props } as never,
    attachTo: document.body,
  }) as VueWrapper;
  mounted.push(wrapper);
  return wrapper.element as Element;
}

test("[eOPT] Calendar and MiniCalendar render with explicit undefined options", () => {
  const calendar = mount(
    ReferenceCalendar as never,
    {
      props: {
        options: {
          ...base,
          ...undefinedKeys,
          defaultView: undefined,
          onViewChange: undefined,
          onDateChange: undefined,
        },
      },
      attachTo: document.body,
    } as never,
  ) as VueWrapper;
  mounted.push(calendar);
  const calendarRoot = calendar.element as Element;
  assert.ok(calendarRoot.hasAttribute("data-chrono-calendar"), "calendar root rendered");
  assert.equal(calendarRoot.querySelectorAll('[data-chrono-key][tabindex="0"]').length > 0, true);

  const mini = mount(
    ReferenceMini as never,
    {
      props: {
        options: {
          ...base,
          ...undefinedKeys,
          defaultMonth: undefined,
          onMonthChange: undefined,
        },
      },
      attachTo: document.body,
    } as never,
  ) as VueWrapper;
  mounted.push(mini);
  assert.ok((mini.element as Element).querySelector("[data-chrono-key]"), "mini rendered");
});

test("[eOPT] Date and range panels render with explicit undefined options", () => {
  const panel = mountIt(DatePanel, { defaultVisibleMonth: undefined });
  assert.ok(panel.querySelector("[data-chrono-key]"), "date panel rendered");
  const range = mountIt(DateRangePanel, { defaultVisibleMonth: undefined });
  assert.ok(range.querySelector("[data-chrono-key]"), "range panel rendered");
});

test("[eOPT] inputs and time/datetime panels render with explicit undefined options", async () => {
  const dateInput = mountIt(DateInput);
  assert.ok(dateInput.querySelector("[data-chrono-part]"), "date input rendered");
  const rangeInput = mountIt(DateRangeInput);
  assert.ok(rangeInput.querySelector("[data-chrono-part]"), "range input rendered");
  const timeInput = mountIt(TimeInput);
  assert.ok(timeInput.querySelector("[data-chrono-part]"), "time input rendered");
  const timePanel = mountIt(TimePanel);
  await nextTick();
  assert.ok(timePanel.querySelector("[data-chrono-key]"), "time panel rendered");
  const dateTimePanel = mountIt(DateTimePanel);
  await nextTick();
  assert.ok(dateTimePanel.querySelector("[data-chrono-key]"), "datetime panel rendered");
});
