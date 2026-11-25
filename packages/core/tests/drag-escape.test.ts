import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import { createLayer, getTopLayer, type LayerHandle } from "@zealakit/ui-engine";
import { createDragPointer } from "../dist/calendar/interaction/drag-pointer.js";

/**
 * `[CH-DRAG-14]` — Escape cancels an active pointer drag through a temporary
 * engine layer (plan 08-2 Step 3): the drag is the top layer, so the first
 * Escape cancels only the drag and a second one reaches the popover below. The
 * layer exists only while a drag is active and never outside-press-dismisses.
 */

const cleanups: Array<() => void> = [];

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) cleanup();
  document.body.innerHTML = "";
});

function escape(): void {
  document.dispatchEvent(
    new window.KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true,
      cancelable: true,
    }),
  );
}

function setup() {
  const root = document.createElement("div");
  root.innerHTML = '<button data-chrono-event-key="e1">event</button>';
  document.body.append(root);
  const event = root.querySelector<HTMLElement>("[data-chrono-event-key]");
  if (!event) throw new Error("fixture event missing");
  const calls = { begin: 0, drop: 0, cancel: 0 };
  const drag = createDragPointer(root, {
    canStart: () => true,
    begin: () => {
      calls.begin += 1;
      return true;
    },
    update: () => {},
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
  return { root, event, calls };
}

function pointer(target: Element, type: string, x: number): void {
  target.dispatchEvent(
    new window.PointerEvent(type, {
      bubbles: true,
      cancelable: true,
      clientX: x,
      clientY: 10,
      pointerId: 1,
      pointerType: "mouse",
      button: 0,
    }),
  );
}

function startDrag(event: HTMLElement, calls: { begin: number }): void {
  pointer(event, "pointerdown", 10);
  pointer(event, "pointermove", 30);
  assert.equal(calls.begin, 1);
}

describe("[CH-DRAG] Escape cancels a drag through a temporary layer", () => {
  test("[CH-DRAG-14] the first Escape cancels only the drag, the second closes the popover", () => {
    const { event, calls } = setup();
    const popover = document.createElement("div");
    document.body.append(popover);
    let popoverDismissed = 0;
    let popoverLayer: LayerHandle | null = createLayer({
      element: popover,
      onDismiss: () => {
        popoverDismissed += 1;
        popoverLayer?.release();
        popoverLayer = null;
      },
    });
    cleanups.push(() => popoverLayer?.release());

    startDrag(event, calls);
    assert.equal(getTopLayer()?.id === popoverLayer?.id, false, "the drag layer is on top");

    escape();
    assert.equal(calls.cancel, 1, "Escape cancels the drag");
    assert.equal(calls.drop, 0);
    assert.equal(popoverDismissed, 0, "the popover below stays open");
    assert.equal(getTopLayer()?.id, popoverLayer?.id, "the drag layer is released");

    escape();
    assert.equal(popoverDismissed, 1, "the next Escape reaches the popover");
  });

  test("[CH-DRAG-15] the drag layer is released on drop and does not treat outside presses as dismissals", () => {
    const { event, calls } = setup();
    startDrag(event, calls);
    const outside = document.createElement("button");
    document.body.append(outside);
    pointer(outside, "pointerdown", 5);
    assert.equal(calls.cancel, 0, "a press outside does not cancel the drag");

    pointer(event, "pointerup", 30);
    assert.equal(calls.drop, 1);
    assert.equal(getTopLayer(), null, "dropping releases the temporary layer");
    escape();
    assert.equal(calls.cancel, 0, "the drag is over; Escape does nothing here");
  });
});
