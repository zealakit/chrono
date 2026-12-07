---
name: chrono-react
description: >-
  Use when adding @zealakit/chrono-react to a React 18/19 app: Calendar views, the Mini Calendar, controlled state, styling hooks and Server Components.
---

# Chrono for React

Use `@zealakit/chrono-react` for headless Calendar views and a Mini Calendar. The package owns date
logic, navigation, keyboard support and ARIA wiring. You own all CSS and visual markup. Release 1.0.0-beta.4
adds events, resource views, recurring events, and availability. Date and Time inputs and panels exist (see below); DateTime components exist too (see below); do not invent others.

`@zealakit/chrono` (headless core) and `@zealakit/ui-engine` are required peer dependencies installed alongside `@zealakit/chrono-react`.

## Install

```bash
npm install @zealakit/chrono @zealakit/chrono-react @zealakit/ui-engine
```

Peer dependencies: `react` and `react-dom` (^18 or ^19). `@zealakit/chrono` and `@zealakit/ui-engine` are required peer dependencies.

## Compose

```tsx
import {
  Calendar, CalendarMonthGrid, CalendarNextButton, CalendarPrevButton, CalendarTitle,
} from "@zealakit/chrono-react";

<Calendar locale="en-US" weekStartsOn={1} onDateActivate={(date) => select(date)}>
  <CalendarPrevButton>Prev</CalendarPrevButton>
  <CalendarTitle />
  <CalendarNextButton>Next</CalendarNextButton>
  <CalendarMonthGrid className="month" />
</Calendar>
```

- Views: `CalendarMonthGrid` (month, multi-month), `CalendarTimeGrid` (week, work week, day, custom time grids), `CalendarAgenda`. Render all three; the inactive ones return nothing.
- `CalendarTimeGrid` and `CalendarAgenda` take a function child: `({ days, slots }) => ...` and `(days) => ...`. `CalendarMonthGrid` takes `(day) => ...` for cell content.
- Mini Calendar: `MiniCalendar` with `syncWith={{ date, visibleRange }}`, `isMarked`, `onNavigate`.
- Control `view` and `date` with props and `onViewChange` / `onDateChange`, or leave them uncontrolled.
- `onVisibleRangeChange(range, { view })` fires after mount and on change: load events for that range.
- `onDateActivate` is the only click behavior; the app decides what it means.

## Events

Pass `events` and render a cell's segments; Chrono computes the layout and you render the content.

```tsx
<Calendar events={events} eventLimit="auto" onSelectRange={create}>
  <CalendarMonthGrid>
    {(day) => (
      <CalendarEvents day={day}>
        {(segments) => segments.map((segment) => (
          <CalendarEvent key={segment.key} segment={segment} />
        ))}
      </CalendarEvents>
    )}
  </CalendarMonthGrid>
</Calendar>
```

- Parts: `CalendarEvents`, `CalendarEvent`, `CalendarMoreButton` ("+N more" fires `onMoreActivate`), `CalendarAllDayRow` (`{ days, segments }`), `CalendarNowIndicator`, `CalendarSelectionPreview`.
- `segment.event` is your original object. Positions are `--chrono-event-*` custom properties; you own the CSS.
- `selectable` turns on range creation; `onSelectRange(proposal)` carries a half-open range (all-day ends are exclusive).
- Event keys: `Enter`/`F2` enters a cell, `Space` selects, `Enter` activates, `Escape` returns to the day.

### Make events draggable

1. Turn on `<Calendar editable onEventChange={...}>`. Chrono only **proposes** `{ kind, event, from, to, source }`; it never changes `events`. Return `false` or a promise of `false` to reject; the event shows `data-pending` until your `events` hold the new times (or `pendingTimeout`).
2. Render `CalendarEventResizeHandle` (`segment`, `edge`) and `CalendarEventDragPreview` (`day`, optional `allDay`).
3. In the app's CSS give events and handles `touch-action: none` and style `[data-dragging]`, `[data-pending]`, `[data-invalid]` and `[data-drag-preview]`. Chrono ships no CSS.
4. Optional: `snapDuration`, `validateEventChange`, `allowAllDayConversion`, `scrollContainer`, `keyboardShortcuts` (`M`, `R`, `Shift+R`).

### Resources (room booking, staff timeline)

1. `import { resourceViews }` and pass `views={resourceViews}` (data, opt-in: apps without it do not ship resource code). Pass `resources` (flat, `parentId` for groups) and give events `resourceId` (one id or an array).
2. Room booking: `defaultView="resourceDay"`, render each column from `layout.columns` and `layout.pieces`. Staff timeline: `defaultView="timelineWeek"`, render `layout.rows`, header cells from `layout.axis.headerRows` and pieces by `rowKey`.
3. Collapse groups with `collapsedResourceIds` / `toggleResource`; zoom with `zoomLevels` and `zoomIn()` / `zoomOut()`; give your CSS the sizes from `--chrono-event-left`, `--chrono-event-width`, `--chrono-row-lanes`.
4. Not yet: dragging between resources and resource-aware selection.

### Recurring events

1. `import { recurrence }` and pass it as `recurrence` (opt-in: without it each series shows its first occurrence).
2. Give a series `rrule` (an RFC 5545 string or a parsed rule), optional `exdates` and `rdates`; overrides use `recurringId` + `recurrenceId`. Supported: DAILY, WEEKLY, MONTHLY and YEARLY with `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (ordinals), `BYMONTHDAY`, `BYMONTH` and `WKST`. Anything else calls `onRecurrenceError(event, error)` once per series and code.
3. `segment.recurrence` carries `{ recurringId, occurrenceStart, isOverride, series }`. Editing stays a proposal: `change.recurrence` tells you it is an occurrence. Ask this/following/all, then call `applyRecurrenceChange` or `applyRecurrenceDelete` and save the result. Chrono never writes `events`.
4. `expandRecurrence`, `parseRRule` and `stringifyRRule` are plain functions, so the same rule can be expanded on the server.

## Date inputs and panels

`@zealakit/chrono-react/date` (also exported from the root) adds `DateInput`, `DateRangeInput`, `DatePanel`, `DateRangePanel` and `MultiDatePanel`. They are unstyled and have no popup: open, position and close your own popup around them.

```tsx
import { useState } from "react";
import { DateInput, DatePanel } from "@zealakit/chrono-react/date";

function Field() {
  const [value, setValue] = useState(null);
  return (
    <>
      <DateInput value={value} onValueChange={setValue} name="when" />
      <DatePanel value={value} onValueChange={setValue} autoFocus onValueCommit={() => close()} />
    </>
  );
}
```

- `onValueChange` fires on every change (also a partial range); `onValueCommit` fires when a choice is complete. Close the popup on commit.
- `autoFocus` is off by default. Turn it on inside a popup. Escape is never stopped unless it cancelled a range draft.
- `name` renders a hidden input with the ISO value; a range uses `name-start` and `name-end`.
- `getPresetRange("last7Days", { today })` and `matchPreset` are pure helpers for preset buttons you render yourself.
- The foundation type `DateInput` is exported as `DateInputValue` because `DateInput` is a component.

## Time inputs and panels

`@zealakit/chrono-react/time` (also exported from the root) adds `TimeInput`, `TimeRangeInput`, `TimePanel` and `TimeRangePanel`. They hold a wall-clock time with no date and no time zone, and have no popup.

```tsx
import { useState } from "react";
import { TimeInput, TimePanel } from "@zealakit/chrono-react/time";

function Field() {
  const [value, setValue] = useState(null);
  return (
    <>
      <TimeInput value={value} onValueChange={setValue} name="opens" />
      <TimePanel value={value} onValueChange={setValue} layout="list" start="09:00" end="17:00" slotDuration={30} groupBy="dayPeriod" />
    </>
  );
}
```

- `layout="columns"` (default for a panel) shows one listbox per part; `layout="list"` shows times every `step` or slots (`slotDuration` or an explicit `slots` array whose `data` is yours). A range panel defaults to the list.
- `onValueChange` fires on every change (also a partial range); `onValueCommit` when a choice is complete. Close your popup on commit. `autoFocus` is off by default; Escape is never stopped unless it cancelled a range draft.
- `granularity` (`hour`, `minute`, `second`), `hourCycle` (`h12`, `h23`), `step` and `allowOvernight` (`23:00`–`02:00`); ranges are half-open `[start, end)`. A typed value off the `step` is kept and reported as `off-step`.
- `name` renders a hidden input (`09:30`); a range uses `name-start` and `name-end`.
- `getBookingSlots`, `parseTime` and `snapTime` are pure helpers. The foundation type `TimeInput` is exported as `TimeInputValue`; the slot type is `BookingSlot`.

## DateTime inputs and panels

`@zealakit/chrono-react/datetime` (also exported from the root) adds `DateTimeInput`, `DateTimeRangeInput`, `DateTimePanel` and `DateTimeRangePanel`. They compose the Date and Time parts: import `DatePanelGrid`, `TimePanelColumn`... from `/date` and `/time` and put them inside `DateTimePanelDate` and `DateTimePanelTime`.

```tsx
import { useState } from "react";
import { DateTimeInput, DateTimePanel } from "@zealakit/chrono-react/datetime";

function Field() {
  const [value, setValue] = useState(null);
  return (
    <>
      <DateTimeInput value={value} onValueChange={setValue} timeZone="Asia/Ho_Chi_Minh" valueTimeZone="UTC" name="at" />
      <DateTimePanel value={value} onValueChange={setValue} timeZone="Asia/Ho_Chi_Minh" valueTimeZone="UTC" disablePast defaultTime="09:00" />
    </>
  );
}
```

- The value is a `ZonedDateTime` with a `timeZone`, a `PlainDateTime` without one; never a string or a `Date`. `valueTimeZone` stores the same instant in another zone. A time in a daylight-saving gap keeps the typed wall time and sets `data-adjusted`; `disambiguation: "reject"` reports `nonexistent-time`.
- `min`, `max`, `disablePast`, `isTimeDisabled(time, date)` and `defaultTime` combine date and time limits. `onValueCommit` fires only when the time part commits (a range: when the end time commits). Close your popup on commit.
- `name` renders a hidden input (ISO with the offset for a zoned value); `formValue(value)` overrides it. Segmented mode is one group of parts; text mode is two labelled fields and a pasted date-time fills both.
- `DateTimeInputTimeZone` shows the display zone as text; picking a zone is your UI. `parseDateTime`, `resolveWall`, `getDayInstants` and `checkDateTimeRange` are pure helpers. The foundation type `DateTimeInput` is exported as `DateTimeInputValue`.

## Availability

One `open`/`blocked` spec drives the calendar and every picker.

- Pass `availability` (a spec, a compiled model, or `({ excludeEventId }) => spec`) to `Calendar` and to `DatePanel`, `TimePanel`, `DateTimePanel` and their inputs.
- `blocked` wins over `open`; rules are wall times in the spec's `timeZone`; `leadTime`, `cutoffTime` and `bookingWindow` need `now`.
- Shade with `CalendarBackground` over `useCalendarState().backgrounds`; `backgrounds: false` turns it off.
- `availabilityBlocksInteraction` (default `true`) refuses selections and moves over closed time; the app still decides real availability.
- Keep the spec a module constant or `useMemo`; compilation is cached per identity.

## Ready-made picker (optional)

`@zealakit/chrono-picker-react` joins a Chrono input and a Chrono panel in a popup built on `@zealakit/ui-engine`. Install `@zealakit/chrono`, `@zealakit/chrono-react`, `@zealakit/ui-engine` and `@zealakit/chrono-picker-react`.

1. Compose `DatePicker.Root`, `.Input`, `.Trigger`, `.Content` (its `Panel` is the default child), for example `<DatePicker.Root value={value} onValueChange={setValue}>`. The root shares the value and open state; `Alt+ArrowDown` on the field opens the popup, a pick commits and closes it, and focus returns to what opened it.
2. Pickers exist for date, time and date-time, each with a range variant (`DateRangePicker`, `TimePicker`, ...).
3. `onOpenChange(open, reason)` reports `trigger`, `input-key`, `outside-press`, `escape` or `commit`.
4. For another popup library, compose the Chrono input and panel yourself (see the popup recipes above). Core and the adapters contain no popup code.

## Rules

- Chrono ships no CSS. Style `data-today`, `data-selected`, `data-outside-month`, `data-weekend`, `data-disabled`, `data-focused` and `data-slot-start` yourself. `asChild` renders your own element.
- Components and hooks are client components. `getCalendarTitle`, `getRange`, `getVisibleRange`, `toPlainDate`, `toIsoString` and `isSameDay` have no directive and work in Server Components.
- Next.js: pass `now` and `locale` (and `timeZone`) from the server so the server and client render the same markup.
- Imports: `@zealakit/chrono-react` (root) and `@zealakit/chrono-react/calendar` give the same bindings.
- Do not add a popup, a global Provider or CSS imports. Integrations (Overlay, Radix, Base UI) belong in your app.
