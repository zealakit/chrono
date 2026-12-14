/**
 * Candidate A.4 `drag-session` — private `src/dom/` module (D35, plan 08-2 Step 4).
 *
 * The generic pointer-drag mechanics: primary button only, a pixel threshold for
 * mouse, a long press for touch, pointer capture **after** the engine gesture
 * claim (E23), the engine gesture claim itself (§13.2), a temporary engine layer
 * so Escape cancels the drag before any popover below it (§4, Step 3), one frame
 * loop shared by move and edge auto-scroll (NP9), click suppression after a
 * drag, the engine cursor/user-select interaction lock (§13.7), and idempotent
 * cleanup.
 *
 * Calendar rules (what a drag means, snapping, proposals) stay in
 * `calendar/interaction/drag-pointer.ts`; datagrid is the 2nd consumer
 * (plan 10). No Chrono types are imported here: the calendar passes callbacks.
 *
 * The app or component must set `touch-action: none` on the drag handle before
 * `pointerdown`: pointer events only report a touch drag while the browser does
 * not scroll, so the component owns that CSS expectation. As a fallback,
 * `touchmove` is prevented while a touch drag runs. No styles are injected.
 */
import { createLayer, type LayerHandle } from "@zealakit/ui-engine";
import {
  acquireInteractionLock,
  claimGesture,
  type GestureClaim,
  type InteractionLock,
} from "@zealakit/ui-engine/drag";
import { applyAutoScroll, cancelFrame, scheduleFrame, scrollParent } from "./auto-scroll.js";

/** A pointer position in client coordinates. */
export type DragPoint = { x: number; y: number };

/** Mouse movement that starts a drag. */
const THRESHOLD = 4;
/** Touch movement that turns a pending long press into a scroll. */
const TOUCH_SLOP = 8;
/** Touch long-press delay. */
const LONG_PRESS_MS = 400;

export type DragSessionOptions<TPress, THit = TPress> = {
  root: HTMLElement;
  /** Free-form gesture kind, e.g. `"chrono-calendar-drag"`. */
  gestureKind: string;
  /** Candidate for a press; return `null` to ignore it (not draggable). */
  press: (event: PointerEvent) => TPress | null;
  /** Whether a pointer position hits a drag target (used by begin and move). */
  hitTest: (point: DragPoint) => THit | null;
  /** Start the drag; return `false` to refuse it (the claim is released). */
  begin: (pressed: TPress, hit: THit | null, point: DragPoint) => boolean;
  update: (hit: THit) => void;
  drop: () => void;
  cancel: () => void;
  /** Scroll container for auto-scroll; `false` turns it off. */
  scroll?: (() => HTMLElement | null | false) | undefined;
};

export type DragSession = { destroy(): void };

export function createDragSession<TPress, THit = TPress>(
  options: DragSessionOptions<TPress, THit>,
): DragSession {
  const {
    root,
    gestureKind,
    press,
    hitTest,
    begin: beginDrag,
    update,
    drop,
    cancel,
    scroll,
  } = options;

  let pressed: {
    target: TPress;
    x: number;
    y: number;
    id: number;
    touch: boolean;
    element: Element;
  } | null = null;
  let dragging = false;
  let longPress: ReturnType<typeof setTimeout> | undefined;
  let pendingFrame = 0;
  let lastPoint: DragPoint | undefined;
  let pendingMove: DragPoint | undefined;
  let claim: GestureClaim | null = null;
  let layer: LayerHandle | null = null;
  let lock: InteractionLock | null = null;
  let swallowClick = false;
  let swallowClickTimer: ReturnType<typeof setTimeout> | undefined;
  let cachedScrollContainer: HTMLElement | null = null;
  let pressListening = false;
  let dragListening = false;

  const clearSwallowClick = (): void => {
    swallowClick = false;
    if (swallowClickTimer !== undefined) {
      clearTimeout(swallowClickTimer);
      swallowClickTimer = undefined;
    }
  };

  const finish = (): void => {
    clearTimeout(longPress);
    longPress = undefined;
    cancelFrame(pendingFrame);
    pendingFrame = 0;
    listenDrag(false);
    listenPress(false);
    if (pressed) {
      pressed.element.removeEventListener("lostpointercapture", onLostCapture);
      try {
        pressed.element.releasePointerCapture?.(pressed.id);
      } catch {
        // The pointer may already be gone.
      }
    }
    lock?.release();
    lock = null;
    layer?.release();
    layer = null;
    claim?.release();
    claim = null;
    pressed = null;
    dragging = false;
    lastPoint = undefined;
    pendingMove = undefined;
    cachedScrollContainer = null;
  };

  const frameTick = (): void => {
    pendingFrame = 0;
    if (!dragging) {
      return;
    }
    if (pendingMove) {
      const hit = hitTest(pendingMove);
      pendingMove = undefined;
      if (hit) {
        update(hit);
      }
    }
    // No auto-scroll until the pointer has moved: a long press near an edge waits.
    let didScroll = false;
    if (lastPoint && cachedScrollContainer) {
      didScroll = applyAutoScroll(cachedScrollContainer, lastPoint);
    }
    if (didScroll || pendingMove !== undefined) {
      pendingFrame = scheduleFrame(frameTick);
    }
  };

  const abort = (): void => {
    const wasDragging = dragging;
    finish();
    if (wasDragging) {
      cancel();
    }
  };

  const begin = (): boolean => {
    if (!pressed || dragging) {
      return false;
    }
    // §13.2: the first claimant wins; a null claim means another part of the
    // page owns the gesture, so we neither capture nor start.
    claim = claimGesture({
      element: root,
      kind: gestureKind,
      pointerId: pressed.id,
      cancel: abort,
    });
    if (!claim) {
      return false;
    }
    // E23: capture only after the claim is ours.
    pressed.element.addEventListener("lostpointercapture", onLostCapture);
    try {
      pressed.element.setPointerCapture?.(pressed.id);
    } catch {
      // setPointerCapture throws for inactive pointers.
    }
    const point = { x: pressed.x, y: pressed.y };
    let started: boolean;
    try {
      const hit = hitTest(point);
      started = beginDrag(pressed.target, hit, point);
    } catch (error) {
      finish();
      throw error;
    }
    if (!started) {
      return false; // every caller then calls `finish()`, which releases the claim
    }
    dragging = true;
    const configured = scroll?.();
    cachedScrollContainer = configured === false ? null : (configured ?? scrollParent(root));
    // §4 recipe: a drag is a temporary layer. Escape cancels the drag before
    // any popover under it closes; outside presses never end a drag (E6).
    layer = createLayer({
      element: root,
      dismiss: { escapeKey: true, outsidePress: false },
      onDismiss: abort,
    });
    listenDrag(true);
    // §13.7: owned by the claim, so cancelling or pruning it unlocks the page.
    lock = acquireInteractionLock({ gestureId: claim.id });
    return true;
  };

  function onLostCapture(event: Event): void {
    const pointerId = (event as PointerEvent).pointerId;
    if (pressed && (pointerId === undefined || pointerId === pressed.id)) {
      abort();
    }
  }

  function onTouchMove(event: Event): void {
    event.preventDefault();
  }

  /** E26: a native drag cannot run inside a pointer session. */
  function onDragStart(event: Event): void {
    event.preventDefault();
    abort();
  }

  const onWindowUp = (event: PointerEvent): void => {
    if (!root.isConnected) {
      onCancel(event);
      return;
    }
    onUp(event);
  };

  /** Listeners active from pointerdown through release (covers pre-threshold & external releases). */
  function listenPress(on: boolean): void {
    if (on === pressListening) {
      return;
    }
    pressListening = on;
    const method = on ? "addEventListener" : "removeEventListener";
    window[method]("pointerup", onWindowUp as EventListener);
    window[method]("pointercancel", onCancel as EventListener);
    window[method]("blur", abort);
  }

  /** Listeners that exist only while a drag runs. */
  function listenDrag(on: boolean): void {
    if (on === dragListening) {
      return;
    }
    dragListening = on;
    const method = on ? "addEventListener" : "removeEventListener";
    root[method]("dragstart", onDragStart);
    if (pressed?.touch) {
      document[method]("touchmove", onTouchMove, { passive: false });
    }
  }

  const onDown = (event: PointerEvent): void => {
    clearSwallowClick();
    if (event.button !== 0 || pressed) {
      return;
    }
    const target = press(event);
    if (target === null) {
      return;
    }
    pressed = {
      target,
      x: event.clientX,
      y: event.clientY,
      id: event.pointerId,
      touch: event.pointerType === "touch",
      element: event.target as Element,
    };
    listenPress(true);
    if (pressed.touch) {
      longPress = setTimeout(() => {
        longPress = undefined;
        if (!begin()) {
          finish();
        }
      }, LONG_PRESS_MS);
    }
  };

  const onMove = (event: PointerEvent): void => {
    if (!pressed || event.pointerId !== pressed.id) {
      return;
    }
    if (!dragging) {
      const slop = pressed.touch ? TOUCH_SLOP : THRESHOLD;
      const far =
        Math.abs(event.clientX - pressed.x) > slop || Math.abs(event.clientY - pressed.y) > slop;
      if (pressed.touch) {
        if (far && longPress !== undefined) {
          finish(); // the finger scrolled: no drag
        }
        return;
      }
      if (!far) {
        return;
      }
      if (!begin()) {
        finish();
        return;
      }
    }
    // NP9: pointermove only stores the latest event; the frame loop applies it.
    lastPoint = { x: event.clientX, y: event.clientY };
    pendingMove = lastPoint;
    if (pendingFrame === 0) {
      pendingFrame = scheduleFrame(frameTick);
    }
  };

  const onUp = (event: PointerEvent): void => {
    if (!pressed || event.pointerId !== pressed.id) {
      return;
    }
    const wasDragging = dragging;
    finish();
    if (wasDragging) {
      clearSwallowClick();
      swallowClick = true;
      swallowClickTimer = setTimeout(() => {
        swallowClick = false;
        swallowClickTimer = undefined;
      }, 0);
      drop();
    }
  };

  const onCancel = (event: PointerEvent): void => {
    if (!pressed || event.pointerId !== pressed.id) {
      return;
    }
    const wasDragging = dragging;
    finish();
    if (wasDragging) {
      cancel();
    }
  };

  /** The click after a real drag must not select or activate the target. */
  const onClick = (event: Event): void => {
    if (swallowClick) {
      clearSwallowClick();
      event.stopPropagation();
      event.preventDefault();
    }
  };

  root.addEventListener("pointerdown", onDown);
  root.addEventListener("pointermove", onMove);
  root.addEventListener("pointerup", onUp);
  root.addEventListener("pointercancel", onCancel);
  root.addEventListener("click", onClick, true);

  return {
    destroy() {
      const wasDragging = dragging;
      clearSwallowClick();
      finish();
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onCancel);
      root.removeEventListener("click", onClick, true);
      if (wasDragging) {
        cancel();
      }
    },
  };
}
