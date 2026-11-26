import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import { claimGesture, getActiveGesture, type GestureClaim } from "@zealakit/ui-engine/internal";
import { createSelectionPointer } from "../dist/calendar/interaction/pointer.js";

/**
 * `[CH-DRAG-11]` / `[CH-DRAG-12]` — the calendar's selection pipeline also takes
 * the engine gesture claim (plan 08-2 Step 2). Mouse selection starts on the
 * press with no threshold, so it claims at `pointerdown` and wins over an outer
 * handle unless that handle is marked (E25); capture happens after the claim
 * (E23).
 */

const cleanups: Array<() => void> = [];
let foreign: GestureClaim | null = null;

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) cleanup();
  foreign?.release();
  foreign = null;
  document.body.innerHTML = "";
});

function setup(handleOwner?: string) {
  const root = document.createElement("div");
  root.innerHTML = handleOwner
    ? `<div data-zealakit-gesture-handle="${handleOwner}"><button data-chrono-key="2026-11-17">cell</button></div>`
    : '<button data-chrono-key="2026-11-17">cell</button>';
  document.body.append(root);
  const cell = root.querySelector<HTMLElement>("[data-chrono-key]");
  if (!cell) throw new Error("fixture cell missing");
  const calls = { start: 0, extend: 0, confirm: 0, cancel: 0 };
  const captured: Array<{ id: number; activeKind: string | null }> = [];
  cell.setPointerCapture = ((id: number) => {
    captured.push({ id, activeKind: getActiveGesture()?.kind ?? null });
  }) as typeof cell.setPointerCapture;
  cell.releasePointerCapture = (() => {}) as typeof cell.releasePointerCapture;
  const pointer = createSelectionPointer(root, {
    start: () => {
      calls.start += 1;
    },
    extend: () => {
      calls.extend += 1;
    },
    confirm: () => {
      calls.confirm += 1;
    },
    cancel: () => {
      calls.cancel += 1;
    },
    hitTest: () => ({ kind: "cell", date: { year: 2026, month: 11, day: 17 } }) as never,
  });
  cleanups.push(() => pointer.destroy());
  return { root, cell, calls, captured, destroy: () => pointer.destroy() };
}

function dispatch(
  target: Element,
  type: string,
  init: { x: number; y: number; id?: number; touch?: boolean },
) {
  target.dispatchEvent(
    new window.PointerEvent(type, {
      bubbles: true,
      cancelable: true,
      clientX: init.x,
      clientY: init.y,
      pointerId: init.id ?? 1,
      pointerType: init.touch ? "touch" : "mouse",
      button: 0,
    }),
  );
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe("[CH-DRAG] the selection pointer on the engine gesture claim", () => {
  test("[CH-DRAG-11] mouse selection claims on pointerdown and captures after the claim", () => {
    const { cell, calls, captured } = setup();
    dispatch(cell, "pointerdown", { x: 10, y: 10 });

    assert.equal(calls.start, 1, "selection starts on the press (no threshold today)");
    assert.deepEqual(
      captured,
      [{ id: 1, activeKind: "chrono-calendar-selection" }],
      "E23 + E25: the claim is ours before capture, and it names the selection",
    );
    assert.equal(getActiveGesture()?.kind, "chrono-calendar-selection");

    dispatch(cell, "pointerup", { x: 20, y: 10 });
    assert.equal(calls.confirm, 1);
    assert.equal(getActiveGesture(), null, "a completed selection releases the claim");
  });

  test("[CH-DRAG-12] a foreign gesture blocks the selection, and cancel/destroy release it", () => {
    const { cell, calls, captured } = setup();
    foreign = claimGesture({ element: document.body, kind: "widget-drag" });
    assert.ok(foreign);
    dispatch(cell, "pointerdown", { x: 10, y: 10 });
    assert.equal(calls.start, 0, "the foreign claim wins");
    assert.deepEqual(captured, [], "no capture without a claim");

    foreign.release();
    foreign = null;
    dispatch(cell, "pointerdown", { x: 10, y: 10 });
    assert.equal(calls.start, 1);
    dispatch(cell, "pointercancel", { x: 10, y: 10 });
    assert.equal(calls.cancel, 1);
    assert.equal(getActiveGesture(), null, "pointercancel releases the claim");

    dispatch(cell, "pointerdown", { x: 10, y: 10 });
    assert.equal(getActiveGesture()?.kind, "chrono-calendar-selection");
    cleanups.splice(0)[0]?.();
    assert.equal(getActiveGesture(), null, "destroy releases a selection claim");
    assert.equal(calls.cancel, 1, "destroy does not call the cancel handler (pinned)");
  });

  test("[CH-DRAG-13] touch selection claims only after the 400 ms long press", async () => {
    const { cell, calls, captured } = setup();
    dispatch(cell, "pointerdown", { x: 10, y: 10, touch: true });
    assert.equal(calls.start, 0);
    assert.equal(getActiveGesture(), null, "no claim while the long press is pending");
    await sleep(450);
    assert.equal(calls.start, 1);
    assert.equal(getActiveGesture()?.kind, "chrono-calendar-selection");
    assert.equal(captured.length, 1);
    dispatch(cell, "pointerup", { x: 10, y: 10, touch: true });
    assert.equal(getActiveGesture(), null);
  });
});

describe("[E25] a marked handle decides which component owns the press", () => {
  test("[E25] a foreign handle inside the root blocks the selection", () => {
    const { cell, calls, captured } = setup("dashboard-grid");
    dispatch(cell, "pointerdown", { x: 10, y: 10 });
    assert.equal(calls.start, 0, "the foreign handle wins");
    assert.deepEqual(captured, [], "no capture without a claim");
    assert.equal(getActiveGesture(), null, "nothing claimed the page");
  });

  test("[E25] this component's own handle does not block the selection", () => {
    const { cell, calls } = setup("chrono");
    dispatch(cell, "pointerdown", { x: 10, y: 10 });
    assert.equal(calls.start, 1);
    assert.equal(getActiveGesture()?.kind, "chrono-calendar-selection");
    dispatch(cell, "pointerup", { x: 20, y: 10 });
    assert.equal(getActiveGesture(), null);
  });
});

describe("[E26] a native drag and the selection", () => {
  const dragStart = (target: Element) => {
    const event = new window.Event("dragstart", { bubbles: true, cancelable: true });
    target.dispatchEvent(event);
    return event.defaultPrevented;
  };

  test("[E26] a native dragstart during a selection cancels it", () => {
    const { cell, calls } = setup();
    assert.equal(dragStart(cell), false, "no selection yet");
    dispatch(cell, "pointerdown", { x: 10, y: 10 });
    assert.equal(dragStart(cell), true);
    assert.equal(calls.cancel, 1);
    assert.equal(calls.confirm, 0);
    assert.equal(getActiveGesture(), null);
    assert.equal(dragStart(cell), false, "the session is over");
  });
});
