/**
 * Calendar focus helpers — **calendar rule, not an engine candidate** (X16, spec §7).
 *
 * The engine's `createRovingFocus` manages a one-dimensional list: it owns one
 * `keydown` + one `focusin` listener on a container, keeps its own active index,
 * and applies `tabindex` to items it is handed. Chrono's grid cannot use it:
 *
 * - the cells are keyed by data (`data-chrono-key`, ISO dates; outside-month cells
 *   are skipped), not by a list order;
 * - movement is two-dimensional and calendar-specific (week, month, PageUp/PageDown,
 *   year) and comes from the pure `grid-navigation.ts` rules, driven by the
 *   controller state — not from arrow-key listeners per container;
 * - the tabindex for every cell is rendered from controller state
 *   (`tabindex: focused ? 0 : -1`), and the adapters only synchronise focus and the
 *   DOM attribute after a render. Registering an engine listener as well would
 *   duplicate the keydown ownership and break NP1.
 *
 * The helpers below are the DOM half of that model: data-keyed focus and tabindex
 * sync, plus direct part focus for input segments. They stay in Core.
 */
import { toIsoString } from "../values/iso.js";
import type { PlainDate } from "../values/types.js";

type DateKey = PlainDate | string;

const keyOf = (value: DateKey): string => (typeof value === "string" ? value : toIsoString(value));

const escapeAttribute = (key: string): string =>
  typeof CSS !== "undefined" && typeof CSS.escape === "function"
    ? CSS.escape(key)
    : // oxlint-disable-next-line eslint/no-control-regex -- escape ASCII control characters in CSS attribute selectors
      key.replace(/["\\\0\x01-\x1f\x7f]/g, (ch) => {
        if (ch === "\0") return "\uFFFD";
        const code = ch.charCodeAt(0);
        return code < 0x20 || code === 0x7f ? `\\${code.toString(16)} ` : `\\${ch}`;
      });

function findCell(container: ParentNode, key: string): HTMLElement | null {
  const selector = `[data-chrono-key="${escapeAttribute(key)}"]`;
  return (
    container.querySelector<HTMLElement>(`${selector}:not([data-outside-month])`) ??
    container.querySelector<HTMLElement>(selector)
  );
}

/**
 * Move DOM focus to the cell carrying `data-chrono-key`. Call it from
 * lifecycle code only (an effect), never during render. Returns `false` when
 * the cell is not rendered.
 */
export function focusDateCell(container: ParentNode, date: DateKey): boolean {
  const cell = findCell(container, keyOf(date));
  if (!cell) {
    return false;
  }
  cell.focus();
  return true;
}

/** Roving tabindex: only the focused cell is a tab stop. */
export function syncRovingTabIndex(container: ParentNode, focused: DateKey): void {
  const key = keyOf(focused);
  const target = findCell(container, key);
  for (const cell of container.querySelectorAll<HTMLElement>("[data-chrono-key]")) {
    cell.tabIndex = cell === target ? 0 : -1;
  }
}

/** Move DOM focus to the input segment carrying `data-chrono-part` (plan 06 A10). */
export function focusPart(container: ParentNode, part: string): boolean {
  const element = container.querySelector<HTMLElement>(
    `[data-chrono-part="${escapeAttribute(part)}"]`,
  );
  if (!element) {
    return false;
  }
  element.focus();
  return true;
}

/**
 * Keep an option inside its scrolling listbox (plan 07 T15, R7). DOM behavior, not
 * styling; never throws where `scrollIntoView` or its options form is missing.
 */
export function scrollOptionIntoView(element: Element | null): void {
  if (!element || typeof element.scrollIntoView !== "function") {
    return;
  }
  try {
    element.scrollIntoView({ block: "nearest" });
  } catch {
    element.scrollIntoView();
  }
}
