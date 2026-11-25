import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import { claimGesture, getActiveGesture, type GestureClaim } from "@zealakit/ui-engine/internal";
import { createDragPointer } from "../dist/calendar/interaction/drag-pointer.js";

/**
 * `[§13.2]`, `[E18]`, `[E19]` and `[CH-DRAG-10]` — the calendar drag claims the
 * page's single gesture through the engine (plan 08-2 Step 2). These tests cover
 * the claim/capture ordering and the cross-calendar/cross-copy rules; the
 * behaviour characterization in `drag-pointer.test.ts` stays untouched.
 */

const cleanups: Array<() => void> = [];
let foreign: GestureClaim | null = null;

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) cleanup();
  foreign?.release();
  foreign = null;
  document.body.innerHTML = "";
});

function setup(): {
  root: HTMLElement;
  event: HTMLElement;
  calls: { begin: number; update: number; drop: number; cancel: number };
  captured: Array<{ id: number; activeKind: string | null }>;
  destroy: () => void;
} {
  const root = document.createElement("div");
  root.innerHTML = '<button data-chrono-event-key="e1">event</button>';
  document.body.append(root);
  const event = root.querySelector<HTMLElement>("[data-chrono-event-key]");
  if (!event) throw new Error("fixture event missing");
  const calls = { begin: 0, update: 0, drop: 0, cancel: 0 };
  const captured: Array<{ id: number; activeKind: string | null }> = [];
  event.setPointerCapture = ((id: number) => {
    captured.push({ id, activeKind: getActiveGesture()?.kind ?? null });
  }) as typeof event.setPointerCapture;
  event.releasePointerCapture = (() => {}) as typeof event.releasePointerCapture;
  const drag = createDragPointer(root, {
    canStart: () => true,
    begin: () => {
      calls.begin += 1;
      return true;
    },
    update: () => {
      calls.update += 1;
    },
    drop: () => {
      calls.drop += 1;
    },
    cancel: () => {
      calls.cancel += 1;
    },
    hitTest: () => ({ kind: "event", key: "e1" }) as never,
    scroll: () => false,
  });
  cleanups.push(() => drag.destroy());
  return { root, event, calls, captured, destroy: () => drag.destroy() };
}

function pointer(target: Element, type: string, init: { x: number; y: number; id?: number }) {
  target.dispatchEvent(
    new window.PointerEvent(type, {
      bubbles: true,
      cancelable: true,
      clientX: init.x,
      clientY: init.y,
      pointerId: init.id ?? 1,
      pointerType: "mouse",
      button: 0,
    }),
  );
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe("[CH-DRAG] the calendar drag on the engine gesture claim", () => {
  test("[§13.2] a foreign gesture blocks the drag before capture or start", () => {
    const { event, calls, captured } = setup();
    foreign = claimGesture({ element: document.body, kind: "other-drag" });
    assert.ok(foreign, "the test claim is ours");

    pointer(event, "pointerdown", { x: 10, y: 10 });
    pointer(event, "pointermove", { x: 30, y: 10 });
    assert.equal(calls.begin, 0, "another gesture owns the page");
    assert.deepEqual(captured, [], "E23: no pointer capture before a claim");

    foreign.release();
    foreign = null;
    // A refused claim aborts the whole press, like the old page lock did; the
    // next press is a fresh attempt.
    pointer(event, "pointerup", { x: 30, y: 10 });
    pointer(event, "pointerdown", { x: 10, y: 10 });
    pointer(event, "pointermove", { x: 30, y: 10 });
    assert.equal(calls.begin, 1, "the next press starts now that the page is free");
    assert.deepEqual(
      captured,
      [{ id: 1, activeKind: "chrono-calendar-drag" }],
      "E23: capture happens after the claim is ours",
    );
    pointer(event, "pointerup", { x: 40, y: 10 });
  });

  test("[E18] two calendars crossing the threshold on one page: the first wins", () => {
    const first = setup();
    const second = setup();

    pointer(first.event, "pointerdown", { x: 10, y: 10, id: 1 });
    pointer(second.event, "pointerdown", { x: 10, y: 10, id: 2 });
    pointer(first.event, "pointermove", { x: 30, y: 10, id: 1 });
    pointer(second.event, "pointermove", { x: 30, y: 10, id: 2 });

    assert.equal(first.calls.begin, 1, "the first calendar starts");
    assert.equal(second.calls.begin, 0, "the second cannot start");
    assert.equal(getActiveGesture()?.element, first.root);

    pointer(first.event, "pointerup", { x: 30, y: 10, id: 1 });
    assert.equal(getActiveGesture(), null, "the claim is released on drop");
    // The second press was refused and therefore aborted; a fresh press works.
    pointer(second.event, "pointerup", { x: 30, y: 10, id: 2 });
    pointer(second.event, "pointerdown", { x: 10, y: 10, id: 2 });
    pointer(second.event, "pointermove", { x: 30, y: 10, id: 2 });
    assert.equal(second.calls.begin, 1, "the next drag can start");
    pointer(second.event, "pointerup", { x: 60, y: 10, id: 2 });
  });

  test("[E19] a calendar removed mid-drag frees the claim for the next drag", async () => {
    const gone = setup();
    const next = setup();
    pointer(gone.event, "pointerdown", { x: 10, y: 10, id: 1 });
    pointer(gone.event, "pointermove", { x: 30, y: 10, id: 1 });
    assert.equal(gone.calls.begin, 1);
    assert.equal(getActiveGesture()?.kind, "chrono-calendar-drag");

    // The element disappears while the drag is active, without a pointerup or destroy.
    gone.root.remove();
    assert.equal(getActiveGesture(), null, "the disconnected owner is pruned (E19)");

    pointer(next.event, "pointerdown", { x: 10, y: 10, id: 2 });
    pointer(next.event, "pointermove", { x: 30, y: 10, id: 2 });
    assert.equal(next.calls.begin, 1, "the next calendar can claim");
    pointer(next.event, "pointerup", { x: 30, y: 10, id: 2 });
    await sleep(5);
  });

  test("[CH-DRAG-10] destroy() during a drag cancels it and releases the claim", () => {
    const { event, calls, destroy } = setup();
    pointer(event, "pointerdown", { x: 10, y: 10 });
    pointer(event, "pointermove", { x: 30, y: 10 });
    assert.equal(calls.begin, 1);
    assert.ok(getActiveGesture());

    destroy();
    assert.equal(calls.cancel, 1, "destroy cancels the active drag");
    assert.equal(getActiveGesture(), null, "and releases the engine claim");
  });
});
