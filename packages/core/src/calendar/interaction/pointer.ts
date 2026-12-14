import { claimGesture, type GestureClaim } from "@zealakit/ui-engine/drag";
import { cancelFrame, scheduleFrame } from "../../dom/auto-scroll.js";
import { hasForeignGestureHandle } from "./gesture-handle.js";
import { elementHitTest, type HitPoint, type HitTarget } from "./hit-test.js";

const LONG_PRESS_MS = 400;
const TOUCH_SLOP = 8;

export type SelectionPointerHandlers = {
  start(target: HitTarget): void;
  extend(target: HitTarget): void;
  confirm(): void;
  cancel(): void;
  /** Skip a press (for example on an event that is being dragged instead). */
  ignore?: (event: PointerEvent) => boolean;
  /** Tests pass their own; the default uses `elementHitTest`. */
  hitTest?: ((point: HitPoint) => HitTarget | null) | undefined;
};

export type SelectionPointer = { destroy(): void };

/**
 * Pointer selection pipeline (plan 05 §13.2): drag-select on `[data-chrono-key]`
 * cells. Touch arms a 400 ms long press (canceled by a move past 8 px); a
 * short touch scrolls as usual (E18). Pointer moves are throttled to one per
 * animation frame.
 */
export function createSelectionPointer(
  root: HTMLElement,
  handlers: SelectionPointerHandlers,
): SelectionPointer {
  const hitTest = handlers.hitTest ?? elementHitTest;
  let selecting = false;
  let claim: GestureClaim | null = null;
  let activePointerId: number | null = null;
  let capturedElement: Element | null = null;
  let pendingPointerId: number | null = null;
  let longPressTimer: ReturnType<typeof setTimeout> | undefined;
  let frame = 0;
  let startX = 0;
  let startY = 0;
  let lastMove: PointerEvent | undefined;
  let windowListening = false;

  const listenWindow = (on: boolean): void => {
    if (on === windowListening) {
      return;
    }
    windowListening = on;
    const method = on ? "addEventListener" : "removeEventListener";
    window[method]("pointerup", onPointerUp as EventListener);
    window[method]("pointercancel", onPointerCancel as EventListener);
    window[method]("blur", onWindowBlur);
  };

  const onWindowBlur = (): void => {
    onPointerCancel();
  };

  const onLostCapture = (event: Event): void => {
    const pointerId = (event as PointerEvent).pointerId;
    if (
      selecting &&
      (activePointerId === null || pointerId === undefined || pointerId === activePointerId)
    ) {
      onPointerCancel();
    }
  };

  const clearLongPress = (): void => {
    if (longPressTimer !== undefined) {
      clearTimeout(longPressTimer);
      longPressTimer = undefined;
    }
    pendingPointerId = null;
  };

  const clearFrame = (): void => {
    if (frame !== 0) {
      cancelFrame(frame);
      frame = 0;
    }
    lastMove = undefined;
  };

  /**
   * Start a selection through the engine gesture claim (08-2 Step 2). The
   * selection has no movement threshold today, so it claims on the press
   * itself.
   *
   * E25 as decided (Q10): only marks between the pressed element and `root`
   * are read, so a marked element inside the calendar with another owner
   * blocks the press, while a marked wrapper *around* the calendar is never
   * consulted. Capture only happens after the claim is ours (E23).
   */
  const beginSelection = (
    target: HitTarget,
    pointerId: number,
    element: Element | null,
  ): boolean => {
    if (selecting || claim) {
      return false;
    }
    const held = claimGesture({
      element: root,
      kind: "chrono-calendar-selection",
      pointerId,
      cancel: () => {
        claim = null; // the engine already dropped it
        onPointerCancel();
      },
    });
    if (!held) {
      return false;
    }
    claim = held;
    activePointerId = pointerId;
    capturedElement = element;
    capturedElement?.addEventListener("lostpointercapture", onLostCapture);
    try {
      element?.setPointerCapture?.(pointerId);
    } catch {
      // setPointerCapture throws for inactive pointers.
    }
    listenWindow(true);
    selecting = true;
    handlers.start(target);
    return true;
  };

  const endSelection = (): void => {
    clearFrame();
    listenWindow(false);
    if (capturedElement) {
      capturedElement.removeEventListener("lostpointercapture", onLostCapture);
    }
    if (capturedElement && activePointerId !== null) {
      try {
        capturedElement.releasePointerCapture?.(activePointerId);
      } catch {
        // The pointer may already be gone.
      }
    }
    capturedElement = null;
    activePointerId = null;
    claim?.release();
    claim = null;
  };

  const onPointerDown = (event: PointerEvent): void => {
    if (event.button !== 0 || handlers.ignore?.(event)) {
      return; // primary button only: a context-menu click never selects
    }
    if (selecting || longPressTimer !== undefined) {
      return;
    }
    // E25: another owner's marked handle on the way to our root wins.
    if (hasForeignGestureHandle(event, root, "chrono")) {
      return;
    }
    const target = hitTest({ x: event.clientX, y: event.clientY });
    if (!target) {
      return;
    }
    if (event.pointerType === "touch") {
      startX = event.clientX;
      startY = event.clientY;
      clearLongPress();
      pendingPointerId = event.pointerId;
      listenWindow(true);
      longPressTimer = setTimeout(() => {
        longPressTimer = undefined;
        pendingPointerId = null;
        if (!beginSelection(target, event.pointerId, event.target as Element | null)) {
          listenWindow(false);
        }
      }, LONG_PRESS_MS);
      return;
    }
    beginSelection(target, event.pointerId, event.target as Element | null);
  };

  const onPointerMove = (event: PointerEvent): void => {
    if (longPressTimer !== undefined) {
      if (pendingPointerId !== null && event.pointerId !== pendingPointerId) {
        return;
      }
      if (
        Math.abs(event.clientX - startX) > TOUCH_SLOP ||
        Math.abs(event.clientY - startY) > TOUCH_SLOP
      ) {
        clearLongPress();
        listenWindow(false);
      }
      return;
    }
    if (!selecting || (activePointerId !== null && event.pointerId !== activePointerId)) {
      return;
    }
    lastMove = event;
    if (frame !== 0) {
      return;
    }
    frame = scheduleFrame(() => {
      frame = 0;
      if (!selecting) {
        lastMove = undefined;
        return;
      }
      const move = lastMove;
      lastMove = undefined;
      if (!move) {
        return;
      }
      const target = hitTest({ x: move.clientX, y: move.clientY });
      if (target) {
        handlers.extend(target);
      }
    });
  };

  const onPointerUp = (event?: PointerEvent): void => {
    if (longPressTimer !== undefined) {
      if (event && pendingPointerId !== null && event.pointerId !== pendingPointerId) {
        return;
      }
      clearLongPress();
      listenWindow(false);
      return;
    }
    if (!selecting) {
      return;
    }
    if (event && activePointerId !== null && event.pointerId !== activePointerId) {
      return;
    }
    selecting = false;
    endSelection();
    handlers.confirm();
  };

  const onPointerCancel = (event?: PointerEvent): void => {
    if (longPressTimer !== undefined) {
      if (event && pendingPointerId !== null && event.pointerId !== pendingPointerId) {
        return;
      }
      clearLongPress();
      if (!selecting) {
        listenWindow(false);
      }
    }
    if (!selecting) {
      return;
    }
    if (event && activePointerId !== null && event.pointerId !== activePointerId) {
      return;
    }
    selecting = false;
    endSelection();
    handlers.cancel();
  };

  /** E26: a native drag cannot run inside a pointer session. */
  const onDragStart = (event: Event): void => {
    if (selecting) {
      event.preventDefault();
      onPointerCancel();
    }
  };

  root.addEventListener("dragstart", onDragStart);
  root.addEventListener("pointerdown", onPointerDown);
  root.addEventListener("pointermove", onPointerMove);
  root.addEventListener("pointerup", onPointerUp);
  root.addEventListener("pointercancel", onPointerCancel);

  return {
    destroy() {
      root.removeEventListener("dragstart", onDragStart);
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerup", onPointerUp);
      root.removeEventListener("pointercancel", onPointerCancel);
      selecting = false;
      clearLongPress();
      endSelection();
    },
  };
}
