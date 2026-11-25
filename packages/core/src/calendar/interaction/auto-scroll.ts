/**
 * Public edge auto-scroll helper (calendar API). The generic maths and the
 * scrollable-ancestor lookup live in the private `src/dom/auto-scroll.ts`
 * (plan 08-2 Step 4); this module keeps the published `createAutoScroll`
 * behaviour and its own loop for backwards compatibility. The calendar's own
 * drag uses the drag session's single frame loop instead (NP9).
 */
import {
  autoScrollSpeed as genericSpeed,
  autoScrollStep,
  cancelFrame,
  scheduleFrame,
} from "../../dom/auto-scroll.js";

/** `speed(d) = d >= 40 ? 0 : round(20 · (1 − d / 40))` pixels per frame. */
export const autoScrollSpeed = genericSpeed;

export type AutoScroll = {
  /** Start the loop for the pointer position; call again to move the point. */
  update(point: { x: number; y: number }): void;
  stop(): void;
};

/** A rAF loop that scrolls `getContainer()` toward the pointer; stops when asked. */
export function createAutoScroll(getContainer: () => HTMLElement | null): AutoScroll {
  let point: { x: number; y: number } | null = null;
  let handle = 0;

  const tick = (): void => {
    handle = 0;
    const container = getContainer();
    if (!point || !container) {
      return;
    }
    const delta = autoScrollStep(container, point);
    if (delta.x !== 0 || delta.y !== 0) {
      container.scrollLeft += delta.x;
      container.scrollTop += delta.y;
    }
    handle = scheduleFrame(tick);
  };

  return {
    update(next) {
      point = next;
      if (handle === 0) handle = scheduleFrame(tick);
    },
    stop() {
      point = null;
      if (handle !== 0) {
        cancelFrame(handle);
        handle = 0;
      }
    },
  };
}
