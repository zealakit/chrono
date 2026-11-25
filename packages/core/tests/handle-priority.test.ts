import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import {
  createDragPointer,
  type DragPointerHandlers,
} from "../dist/calendar/interaction/drag-pointer.js";
import { createSelectionPointer } from "../dist/calendar/interaction/pointer.js";

/**
 * `[E25]` a marked outer handle wins over the calendar (plan 08-2 NQ14). The
 * calendar's drag and selection sessions skip a `pointerdown` whose composed
 * path meets `data-zealakit-gesture-handle="<foreign>"` before their own root;
 * its own name (`"chrono"`) does not block.
 */

const cleanups: Array<() => void> = [];

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) cleanup();
  document.body.replaceChildren();
});

function pointer(target: Element, type: string, x: number, y: number): void {
  target.dispatchEvent(
    new window.PointerEvent(type, {
      bubbles: true,
      cancelable: true,
      clientX: x,
      clientY: y,
      pointerId: 1,
      pointerType: "mouse",
      button: 0,
    }),
  );
}

function drag(exposedOwner: string | null) {
  const root = document.createElement("div");
  const handle = document.createElement("button");
  if (exposedOwner !== null) {
    handle.setAttribute("data-zealakit-gesture-handle", exposedOwner);
  }
  const event = document.createElement("div");
  event.setAttribute("data-chrono-event-key", "e1:2026-11-17");
  event.setAttribute("data-editable", "");
  event.append(handle);
  root.append(event);
  document.body.append(root);

  const calls = { canStart: 0, begin: 0 };
  const handlers: DragPointerHandlers = {
    canStart: () => {
      calls.canStart += 1;
      return true;
    },
    begin: () => {
      calls.begin += 1;
      return true;
    },
    update: () => {},
    drop: () => {},
    cancel: () => {},
    scroll: () => false,
    hitTest: () => ({ cellKey: "2026-11-17" }) as never,
  };
  const session = createDragPointer(root, handlers);
  cleanups.push(() => session.destroy());
  return { root, handle, calls };
}

describe("[E25] the calendar drag respects a marked handle", () => {
  test("[E25] a foreign handle blocks the drag before canStart", () => {
    const { handle, calls } = drag("dashboard-grid");
    pointer(handle, "pointerdown", 10, 10);
    pointer(handle, "pointermove", 30, 10);
    assert.equal(calls.canStart, 0, "the press never reached the calendar rule");
    assert.equal(calls.begin, 0);
  });

  test("[E25] the calendar's own handle does not block", () => {
    const { handle, calls } = drag("chrono");
    pointer(handle, "pointerdown", 10, 10);
    pointer(handle, "pointermove", 30, 10);
    assert.equal(calls.begin, 1);
    pointer(handle, "pointerup", 30, 10);
  });

  test("[E25] no marked handle keeps the normal drag", () => {
    const { handle, calls } = drag(null);
    pointer(handle, "pointerdown", 10, 10);
    pointer(handle, "pointermove", 30, 10);
    assert.equal(calls.begin, 1);
    pointer(handle, "pointerup", 30, 10);
  });
});

describe("[E25] the calendar selection respects a marked handle", () => {
  function selection(root: HTMLElement) {
    const starts: number[] = [];
    const selectionPointer = createSelectionPointer(root, {
      start: () => {
        starts.push(1);
      },
      extend: () => {},
      confirm: () => {},
      cancel: () => {},
      hitTest: () => ({ cellKey: "2026-11-17" }) as never,
    });
    cleanups.push(() => selectionPointer.destroy());
    return starts;
  }

  test("[E25] a foreign handle blocks the selection", () => {
    const root = document.createElement("div");
    root.innerHTML =
      '<div data-zealakit-gesture-handle="dashboard-grid"><button data-chrono-key="2026-11-17">cell</button></div>';
    document.body.append(root);
    const cell = root.querySelector("button");
    if (!cell) throw new Error("fixture cell missing");
    const starts = selection(root);
    pointer(cell, "pointerdown", 10, 10);
    assert.equal(starts.length, 0);
  });

  test("[E25] the calendar's own handle does not block the selection", () => {
    const root = document.createElement("div");
    root.innerHTML =
      '<div data-zealakit-gesture-handle="chrono"><button data-chrono-key="2026-11-17">cell</button></div>';
    document.body.append(root);
    const cell = root.querySelector("button");
    if (!cell) throw new Error("fixture cell missing");
    const starts = selection(root);
    pointer(cell, "pointerdown", 10, 10);
    assert.equal(starts.length, 1);
    pointer(cell, "pointerup", 20, 10);
  });
});
