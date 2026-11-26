import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import { claimGesture, getActiveGesture, type GestureClaim } from "@zealakit/ui-engine/internal";
import { getTopLayer } from "@zealakit/ui-engine";
import { autoScrollSpeed, autoScrollStep, scrollParent } from "../dist/dom/auto-scroll.js";
import { createDragSession } from "../dist/dom/drag-session.js";

/**
 * `[CH-DOM-n]` — the generic drag session and auto-scroll in the private
 * `src/dom/` (plan 08-2 Step 4, candidates A.4). These tests exercise the module
 * alone, without calendar code.
 */

const cleanups: Array<() => void> = [];
let foreign: GestureClaim | null = null;

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) cleanup();
  foreign?.release();
  foreign = null;
  document.body.innerHTML = "";
});

type Target = { id: string };

function setup(
  options: {
    scroll?: () => HTMLElement | null | false;
    hitTest?: (point: { x: number; y: number }) => Target | null;
  } = {},
) {
  const root = document.createElement("div");
  root.innerHTML = '<button class="handle">handle</button><button class="other">other</button>';
  document.body.append(root);
  const handle = root.querySelector<HTMLElement>(".handle");
  const other = root.querySelector<HTMLElement>(".other");
  if (!handle || !other) throw new Error("fixture targets missing");
  const calls = { begin: 0, update: 0, drop: 0, cancel: 0, hitTest: 0 };
  const captured: Array<{ id: number; activeKind: string | null }> = [];
  handle.setPointerCapture = ((id: number) => {
    captured.push({ id, activeKind: getActiveGesture()?.kind ?? null });
  }) as typeof handle.setPointerCapture;
  handle.releasePointerCapture = (() => {}) as typeof handle.releasePointerCapture;
  const session = createDragSession<Target>({
    root,
    gestureKind: "test-drag",
    press: (event) => {
      const element = (event.target as Element | null)?.closest?.(".handle");
      return element ? { id: "t" } : null;
    },
    hitTest: (point) => {
      calls.hitTest += 1;
      return options.hitTest ? options.hitTest(point) : { id: "hit" };
    },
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
    scroll: options.scroll,
  });
  cleanups.push(() => session.destroy());
  return { root, handle, other, calls, captured, session };
}

function pointer(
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

describe("[CH-DOM] drag session and auto-scroll", () => {
  test("[CH-DOM-1] threshold, capture after claim, and one hit test per frame for 100 moves", async () => {
    const { handle, calls, captured } = setup();
    pointer(handle, "pointerdown", { x: 10, y: 10 });
    pointer(handle, "pointermove", { x: 13, y: 10 });
    assert.equal(calls.begin, 0, "3 px is under the 4 px threshold");
    assert.deepEqual(captured, [], "no capture before a drag starts");

    pointer(handle, "pointermove", { x: 20, y: 10 });
    assert.equal(calls.begin, 1);
    assert.deepEqual(captured, [{ id: 1, activeKind: "test-drag" }], "capture after the claim");

    await sleep(20);
    const hitsBefore = calls.hitTest;
    const updatesBefore = calls.update;
    for (let step = 0; step < 100; step += 1) {
      pointer(handle, "pointermove", { x: 20 + step, y: 10 });
    }
    await sleep(40);
    assert.equal(
      calls.hitTest - hitsBefore,
      1,
      `100 moves between two frames = one hit test (got ${calls.hitTest - hitsBefore})`,
    );
    assert.equal(calls.update - updatesBefore, 1, "one update for the batch of moves");
    pointer(handle, "pointerup", { x: 120, y: 10 });
    assert.equal(calls.drop, 1);
  });

  test("[CH-DOM-2] touch starts only after the long press; early movement is a scroll", async () => {
    const { handle, calls } = setup();
    pointer(handle, "pointerdown", { x: 10, y: 10, touch: true });
    pointer(handle, "pointermove", { x: 60, y: 10, touch: true });
    await sleep(450);
    assert.equal(calls.begin, 0, "a finger that moved early does not drag");

    pointer(handle, "pointerup", { x: 60, y: 10, touch: true });
    pointer(handle, "pointerdown", { x: 10, y: 10, touch: true });
    await sleep(450);
    assert.equal(calls.begin, 1);
    pointer(handle, "pointerup", { x: 10, y: 10, touch: true });
    assert.equal(calls.drop, 1);
  });

  test("[CH-DOM-3] a foreign gesture blocks the session before capture", () => {
    const { handle, calls, captured } = setup();
    foreign = claimGesture({ element: document.body, kind: "foreign" });
    pointer(handle, "pointerdown", { x: 10, y: 10 });
    pointer(handle, "pointermove", { x: 30, y: 10 });
    assert.equal(calls.begin, 0);
    assert.deepEqual(captured, [], "E23: no capture without the claim");
  });

  test("[CH-DOM-4] the click after a drag is suppressed exactly once", () => {
    const { handle, calls } = setup();
    pointer(handle, "pointerdown", { x: 10, y: 10 });
    pointer(handle, "pointermove", { x: 30, y: 10 });
    assert.equal(calls.begin, 1);
    pointer(handle, "pointerup", { x: 30, y: 10 });

    let propagated = 0;
    handle.addEventListener("click", () => {
      propagated += 1;
    });
    const first = new window.MouseEvent("click", { bubbles: true, cancelable: true });
    handle.dispatchEvent(first);
    assert.equal(first.defaultPrevented, true);
    assert.equal(propagated, 0, "stopped before the app sees it");
    const second = new window.MouseEvent("click", { bubbles: true, cancelable: true });
    handle.dispatchEvent(second);
    assert.equal(second.defaultPrevented, false, "only one click is swallowed");
    assert.equal(propagated, 1);
  });

  test("[CH-DOM-5] the interaction lock is held while dragging and restored on every exit path", () => {
    const { handle, calls } = setup();
    assert.equal(document.body.style.userSelect, "");
    pointer(handle, "pointerdown", { x: 10, y: 10 });
    pointer(handle, "pointermove", { x: 30, y: 10 });
    assert.equal(calls.begin, 1);
    assert.equal(document.body.style.userSelect, "none", "drag locks text selection");
    pointer(handle, "pointerup", { x: 30, y: 10 });
    assert.equal(document.body.style.userSelect, "", "drop restores it");

    pointer(handle, "pointerdown", { x: 10, y: 10 });
    pointer(handle, "pointermove", { x: 30, y: 10 });
    assert.equal(document.body.style.userSelect, "none");
    pointer(handle, "pointercancel", { x: 30, y: 10 });
    assert.equal(document.body.style.userSelect, "", "cancel restores it");

    pointer(handle, "pointerdown", { x: 10, y: 10 });
    pointer(handle, "pointermove", { x: 30, y: 10 });
    assert.equal(document.body.style.userSelect, "none");
    cleanups.splice(0)[0]?.();
    assert.equal(document.body.style.userSelect, "", "destroy restores it");
  });

  test("[CH-DOM-6] one frame loop drives move and edge auto-scroll together", async () => {
    const scroller = document.createElement("div");
    Object.defineProperty(scroller, "getBoundingClientRect", {
      value: () => ({ top: 0, left: 0, right: 200, bottom: 200, width: 200, height: 200 }),
    });
    const { handle, calls } = setup({ scroll: () => scroller });
    pointer(handle, "pointerdown", { x: 100, y: 10 });
    pointer(handle, "pointermove", { x: 100, y: 192 });
    await sleep(60);
    assert.ok(scroller.scrollTop > 0, `auto-scroll moved (${scroller.scrollTop})`);
    assert.ok(calls.update >= 1, "the same frames applied the drag update");
    pointer(handle, "pointerup", { x: 100, y: 192 });
    const afterDrop = scroller.scrollTop;
    await sleep(60);
    assert.equal(scroller.scrollTop, afterDrop, "the loop stops on drop");
  });

  test("[CH-DOM-7] pointercancel and window blur cancel without dropping", () => {
    const first = setup();
    pointer(first.handle, "pointerdown", { x: 10, y: 10 });
    pointer(first.handle, "pointermove", { x: 30, y: 10 });
    pointer(first.handle, "pointercancel", { x: 30, y: 10 });
    assert.equal(first.calls.cancel, 1);
    assert.equal(first.calls.drop, 0);

    const second = setup();
    pointer(second.handle, "pointerdown", { x: 10, y: 10 });
    pointer(second.handle, "pointermove", { x: 30, y: 10 });
    window.dispatchEvent(new window.Event("blur"));
    assert.equal(second.calls.cancel, 1);
    assert.equal(second.calls.drop, 0);
    assert.equal(getActiveGesture(), null);
  });

  test("[CH-DOM-8] destroy is idempotent and leaves nothing behind", () => {
    const { handle, calls, session } = setup();
    pointer(handle, "pointerdown", { x: 10, y: 10 });
    pointer(handle, "pointermove", { x: 30, y: 10 });
    assert.equal(calls.begin, 1);
    session.destroy();
    assert.equal(calls.cancel, 1);
    assert.equal(getActiveGesture(), null, "claim released");
    assert.equal(getTopLayer(), null, "temporary layer released");
    assert.doesNotThrow(() => session.destroy(), "idempotent");

    pointer(handle, "pointerdown", { x: 10, y: 10 });
    pointer(handle, "pointermove", { x: 30, y: 10 });
    assert.equal(calls.begin, 1, "listeners are removed after destroy");
  });

  test("[CH-DOM-9] Escape cancels the drag through the temporary layer", () => {
    const { handle, calls } = setup();
    pointer(handle, "pointerdown", { x: 10, y: 10 });
    pointer(handle, "pointermove", { x: 30, y: 10 });
    assert.equal(calls.begin, 1);
    assert.ok(getTopLayer());

    document.dispatchEvent(
      new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }),
    );
    assert.equal(calls.cancel, 1);
    assert.equal(calls.drop, 0);
    assert.equal(getTopLayer(), null);
  });

  test("[CH-DOM-10] auto-scroll maths is stateless and finds the scroll parent", () => {
    assert.equal(autoScrollSpeed(0), 20);
    assert.equal(autoScrollSpeed(20), 10);
    assert.equal(autoScrollSpeed(40), 0);
    assert.equal(autoScrollSpeed(-5), 20);
    const away = autoScrollStep(null, { x: 0, y: 0 });
    assert.deepEqual(away, { x: 0, y: 0 });

    const scroller = document.createElement("div");
    Object.defineProperty(scroller, "getBoundingClientRect", {
      value: () => ({ top: 0, left: 0, right: 200, bottom: 200, width: 200, height: 200 }),
    });
    assert.deepEqual(autoScrollStep(scroller, { x: 100, y: 100 }), { x: 0, y: 0 });
    const nearBottom = autoScrollStep(scroller, { x: 100, y: 195 });
    assert.ok(nearBottom.y > 0, "near the bottom scrolls down");
    const nearTop = autoScrollStep(scroller, { x: 100, y: 5 });
    assert.ok(nearTop.y < 0, "near the top scrolls up");

    const parent = document.createElement("div");
    parent.style.overflowY = "auto";
    const child = document.createElement("div");
    parent.append(child);
    document.body.append(parent);
    assert.equal(scrollParent(child), parent);
  });
});

describe("[CH-DOM] drag-session NFR rows", () => {
  test("[CH-DOM-11] NP1: no document or window listener exists without a drag", () => {
    const added: string[] = [];
    const removed: string[] = [];
    const documentAdd = document.addEventListener.bind(document);
    const documentRemove = document.removeEventListener.bind(document);
    const windowAdd = window.addEventListener.bind(window);
    const windowRemove = window.removeEventListener.bind(window);
    const spy = (target: Document | Window, add: unknown, remove: unknown, label: string) => {
      const boundAdd = add as (type: string, ...rest: unknown[]) => void;
      const boundRemove = remove as (type: string, ...rest: unknown[]) => void;
      Object.assign(target, {
        addEventListener: (type: string, ...rest: unknown[]) => {
          added.push(`${label}:${type}`);
          boundAdd(type, ...rest);
        },
        removeEventListener: (type: string, ...rest: unknown[]) => {
          removed.push(`${label}:${type}`);
          boundRemove(type, ...rest);
        },
      });
    };
    spy(document, documentAdd, documentRemove, "document");
    spy(window, windowAdd, windowRemove, "window");
    try {
      const { handle, calls } = setup();
      assert.deepEqual(added, [], "mounting a session adds no listener");
      pointer(handle, "pointerdown", { x: 10, y: 10 });
      pointer(handle, "pointermove", { x: 30, y: 10 });
      assert.equal(calls.begin, 1);
      const dragListeners = added.filter((entry) => entry !== "");
      pointer(handle, "pointerup", { x: 30, y: 10 });
      const stillAdded = dragListeners.filter((entry) => !removed.includes(entry));
      assert.deepEqual(stillAdded, [], `listeners left after drop: ${stillAdded.join(", ")}`);
    } finally {
      document.addEventListener = documentAdd;
      document.removeEventListener = documentRemove;
      window.addEventListener = windowAdd;
      window.removeEventListener = windowRemove;
    }
  });

  test("[CH-DOM-12] NP4: 1,000 drag start/cancel cycles leave no active gesture", () => {
    const { handle, calls } = setup();
    for (let cycle = 0; cycle < 1000; cycle += 1) {
      pointer(handle, "pointerdown", { x: 10, y: 10, id: (cycle % 5) + 1 });
      pointer(handle, "pointermove", { x: 30, y: 10, id: (cycle % 5) + 1 });
      pointer(handle, "pointercancel", { x: 30, y: 10, id: (cycle % 5) + 1 });
      assert.ok(getActiveGesture() === null, `cycle ${cycle} left a gesture owner`);
    }
    assert.equal(calls.begin, 1000);
    assert.equal(calls.cancel, 1000);
    assert.equal(calls.drop, 0);
  });

  const startDrag = (handle: Element, id = 1) => {
    pointer(handle, "pointerdown", { x: 10, y: 10, id });
    pointer(handle, "pointermove", { x: 30, y: 10, id });
  };

  test("[CH-DOM-13] a root removed mid-drag is released by the next pointerup anywhere", () => {
    const { root, handle, calls } = setup();
    startDrag(handle);
    assert.equal(document.body.style.userSelect, "none");
    root.remove();

    pointer(document.body, "pointerup", { x: 30, y: 10 });
    assert.equal(document.body.style.userSelect, "", "the page can select text again");
    assert.equal(calls.cancel, 1);
    assert.equal(calls.drop, 0);
    assert.equal(getActiveGesture(), null);
  });

  test("[CH-DOM-14] the lock belongs to the claim, so pruning a lost drag unlocks the page", () => {
    const lost = setup();
    startDrag(lost.handle);
    lost.root.remove();

    const next = setup();
    startDrag(next.handle, 2);
    assert.equal(next.calls.begin, 1);
    pointer(next.handle, "pointerup", { x: 30, y: 10, id: 2 });
    assert.equal(document.body.style.userSelect, "");
  });

  test("[CH-DOM-15] touchmove is blocked only while a touch drag runs", async () => {
    const blocked = () => {
      const event = new window.Event("touchmove", { bubbles: true, cancelable: true });
      document.body.dispatchEvent(event);
      return event.defaultPrevented;
    };
    const { handle, calls } = setup();
    pointer(handle, "pointerdown", { x: 10, y: 10, touch: true });
    assert.equal(blocked(), false, "a pending long press still lets the page scroll");
    await sleep(450);
    assert.equal(calls.begin, 1);
    assert.equal(blocked(), true, "the finger now moves the drag, not the page");
    pointer(handle, "pointerup", { x: 10, y: 10, touch: true });
    assert.equal(blocked(), false);

    startDrag(handle, 2);
    assert.equal(blocked(), false, "a mouse drag leaves touch scrolling alone");
  });

  test("[CH-DOM-16] a long press near an edge does not scroll until the pointer moves", async () => {
    const scroller = document.createElement("div");
    Object.defineProperty(scroller, "getBoundingClientRect", {
      value: () => ({ top: 0, left: -500, right: 500, bottom: 400 }),
    });
    let top = 100;
    Object.defineProperty(scroller, "scrollTop", {
      get: () => top,
      set: (value: number) => {
        top = value;
      },
    });
    const { handle, calls } = setup({ scroll: () => scroller });
    pointer(handle, "pointerdown", { x: 0, y: 5, touch: true });
    await sleep(500);
    assert.equal(calls.begin, 1);
    assert.equal(top, 100, "nothing moved yet");

    pointer(handle, "pointermove", { x: 0, y: 6, touch: true });
    await sleep(60);
    assert.ok(top < 100, `auto-scroll runs once the pointer moves (${top})`);
  });

  test("[CH-DOM-17] [E26] a native dragstart during a drag cancels it", () => {
    const { handle, calls } = setup();
    startDrag(handle);
    const event = new window.Event("dragstart", { bubbles: true, cancelable: true });
    handle.dispatchEvent(event);
    assert.equal(event.defaultPrevented, true, "no native drag runs inside a pointer session");
    assert.equal(calls.cancel, 1);
    assert.equal(calls.drop, 0);
    assert.equal(getActiveGesture(), null);
    assert.equal(document.body.style.userSelect, "");
  });

  test("[CH-DOM-18] [E26] a dragstart outside a drag is left alone", () => {
    const { handle, calls } = setup();
    const dragStart = () => {
      const event = new window.Event("dragstart", { bubbles: true, cancelable: true });
      handle.dispatchEvent(event);
      return event.defaultPrevented;
    };
    assert.equal(dragStart(), false, "before any press");
    pointer(handle, "pointerdown", { x: 10, y: 10 });
    assert.equal(dragStart(), false, "a press under the threshold owns nothing");
    startDrag(handle);
    pointer(handle, "pointerup", { x: 30, y: 10 });
    assert.equal(dragStart(), false, "after the drop");
    assert.equal(calls.cancel, 0);
  });
});
