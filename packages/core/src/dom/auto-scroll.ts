/**
 * Candidate A.4 `auto-scroll` — private `src/dom/` module (D35, plan 08-2 Step 4).
 *
 * Edge auto-scroll maths for any pointer drag: speed by distance, the nearest
 * scrollable ancestor, and the per-frame scroll deltas. **Stateless**: it owns
 * no loop, no listener and no timer — the drag session that owns the single
 * frame loop applies `autoScrollStep` in it (NP9). The calendar layer passes
 * the container it already resolved; datagrid will be the 2nd consumer
 * (plan 10).
 *
 * No Chrono types and no DOM access at import time.
 */

const hasFrames = typeof requestAnimationFrame === "function";

/** Schedule one frame (rAF, or a 16 ms timer where rAF is unavailable). */
export const scheduleFrame = (callback: () => void): number =>
  hasFrames ? requestAnimationFrame(callback) : (setTimeout(callback, 16) as unknown as number);

/** Cancel a frame scheduled by {@link scheduleFrame}. */
export const cancelFrame = (handle: number): void =>
  hasFrames
    ? cancelAnimationFrame(handle)
    : clearTimeout(handle as unknown as ReturnType<typeof setTimeout>);

/** `speed(d) = d >= 40 ? 0 : round(20 · (1 − d / 40))` pixels per frame. */
export function autoScrollSpeed(distance: number): number {
  const d = Math.max(0, distance);
  return d >= 40 ? 0 : Math.round(20 * (1 - d / 40));
}

/** The nearest scrollable ancestor of `element`, or `null`. */
export function scrollParent(element: Element | null): HTMLElement | null {
  let node = element?.parentElement ?? null;
  while (node) {
    const view = node.ownerDocument?.defaultView;
    const style = view ? view.getComputedStyle(node) : getComputedStyle(node);
    if (/(auto|scroll)/.test(`${style.overflowY} ${style.overflowX}`)) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}

export type ScrollDelta = { x: number; y: number };

/**
 * The scroll deltas for this pointer position, read from the container's rect.
 * The caller writes them (`scrollLeft`/`scrollTop`) in its own frame loop.
 */
export function autoScrollStep(
  container: HTMLElement | null,
  point: { x: number; y: number },
): ScrollDelta {
  if (!container) {
    return { x: 0, y: 0 };
  }
  const rect = container.getBoundingClientRect();
  const y = autoScrollSpeed(point.y - rect.top) * -1 + autoScrollSpeed(rect.bottom - point.y);
  const x = autoScrollSpeed(point.x - rect.left) * -1 + autoScrollSpeed(rect.right - point.x);
  return { x, y };
}

/** Scroll `container` one step toward `point`; returns `true` when scrolled. */
export function applyAutoScroll(container: HTMLElement, point: { x: number; y: number }): boolean {
  const delta = autoScrollStep(container, point);
  if (delta.x !== 0 || delta.y !== 0) {
    container.scrollLeft += delta.x;
    container.scrollTop += delta.y;
    return true;
  }
  return false;
}
