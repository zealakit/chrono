import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { createCalendarController, type CalendarOptions } from "../dist/calendar/index.js";

/**
 * `[CH-PERF-n]`: a drag updates the state on every frame, so a frame must not
 * rebuild what cannot have changed. Counted, not timed, so the rows are stable.
 */

const NOW = Date.UTC(2026, 10, 17, 12);
const events = Array.from({ length: 20 }, (_, index) => ({
  id: `e${index}`,
  start: `2026-11-${String(10 + (index % 10)).padStart(2, "0")}T10:00`,
  end: `2026-11-${String(10 + (index % 10)).padStart(2, "0")}T11:00`,
}));
// No `locale`: the default most apps use.
const base: CalendarOptions = {
  id: "cal",
  timeZone: "UTC",
  now: NOW,
  editable: true,
  events,
};

// `lib.es` types some `Intl` constructors as read-only; the counters swap them for the test only.
const intl = Intl as { -readonly [K in keyof typeof Intl]: (typeof Intl)[K] };
const Real = { format: Intl.DateTimeFormat, locale: Intl.Locale };
afterEach(() => {
  intl.DateTimeFormat = Real.format;
  intl.Locale = Real.locale;
});

/** Count `Intl` objects built from now on. */
function countIntl() {
  const built = { formats: 0, locales: 0 };
  const counting = <T extends object>(target: T, key: "formats" | "locales"): T =>
    new Proxy(target, {
      construct(constructor, args, newTarget) {
        built[key] += 1;
        return Reflect.construct(constructor as never, args, newTarget) as object;
      },
      apply(fn, self, args) {
        built[key] += 1;
        return Reflect.apply(fn as never, self, args) as unknown;
      },
    });
  intl.DateTimeFormat = counting(Real.format, "formats");
  intl.Locale = counting(Real.locale, "locales");
  return built;
}

type Controller = ReturnType<typeof createCalendarController>;

/** Read what an adapter reads on every render: the title, the cells and the events. */
function render(controller: Controller): void {
  const state = controller.getState();
  controller.getTitleAttributes();
  const layout = state.layout;
  if (layout.kind === "month") {
    for (const month of layout.months) {
      for (const week of month.weeks) {
        for (const cell of week.days) controller.getCellAttributes(cell);
      }
    }
  } else if (layout.kind === "time-grid") {
    for (const column of layout.days) {
      controller.getColumnHeaderAttributes(column);
      for (const slot of layout.slots) controller.getSlotAttributes(slot, column);
    }
  }
  for (const segment of state.events) controller.getEventAttributes(segment as never);
}

function startDrag(controller: Controller): void {
  const segment = controller.getState().events[0] as { key: string };
  assert.equal(controller.startMove(segment.key), true);
}

/** A pointer target: a day cell in month view, a 10:00 slot in a time grid. */
const target = (view: string, n: number) => {
  const date = `2026-11-${String(n).padStart(2, "0")}`;
  return { cellKey: view === "month" ? date : `${date}T10:00:00` } as never;
};

for (const view of ["month", "week"]) {
  test(`[CH-PERF-1] ${view}: a drag frame builds no new Intl object`, () => {
    const controller = createCalendarController({ ...base, defaultView: view });
    startDrag(controller);
    for (const n of [18, 19]) {
      controller.updateDrag(target(view, n));
      render(controller);
    }
    const built = countIntl();
    for (const n of [18, 19, 20, 18]) {
      controller.updateDrag(target(view, n));
      render(controller);
    }
    assert.deepEqual(built, { formats: 0, locales: 0 });
  });

  test(`[CH-PERF-2] ${view}: a drag frame keeps the same layout, title and events`, () => {
    const controller = createCalendarController({ ...base, defaultView: view });
    startDrag(controller);
    controller.updateDrag(target(view, 18));
    const before = controller.getState();
    controller.updateDrag(target(view, 19));
    const after = controller.getState();
    assert.notEqual(after, before, "the preview moved");
    assert.equal(after.layout, before.layout);
    assert.equal(after.events, before.events);
    assert.equal(after.title, before.title);
  });
}

test("[CH-PERF-3] the cached layout is replaced when something it shows changes", () => {
  const controller = createCalendarController({ ...base, defaultView: "month" });
  const first = controller.getState().layout;
  controller.next();
  const second = controller.getState().layout;
  assert.notEqual(second, first, "another month");
  controller.setOptions({ locale: "de-DE" });
  assert.notEqual(controller.getState().layout, second, "another locale");
  const german = controller.getState().layout;
  controller.setOptions({ highlightedDates: ["2026-12-02"] });
  assert.notEqual(controller.getState().layout, german, "another highlight list");
});
