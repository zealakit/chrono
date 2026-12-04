/**
 * A minute-aligned ticker (plan 05 E19). A `setTimeout` chain, no DOM. The
 * controller starts it only when the app does not inject `now`.
 */
export type Ticker = {
  start(nowMs: number): void;
  stop(): void;
  /** Whether the ticker is currently scheduled. */
  running(): boolean;
};

export function createTicker(callback: (nowMs: number) => void): Ticker {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let stopped = true;

  const tick = (): void => {
    timer = undefined;
    if (stopped) {
      return;
    }
    const now = Date.now();
    callback(now);
    if (stopped || timer !== undefined) {
      return;
    }
    // Re-align to the next minute boundary so timer latency never accumulates.
    timer = setTimeout(tick, 60_000 - (now % 60_000));
  };

  return {
    start(nowMs) {
      if (!stopped) {
        return;
      }
      stopped = false;
      const next = Math.ceil(nowMs / 60_000) * 60_000;
      timer = setTimeout(tick, Math.max(0, next - nowMs));
    },
    stop() {
      stopped = true;
      if (timer !== undefined) {
        clearTimeout(timer);
        timer = undefined;
      }
    },
    running() {
      return !stopped;
    },
  };
}
