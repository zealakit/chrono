// Browser fixture for plan 08-2 NP10 (week view, 500 events, 6x CPU throttle) and
// E23 (a marked dashboard title bar beside the calendar). Not a product example:
// it renders only what those two rows need, with markup the plan 09/10 plans
// expect an app to write.
import {
  applyAttributes,
  createCalendar,
  toPlainDate,
  type Attributes,
  type CalendarDay,
} from "@zealakit/chrono-vanilla/calendar";

const root = document.getElementById("calendar");
const widget = document.getElementById("widget");
const title = document.getElementById("widget-title");
if (
  !(root instanceof HTMLElement) ||
  !(widget instanceof HTMLElement) ||
  !(title instanceof HTMLElement)
) {
  throw new Error("week fixture markup is missing");
}

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (day: { year: number; month: number; day: number }) =>
  `${day.year}-${pad(day.month)}-${pad(day.day)}`;

/** 500 timed events across the visible week plus seven all-day events. */
function seedEvents(today: { year: number; month: number; day: number }) {
  const events: Array<Record<string, unknown>> = [];
  for (let index = 0; index < 500; index += 1) {
    const offset = index % 7;
    const hour = 6 + ((index * 3) % 16);
    const minute = index % 2 === 0 ? 0 : 30;
    const day = new Date(Date.UTC(today.year, today.month - 1, today.day + offset));
    const date = `${day.getUTCFullYear()}-${pad(day.getUTCMonth() + 1)}-${pad(day.getUTCDate())}`;
    const endHour = minute === 30 ? hour + 1 : hour;
    const endMinute = minute === 30 ? 0 : 30;
    events.push({
      id: `t${index}`,
      title: `Timed ${index}`,
      start: `${date}T${pad(hour)}:${pad(minute)}:00`,
      end: endHour >= 24 ? `${date}T23:59:00` : `${date}T${pad(endHour)}:${pad(endMinute)}:00`,
    });
  }
  for (let index = 0; index < 7; index += 1) {
    const day = new Date(Date.UTC(today.year, today.month - 1, today.day + index));
    const date = `${day.getUTCFullYear()}-${pad(day.getUTCMonth() + 1)}-${pad(day.getUTCDate())}`;
    events.push({
      id: `all-day-${index}`,
      title: `All day ${index}`,
      start: date,
      end: date,
      allDay: true,
    });
  }
  return events;
}

// The fixture's week starts on Sunday 2026-11-22 (weekStartsOn defaults to 0).
const today = toPlainDate(new Date(Date.UTC(2026, 10, 22)), "UTC");
let events = seedEvents(today);

const calendar = createCalendar(root, {
  defaultDate: today,
  defaultView: "week",
  locale: "en-US",
  timeZone: "UTC",
  now: Date.UTC(today.year, today.month - 1, today.day, 12),
  events,
  editable: true,
  selectable: true,
  timeGrid: { start: "06:00", end: "22:00", step: 60 },
  onEventChange: () => true,
});

function el(
  tag: string,
  attributes: Attributes | undefined,
  className?: string,
  ...children: Array<Node | string | null>
): HTMLElement {
  const element = document.createElement(tag);
  if (attributes) applyAttributes(element, attributes);
  if (className) element.className = className;
  for (const child of children) if (child !== null) element.append(child);
  return element;
}

function eventEl(
  segment: Parameters<typeof calendar.controller.getEventAttributes>[0],
  inner: string,
): HTMLElement {
  return el(
    "div",
    calendar.controller.getEventAttributes(segment),
    "fixture-event",
    el("div", undefined, "fixture-event-inner", inner),
  );
}

function render(): void {
  const { controller } = calendar;
  const state = calendar.getState();
  root.replaceChildren();
  applyAttributes(root, controller.getRootAttributes());
  const layout = state.layout;
  if (layout.kind !== "time-grid") throw new Error("fixture expects the week time grid");

  const allDayCells = layout.days.map((day: CalendarDay) =>
    el("div", controller.getAllDayCellAttributes(day), "fixture-allday-cell"),
  );
  const allDayEvents = state.allDayRow.map((segment) =>
    eventEl(segment, String((segment.event as { title?: string }).title ?? "")),
  );
  const allDay = el("div", undefined, "fixture-allday", ...allDayCells, ...allDayEvents);

  const head = el(
    "div",
    undefined,
    "fixture-head",
    el("span", undefined, undefined, ""),
    ...layout.days.map((day: CalendarDay) =>
      el("span", controller.getColumnHeaderAttributes(day), undefined, `${day.date.day}`),
    ),
  );

  const rows = layout.slots.map((slot) =>
    el(
      "div",
      undefined,
      "fixture-row",
      el("span", undefined, undefined, slot.start.minute === 0 ? `${pad(slot.start.hour)}:00` : ""),
      ...layout.days.map((day: CalendarDay) =>
        el("div", controller.getSlotAttributes(slot, day), "fixture-slot"),
      ),
    ),
  );

  const columns = layout.days.map((day: CalendarDay) =>
    el(
      "div",
      undefined,
      "fixture-col",
      ...controller
        .getCellEventSegments(day)
        .map((segment) =>
          eventEl(segment, String((segment.event as { title?: string }).title ?? "")),
        ),
    ),
  );

  const body = el(
    "div",
    undefined,
    "fixture-slots",
    ...rows,
    el("div", undefined, "fixture-events", ...columns),
  );
  root.append(el("div", controller.getTimeGridAttributes(), "fixture-grid", allDay, head, body));
}

// A drag updates state on every frame. A memoized app does not rebuild all 507
// event nodes for a preview; the fixture keeps the root attributes live (so
// `data-dragging` is observable) and re-renders on drop. NP10 then measures the
// drag pipeline itself, not a pathological full re-render.
calendar.subscribe(() => {
  const state = calendar.getState();
  if (state.drag) {
    applyAttributes(root, calendar.controller.getRootAttributes());
    return;
  }
  render();
});
render();

// E23: the widget title bar is a marked handle of another owner and moves the
// widget beside the calendar; it never starts a calendar drag.
let widgetPointer: { id: number; x: number; y: number; left: number; top: number } | null = null;
title.addEventListener("pointerdown", (event) => {
  if (event.button !== 0) return;
  const rect = widget.getBoundingClientRect();
  widgetPointer = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    left: rect.left + window.scrollX,
    top: rect.top + window.scrollY,
  };
});
title.addEventListener("pointermove", (event) => {
  if (!widgetPointer || event.pointerId !== widgetPointer.id) return;
  widget.style.position = "absolute";
  widget.style.left = `${widgetPointer.left + event.clientX - widgetPointer.x}px`;
  widget.style.top = `${widgetPointer.top + event.clientY - widgetPointer.y}px`;
});
title.addEventListener("pointerup", () => {
  widgetPointer = null;
});

declare global {
  interface Window {
    __weekFixture: { calendar: typeof calendar; events: typeof events; widget: HTMLElement };
  }
}
window.__weekFixture = { calendar, events, widget };

void iso;
