import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import { getActiveGesture } from "@zealakit/ui-engine/drag";
import { parseDateTime } from "../dist/datetime/index.js";
import { plainDate, plainDateTime } from "../dist/foundation/index.js";
import { createCalendarController } from "../dist/calendar/index.js";
import { createSelectionPointer } from "../dist/calendar/interaction/pointer.js";
import { expandRule } from "../dist/calendar/recurrence/expand.js";
import { parseRRule } from "../dist/calendar/recurrence/rrule.js";
import { createDragSession } from "../dist/dom/drag-session.js";

const cleanups: Array<() => void> = [];

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) cleanup();
  document.body.innerHTML = "";
});

describe("[HARDENING] chrono P0/P1 verification", () => {
  test("P0.1: parseDateTime linear time on 50k whitespace + trailing at", () => {
    parseDateTime("2026-01-01 at 9:30"); // warmup
    const input = `${" ".repeat(50_000)}x`;
    const t0 = performance.now();
    const res1 = parseDateTime(input);
    const elapsed = performance.now() - t0;
    assert.ok("error" in res1);
    assert.ok(elapsed < 50, `parseDateTime took ${elapsed.toFixed(1)} ms`);

    const valid = parseDateTime("2026-01-01 at 9:30");
    assert.ok("date" in valid && valid.date !== null && valid.time !== null);
  });

  test("P0.2: pathological RRULE BYMONTH duplicates and candidate cap complete < 50ms", () => {
    const t0 = performance.now();
    const rule = parseRRule(`FREQ=MONTHLY;BYMONTH=${"1,".repeat(5000)}1`);
    assert.deepEqual(rule.byMonth, [1]);
    const occs = expandRule(rule, {
      start: plainDateTime(plainDate(2026, 1, 1), { hour: 9, minute: 0, second: 0 }),
      allDay: false,
      timeZone: "UTC",
      zoned: false,
      durationSeconds: 3600,
      durationDays: 0,
      range: { start: plainDate(2026, 1, 1), end: plainDate(2026, 12, 31) },
    });
    assert.ok(occs.length > 0);

    let capped = false;
    const dense = parseRRule(
      "FREQ=YEARLY;COUNT=60000;BYMONTH=1,2,3,4,5,6,7,8,9,10,11,12;BYMONTHDAY=1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31",
    );
    expandRule(dense, {
      start: plainDateTime(plainDate(1900, 1, 1), { hour: 9, minute: 0, second: 0 }),
      allDay: false,
      timeZone: "UTC",
      zoned: false,
      durationSeconds: 3600,
      durationDays: 0,
      range: { start: plainDate(2300, 1, 1), end: plainDate(2300, 12, 31) },
      onError: (err) => {
        if (err.code === "iteration-cap") capped = true;
      },
    });
    const elapsed = performance.now() - t0;
    assert.equal(capped, true);
    assert.ok(elapsed < 50, `RRULE expansion took ${elapsed.toFixed(1)} ms`);
  });

  test("P0.3: drag released outside root and lostpointercapture unlock InteractionLock & GestureClaim", () => {
    const root = document.createElement("div");
    root.innerHTML = '<button class="handle">h</button>';
    document.body.append(root);
    const handle = root.querySelector<HTMLElement>(".handle")!;
    let cancels = 0;
    let drops = 0;
    const session = createDragSession({
      root,
      gestureKind: "test-drag",
      press: (e) => ((e.target as Element)?.closest(".handle") ? { id: 1 } : null),
      hitTest: () => ({ id: 1 }),
      begin: () => true,
      update: () => {},
      drop: () => {
        drops += 1;
      },
      cancel: () => {
        cancels += 1;
      },
    });
    cleanups.push(() => session.destroy());

    // 1. Release outside root (dispatched on window)
    handle.dispatchEvent(
      new window.PointerEvent("pointerdown", {
        bubbles: true,
        clientX: 0,
        clientY: 0,
        pointerId: 1,
        button: 0,
      }),
    );
    handle.dispatchEvent(
      new window.PointerEvent("pointermove", {
        bubbles: true,
        clientX: 20,
        clientY: 0,
        pointerId: 1,
        button: 0,
      }),
    );
    assert.ok(getActiveGesture() !== null);

    window.dispatchEvent(
      new window.PointerEvent("pointerup", {
        bubbles: true,
        clientX: 500,
        clientY: 500,
        pointerId: 1,
        button: 0,
      }),
    );
    assert.equal(drops, 1);
    assert.equal(getActiveGesture(), null);

    // 2. lostpointercapture aborts drag & releases locks
    handle.dispatchEvent(
      new window.PointerEvent("pointerdown", {
        bubbles: true,
        clientX: 0,
        clientY: 0,
        pointerId: 2,
        button: 0,
      }),
    );
    handle.dispatchEvent(
      new window.PointerEvent("pointermove", {
        bubbles: true,
        clientX: 20,
        clientY: 0,
        pointerId: 2,
        button: 0,
      }),
    );
    assert.ok(getActiveGesture() !== null);

    handle.dispatchEvent(new window.Event("lostpointercapture", { bubbles: false }));
    assert.equal(cancels, 1);
    assert.equal(getActiveGesture(), null);
  });

  test("P1.3: multi-century layout loops clamp & overnight events set data-has-events", () => {
    const t0 = performance.now();
    const ctrl = createCalendarController({
      view: "week",
      defaultDate: plainDate(2026, 1, 5),
      timeGrid: { step: 60 },
      events: [
        {
          id: "overnight",
          start: plainDateTime(plainDate(2026, 1, 5), { hour: 22, minute: 0, second: 0 }),
          end: plainDateTime(plainDate(2026, 1, 6), { hour: 2, minute: 0, second: 0 }),
        },
        {
          id: "century",
          start: plainDateTime(plainDate(1900, 1, 1), { hour: 0, minute: 0, second: 0 }),
          end: plainDateTime(plainDate(2100, 1, 1), { hour: 0, minute: 0, second: 0 }),
          allDay: true,
        },
      ],
    });
    const state = ctrl.getState();
    assert.equal(state.layout.kind, "time-grid");
    const day5 = state.layout.days.find((d) => d.key === "2026-01-05")!;
    const slot22 = state.layout.slots.find((s) => s.start.hour === 22)!;
    const slot23 = state.layout.slots.find((s) => s.start.hour === 23)!;
    assert.equal(ctrl.getSlotAttributes(slot22, day5)["data-has-events"], true);
    assert.equal(ctrl.getSlotAttributes(slot23, day5)["data-has-events"], true);

    const monthCtrl = createCalendarController({
      view: "month",
      defaultDate: plainDate(2026, 1, 5),
      events: [
        {
          id: "century",
          start: plainDateTime(plainDate(1900, 1, 1), { hour: 0, minute: 0, second: 0 }),
          end: plainDateTime(plainDate(2100, 1, 1), { hour: 0, minute: 0, second: 0 }),
          allDay: true,
        },
      ],
    });
    assert.ok(monthCtrl.getState().events.length > 0);
    const elapsed = performance.now() - t0;
    assert.ok(elapsed < 50, `Multi-century layout took ${elapsed.toFixed(1)} ms`);
    ctrl.destroy();
    monthCtrl.destroy();
  });

  test("P1.4: dynamic editable/selectable toggling attaches/detaches pointer sessions", () => {
    const root = document.createElement("div");
    document.body.append(root);
    const ctrl = createCalendarController({
      view: "week",
      defaultDate: plainDate(2026, 1, 5),
      editable: false,
      selectable: false,
      hitTest: () => ({ date: plainDate(2026, 1, 5), cellKey: "2026-01-05" }),
    });
    ctrl.mount(root);
    ctrl.setOptions({ editable: true, selectable: true });
    root.dispatchEvent(
      new window.PointerEvent("pointerdown", {
        bubbles: true,
        clientX: 10,
        clientY: 10,
        pointerId: 1,
        button: 0,
      }),
    );
    assert.ok(ctrl.getState().selection !== null);
    window.dispatchEvent(
      new window.PointerEvent("pointerup", {
        bubbles: true,
        clientX: 10,
        clientY: 10,
        pointerId: 1,
        button: 0,
      }),
    );
    ctrl.setOptions({ editable: false, selectable: false });
    ctrl.destroy();
  });

  test("Goldfish: aborted touch long-press in createSelectionPointer cleans up window listeners", () => {
    const root = document.createElement("div");
    document.body.append(root);
    let added = 0;
    let removed = 0;
    const origAdd = window.addEventListener.bind(window);
    const origRemove = window.removeEventListener.bind(window);
    window.addEventListener = ((
      type: string,
      fn: EventListenerOrEventListenerObject,
      opts?: boolean | AddEventListenerOptions,
    ) => {
      if (type === "pointerup" || type === "pointercancel" || type === "blur") added += 1;
      return origAdd(type, fn, opts);
    }) as typeof window.addEventListener;
    window.removeEventListener = ((
      type: string,
      fn: EventListenerOrEventListenerObject,
      opts?: boolean | EventListenerOptions,
    ) => {
      if (type === "pointerup" || type === "pointercancel" || type === "blur") removed += 1;
      return origRemove(type, fn, opts);
    }) as typeof window.removeEventListener;

    try {
      const sel = createSelectionPointer(root, {
        start: () => {},
        extend: () => {},
        confirm: () => {},
        cancel: () => {},
        hitTest: () => ({ date: plainDate(2026, 1, 5), cellKey: "2026-01-05" }),
      });
      cleanups.push(() => sel.destroy());

      root.dispatchEvent(
        new window.PointerEvent("pointerdown", {
          bubbles: true,
          clientX: 0,
          clientY: 0,
          pointerId: 1,
          pointerType: "touch",
          button: 0,
        }),
      );
      assert.equal(added, 3);
      assert.equal(removed, 0);

      // Move past TOUCH_SLOP (8px) to abort the touch long-press
      root.dispatchEvent(
        new window.PointerEvent("pointermove", {
          bubbles: true,
          clientX: 20,
          clientY: 0,
          pointerId: 1,
          pointerType: "touch",
        }),
      );
      assert.equal(removed, 3, "window listeners must be removed when touch long-press aborts");
    } finally {
      window.addEventListener = origAdd;
      window.removeEventListener = origRemove;
    }
  });

  test("[SEC-RRULE-1] RRULE rejects excessive INTERVAL / length and handles out-of-range years without throwing", async () => {
    const { expandRecurrence, parseRRule } = await import("../dist/calendar/index.js");
    assert.throws(() => parseRRule("FREQ=YEARLY;INTERVAL=999999999"));
    assert.throws(() => parseRRule(`FREQ=DAILY;${"X".repeat(70_000)}`));

    let errored = false;
    const out = expandRecurrence(
      {
        id: "r1",
        start: plainDate(9998, 1, 1),
        end: plainDate(9998, 1, 2),
        allDay: true,
        rrule: "FREQ=YEARLY;INTERVAL=5",
      },
      { start: plainDate(9998, 1, 1), end: plainDate(9999, 12, 31) },
      {
        onError: () => {
          errored = true;
        },
      },
    );
    assert.equal(errored, false);
    assert.equal(out.length, 1);
  });

  test("[SEC-LOCALE-1] toLatinDigits converts Thai zero and mergeAttributes resists __proto__ pollution", async () => {
    const { toLatinDigits, mergeAttributes } = await import("../dist/foundation/index.js");
    assert.equal(toLatinDigits("๒๐๒๖", "th-TH-u-nu-thai"), "2026");

    const parsed = JSON.parse('{"__proto__":{"polluted":true},"data-ok":"1"}') as Record<
      string,
      string
    >;
    const merged = mergeAttributes(parsed);
    assert.equal(({} as { polluted?: unknown }).polluted, undefined);
    assert.equal(merged["data-ok"], "1");
  });
});
