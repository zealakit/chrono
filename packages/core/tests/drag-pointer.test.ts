import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import { createDragPointer } from "../dist/calendar/interaction/drag-pointer.js";

/**
 * `[CH-DRAG-n]` characterization of the calendar pointer pipeline (plan 08-2
 * Step 1), before the drag lock moves to the engine gesture claim. The fake event
 * target is an element carrying `data-chrono-event-key`; geometry is faked through
 * `hitTest` so these tests are about the pipeline, not the grid.
 */

const roots: Array<{ element: HTMLElement; destroy: () => void }> = [];

afterEach(() => {
  for (const root of roots.splice(0)) {
    root.destroy();
    root.element.remove();
  }
});

function setup(
  options: {
    begin?: () => boolean;
    canStart?: () => boolean;
    scroll?: () => HTMLElement | null | false;
    resize?: "start" | "end";
  } = {},
) {
  const element = document.createElement("div");
  element.innerHTML = options.resize
    ? `<button data-chrono-event-key="e1"><span data-chrono-resize="${options.resize}">edge</span></button>`
    : `<button data-chrono-event-key="e1">event</button>`;
  document.body.append(element);
  const event = element.querySelector<HTMLElement>("[data-chrono-event-key]");
  if (!event) {
    throw new Error("the fixture event was not created");
  }
  const calls = {
    begin: 0,
    update: 0,
    drop: 0,
    cancel: 0,
  };
  const drag = createDragPointer(element, {
    canStart: () => options.canStart?.() ?? true,
    begin: () => {
      calls.begin += 1;
      return options.begin?.() ?? true;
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
    scroll: options.scroll ?? (() => false),
  });
  roots.push({ element, destroy: () => drag.destroy() });
  return { element, event, calls };
}

function pointer(
  target: Element,
  type: string,
  init: { x: number; y: number; id?: number; touch?: boolean; button?: number },
) {
  const event = new window.PointerEvent(type, {
    bubbles: true,
    cancelable: true,
    clientX: init.x,
    clientY: init.y,
    pointerId: init.id ?? 1,
    pointerType: init.touch ? "touch" : "mouse",
    button: init.button ?? 0,
  });
  if (init.touch) {
    Object.defineProperty(event, "pointerType", { value: "touch" });
  }
  target.dispatchEvent(event);
  return event;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe("[CH-DRAG] calendar pointer pipeline", () => {
  test("[CH-DRAG-1] a mouse drag starts only past the 4 px threshold", async () => {
    const { event, calls } = setup();
    pointer(event, "pointerdown", { x: 10, y: 10 });
    pointer(event, "pointermove", { x: 13, y: 10 });
    pointer(event, "pointerup", { x: 13, y: 10 });
    assert.equal(calls.begin, 0, "3 px is not a drag");

    pointer(event, "pointerdown", { x: 10, y: 10 });
    pointer(event, "pointermove", { x: 20, y: 10 });
    assert.equal(calls.begin, 1, "5 px past the threshold starts");
    await sleep(40);
    assert.ok(calls.update >= 1, "the frame throttle delivered the move");
    pointer(event, "pointerup", { x: 20, y: 10 });
    assert.equal(calls.drop, 1);
    assert.equal(calls.cancel, 0);
  });

  test("[CH-DRAG-2] only the primary button starts a drag", () => {
    const { event, calls } = setup();
    for (const button of [1, 2]) {
      pointer(event, "pointerdown", { x: 10, y: 10, button });
      pointer(event, "pointermove", { x: 30, y: 10, button });
      pointer(event, "pointerup", { x: 30, y: 10, button });
    }
    assert.equal(calls.begin, 0);
  });

  test("[CH-DRAG-3] touch starts after a 400 ms long press, and early movement cancels it", async () => {
    const { event, calls } = setup();
    pointer(event, "pointerdown", { x: 10, y: 10, touch: true });
    await sleep(450);
    assert.equal(calls.begin, 1, "long press started the drag");
    pointer(event, "pointerup", { x: 10, y: 10, touch: true });
    assert.equal(calls.drop, 1);

    pointer(event, "pointerdown", { x: 10, y: 10, touch: true });
    pointer(event, "pointermove", { x: 60, y: 10, touch: true });
    await sleep(450);
    assert.equal(calls.begin, 1, "a finger that moved early is a scroll, not a drag");
    pointer(event, "pointerup", { x: 60, y: 10, touch: true });
  });

  test("[CH-DRAG-4] pointercancel cancels without dropping", () => {
    const { event, calls } = setup();
    pointer(event, "pointerdown", { x: 10, y: 10 });
    pointer(event, "pointermove", { x: 30, y: 10 });
    assert.equal(calls.begin, 1);
    pointer(event, "pointercancel", { x: 30, y: 10 });
    assert.equal(calls.cancel, 1);
    assert.equal(calls.drop, 0);
  });

  test("[CH-DRAG-5] the pipeline registers no keydown listener: Escape is not its job", () => {
    const { element } = setup();
    const keydown = new window.KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true,
      cancelable: true,
    });
    element.dispatchEvent(keydown);
    assert.equal(keydown.defaultPrevented, false);
  });

  test("[CH-DRAG-6] the click after a drag is swallowed", () => {
    const { element, event } = setup();
    pointer(event, "pointerdown", { x: 10, y: 10 });
    pointer(event, "pointermove", { x: 30, y: 10 });
    pointer(event, "pointerup", { x: 30, y: 10 });

    let propagated = false;
    element.addEventListener("click", () => {
      propagated = true;
    });
    const click = new window.MouseEvent("click", { bubbles: true, cancelable: true });
    event.dispatchEvent(click);
    assert.equal(click.defaultPrevented, true, "the drag's click is default-prevented");
    assert.equal(propagated, false, "and stopped before the app sees it");

    const next = new window.MouseEvent("click", { bubbles: true, cancelable: true });
    event.dispatchEvent(next);
    assert.equal(next.defaultPrevented, false, "only one click is swallowed");
  });

  test("[CH-DRAG-7] two calendars on one page: the second drag cannot start", async () => {
    const first = setup();
    const second = setup();
    pointer(first.event, "pointerdown", { x: 10, y: 10, id: 1 });
    pointer(first.event, "pointermove", { x: 30, y: 10, id: 1 });
    assert.equal(first.calls.begin, 1);

    pointer(second.event, "pointerdown", { x: 10, y: 10, id: 2 });
    pointer(second.event, "pointermove", { x: 30, y: 10, id: 2 });
    assert.equal(second.calls.begin, 0, "the page already has an active drag");

    pointer(first.event, "pointerup", { x: 30, y: 10, id: 1 });
    await sleep(10);
    pointer(second.event, "pointerdown", { x: 10, y: 10, id: 2 });
    pointer(second.event, "pointermove", { x: 30, y: 10, id: 2 });
    assert.equal(second.calls.begin, 1, "the lock is released with the first drag");
  });

  test("[CH-DRAG-8] auto-scroll runs near the edge and stops on drop", async () => {
    const scroller = document.createElement("div");
    Object.defineProperty(scroller, "getBoundingClientRect", {
      value: () => ({ top: 0, left: 0, right: 200, bottom: 200, width: 200, height: 200 }),
    });
    document.body.append(scroller);
    scroller.remove();

    const { event } = setup({ scroll: () => scroller });
    pointer(event, "pointerdown", { x: 100, y: 10 });
    pointer(event, "pointermove", { x: 100, y: 192 });
    await sleep(60);
    const scrolled = scroller.scrollTop;
    assert.ok(scrolled > 0, `auto-scroll moved the container (scrollTop=${scrolled})`);
    pointer(event, "pointerup", { x: 100, y: 192 });
    const afterDrop = scroller.scrollTop;
    await sleep(60);
    assert.equal(scroller.scrollTop, afterDrop, "the loop stops on drop");
  });

  test("[CH-DRAG-9] destroy during a drag cancels and drops the listeners", () => {
    const { event, calls, element } = setup();
    pointer(event, "pointerdown", { x: 10, y: 10 });
    pointer(event, "pointermove", { x: 30, y: 10 });
    assert.equal(calls.begin, 1);

    for (const root of roots.splice(0)) {
      root.destroy();
    }
    assert.equal(calls.cancel, 1, "teardown cancels the active drag");
    const updates = calls.update;
    pointer(event, "pointermove", { x: 50, y: 10 });
    pointer(event, "pointerup", { x: 50, y: 10 });
    assert.equal(calls.drop, 0);
    assert.equal(calls.update, updates, "no further updates after destroy");
    element.remove();
  });
});
