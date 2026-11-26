/**
 * Frame-cost spy helper (00-foundation-3 §4, NP9/NP3).
 *
 * Counts the layout reads a piece of code performs: `getBoundingClientRect`,
 * `getComputedStyle` and the `offsetWidth`/`offsetHeight` getters. Use it around
 * a `pointermove` batch to prove the handler stores the event and does the reads
 * once per frame instead.
 *
 * The pointer-gesture tests that use it live next to the code
 * (`packages/core/tests/dom-drag-session.test.ts`, `[CH-DOM-1]`: 100 moves → one
 * hit test and one update). This helper is the Step-1b scaffold for plan 10's
 * second consumer.
 */
export type LayoutReads = {
  /** Live counts; read after the batch and before `restore()`. */
  readonly rect: number;
  readonly computedStyle: number;
  readonly offset: number;
  restore(): void;
};

/** Spy on layout reads for the duration of `run`, restoring in `finally`. */
export function countLayoutReads(run: () => void): LayoutReads {
  const originalRect = Element.prototype.getBoundingClientRect;
  const originalComputed = globalThis.getComputedStyle;
  let rect = 0;
  let computedStyle = 0;
  let offset = 0;

  Element.prototype.getBoundingClientRect = function (this: Element) {
    rect += 1;
    return originalRect.call(this);
  };
  (globalThis as unknown as Record<string, unknown>).getComputedStyle = (
    ...args: Parameters<typeof getComputedStyle>
  ) => {
    computedStyle += 1;
    return originalComputed(...args);
  };
  // happy-dom implements offsetWidth/Height as prototype getters.
  const descriptors = Object.getOwnPropertyDescriptors(HTMLElement.prototype);
  for (const name of ["offsetWidth", "offsetHeight"] as const) {
    const descriptor = descriptors[name];
    if (descriptor?.get) {
      Object.defineProperty(HTMLElement.prototype, name, {
        configurable: true,
        get(this: HTMLElement) {
          offset += 1;
          return descriptor.get?.call(this);
        },
      });
    }
  }

  try {
    run();
  } finally {
    Element.prototype.getBoundingClientRect = originalRect;
    (globalThis as unknown as Record<string, unknown>).getComputedStyle = originalComputed;
    for (const name of ["offsetWidth", "offsetHeight"] as const) {
      const descriptor = descriptors[name];
      if (descriptor?.get) Object.defineProperty(HTMLElement.prototype, name, descriptor);
    }
  }

  return {
    get rect() {
      return rect;
    },
    get computedStyle() {
      return computedStyle;
    },
    get offset() {
      return offset;
    },
    restore() {
      // Restored in the `finally` above; kept for a partial-batch assertion API.
    },
  };
}
