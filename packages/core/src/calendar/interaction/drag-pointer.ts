import { createDragSession } from "../../dom/drag-session.js";
import { hasForeignGestureHandle } from "./gesture-handle.js";
import { elementHitTest, type HitPoint, type HitTarget } from "./hit-test.js";
import type { EditKind } from "./drag-keyboard.js";

export type DragPointerHandlers = {
  /** The press landed on an event (`segmentKey`); can it start this edit? */
  canStart(kind: EditKind, segmentKey: string): boolean;
  /** The drag began on `target`. Return `false` to refuse it. */
  begin(kind: EditKind, segmentKey: string, target: HitTarget): boolean;
  update(target: HitTarget): void;
  drop(): void;
  cancel(): void;
  hitTest?: ((point: HitPoint) => HitTarget | null) | undefined;
  /** Scroll container for auto-scroll; `false` turns it off. */
  scroll?: () => HTMLElement | null | false;
};

export type DragPointer = { destroy(): void };

type PressedDrag = { kind: EditKind; key: string };

/**
 * Calendar wiring for the generic drag session (plan 08-2 Step 4): the session
 * owns the mechanics (threshold, long press, claim, capture, Escape layer,
 * frame loop, auto-scroll, interaction lock); this file only says what a drag
 * means — which event/resize handle was pressed and which edit handlers run.
 */
export function createDragPointer(root: HTMLElement, handlers: DragPointerHandlers): DragPointer {
  const hitTest = handlers.hitTest ?? elementHitTest;
  const session = createDragSession<PressedDrag, HitTarget>({
    root,
    gestureKind: "chrono-calendar-drag",
    press: (event) => {
      // E25: another owner's marked handle on the way to our root wins.
      if (hasForeignGestureHandle(event, root, "chrono")) {
        return null;
      }
      const element = (event.target as Element | null)?.closest?.("[data-chrono-event-key]");
      if (!element || !root.contains(element)) {
        return null;
      }
      const handle = (event.target as Element).closest?.("[data-chrono-resize]");
      const edge = handle?.getAttribute("data-chrono-resize");
      const kind: EditKind =
        edge === "start" ? "resize-start" : edge === "end" ? "resize-end" : "move";
      const key = element.getAttribute("data-chrono-event-key") ?? "";
      return handlers.canStart(kind, key) ? { kind, key } : null;
    },
    hitTest,
    begin: (pressed, hit) => {
      if (!hit) {
        return false;
      }
      return handlers.begin(pressed.kind, pressed.key, hit);
    },
    update: (hit) => handlers.update(hit),
    drop: handlers.drop,
    cancel: handlers.cancel,
    scroll: handlers.scroll,
  });
  return session;
}
