import { initDateElements } from "@zealakit/chrono-vanilla/date";
import { initDateTimeElements } from "@zealakit/chrono-vanilla/datetime";
import { initTimeElements } from "@zealakit/chrono-vanilla/time";
import { createId } from "@zealakit/ui-engine";
import { type Placement } from "@zealakit/ui-engine/position";
import { createFloating } from "@zealakit/ui-engine/floating";
import { withoutUndefined } from "./without-undefined.js";

/** Why a picker opened or closed (plan 14 P9, P11, P13). */
export type PickerOpenChangeReason =
  | "trigger"
  | "input-key"
  | "outside-press"
  | "escape"
  | "commit";

export type PickerKind =
  | "date"
  | "date-range"
  | "time"
  | "time-range"
  | "datetime"
  | "datetime-range";

const LABELS: Record<PickerKind, string> = {
  date: "Choose date",
  "date-range": "Choose dates",
  time: "Choose time",
  "time-range": "Choose times",
  datetime: "Choose date and time",
  "datetime-range": "Choose dates and times",
};

const INIT: Record<PickerKind, (root: ParentNode) => () => void> = {
  date: initDateElements,
  "date-range": initDateElements,
  time: initTimeElements,
  "time-range": initTimeElements,
  datetime: initDateTimeElements,
  "datetime-range": initDateTimeElements,
};

/** The Chrono input roots a picker host may contain (plan 14 P8). */
const FIELD_SELECTOR = [
  "[data-chrono-date-input]",
  "[data-chrono-date-range-input]",
  "[data-chrono-time-input]",
  "[data-chrono-time-range-input]",
  "[data-chrono-datetime-input]",
  "[data-chrono-datetime-range-input]",
].join(",");

/** The picker-owned controller (08-4 signed-off type: no Overlay controller). */
export type VanillaPickerController = {
  readonly isOpen: boolean;
  open(): void;
  close(): void;
};

export type PickerOptions = {
  /** Preferred side/alignment, from the engine's `Placement`. */
  placement?: Placement;
  offset?: number;
  alignOffset?: number;
  portal?: Element | null;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean, reason: PickerOpenChangeReason) => void;
  /** Fires when a choice is complete (the popup closes right after). */
  onValueCommit?: (event: CustomEvent<{ value: unknown }>) => void;
  /** Override the popup's accessible name. */
  label?: string;
};

export type VanillaPicker = {
  readonly isOpen: boolean;
  readonly controller: VanillaPickerController;
  open(): void;
  close(): void;
  destroy(): void;
};

/**
 * One picker over markup you own (plan 14 P14): a host holding a Chrono input
 * (`data-chrono-*-input`), a `[data-trigger]` button and a hidden `[data-content]`
 * with a Chrono panel inside. The field and the panel share one value
 * (`data-chrono-for` is set for you when the panel has none). The engine's
 * `createFloating` supplies layering, positioning and dismissal; the picker owns
 * showing/hiding the panel, its ARIA and the focus return.
 */
export function createPicker(
  kind: PickerKind,
  host: HTMLElement,
  options: PickerOptions = {},
): VanillaPicker {
  const field = host.querySelector<HTMLElement>(FIELD_SELECTOR);
  const trigger = host.querySelector<HTMLElement>("[data-trigger]");
  const content = host.querySelector<HTMLElement>("[data-content]");
  if (!field || !trigger || !content) {
    throw new Error(
      "[chrono-picker-vanilla] A picker needs a Chrono input, a [data-trigger] and a [data-content].",
    );
  }
  const label = options.label ?? LABELS[kind];
  if (!field.id) {
    field.id = createId("chrono-picker");
  }
  for (const panel of content.querySelectorAll<HTMLElement>(
    "[data-chrono-date-panel], [data-chrono-date-range-panel], [data-chrono-time-panel], [data-chrono-time-range-panel], [data-chrono-datetime-panel], [data-chrono-datetime-range-panel]",
  )) {
    if (!panel.hasAttribute("data-chrono-for")) {
      panel.setAttribute("data-chrono-for", field.id);
    }
  }
  const stopChrono = INIT[kind](host);

  trigger.setAttribute("aria-haspopup", "dialog");
  if (!trigger.hasAttribute("aria-label") && !trigger.textContent?.trim()) {
    trigger.setAttribute("aria-label", label);
  }
  content.setAttribute("role", "dialog");
  if (!content.hasAttribute("aria-label")) content.setAttribute("aria-label", label);

  if (!content.id) content.id = createId("picker");
  if (!trigger.id) trigger.id = `${content.id}-trigger`;
  trigger.setAttribute("data-state", "closed");
  trigger.setAttribute("aria-expanded", "false");
  content.setAttribute("data-state", "closed");
  content.setAttribute("data-closed", "");
  content.style.position = "absolute";
  content.style.visibility = "hidden";

  const syncPlacement = (): void => {
    const side = content.dataset["side"];
    const align = content.dataset["align"];
    if (!side) return;
    content.dataset["placement"] =
      align === undefined || align === "center" ? side : `${side}-${align}`;
  };

  let reason: PickerOpenChangeReason = "trigger";
  let opener: HTMLElement | null = null;
  let pending: PickerOpenChangeReason | null = null;
  let open = false;

  const show = (): void => {
    open = true;
    content.hidden = false;
    content.dataset["state"] = "open";
    content.dataset["open"] = "";
    delete content.dataset["closed"];
    content.style.visibility = "visible";
    trigger.setAttribute("data-state", "open");
    trigger.setAttribute("aria-expanded", "true");
    trigger.setAttribute("aria-controls", content.id);
    syncPlacement();
  };
  const setClosedState = (): void => {
    open = false;
    content.dataset["state"] = "closed";
    delete content.dataset["open"];
    content.dataset["closed"] = "";
    trigger.setAttribute("data-state", "closed");
    trigger.setAttribute("aria-expanded", "false");
    trigger.removeAttribute("aria-controls");
  };
  const finishHide = (): void => {
    content.hidden = true;
    content.style.visibility = "hidden";
  };

  let destroyed = false;
  const floating = createFloating(
    withoutUndefined({
      anchor: trigger,
      floating: content,
      placement: options.placement ?? ("bottom-start" as Placement),
      offset: withoutUndefined({
        mainAxis: options.offset,
        alignmentAxis: options.alignOffset,
      }) as { mainAxis?: number; alignmentAxis?: number },
      // The field is outside the trigger but inside the picker (plan 14 O1).
      inside: [field],
      portal: options.portal ?? null,
      strategy: "absolute" as const,
      dismiss: { escapeKey: true, outsidePress: true },
      trapFocus: false,
      restoreFocus: false,
      onOpenChange: (
        next: boolean,
        engineReason?:
          | "escape-key"
          | "outside-press"
          | "focus-outside"
          | "parent-dismissed"
          | "programmatic",
      ) => {
        if (next) {
          if (destroyed) return;
          show();
          if (reason !== "input-key") reason = "trigger";
          const rootNode = host.getRootNode();
          const active =
            rootNode && "activeElement" in rootNode
              ? (rootNode as Document | ShadowRoot).activeElement
              : document.activeElement;
          opener = reason === "input-key" && active instanceof HTMLElement ? active : trigger;
          queueMicrotask(() => {
            if (destroyed || !open) return;
            content.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
          });
          options.onOpenChange?.(true, reason);
          reason = "trigger";
          return;
        }
        if (destroyed) return;
        const mapped: PickerOpenChangeReason =
          pending ??
          (engineReason === "outside-press"
            ? "outside-press"
            : engineReason === "escape-key" || engineReason === "programmatic"
              ? "escape"
              : "trigger");
        pending = null;
        setClosedState();
        options.onOpenChange?.(false, mapped);
        // The app may have reopened the picker inside that callback.
        if (open) return;
        if (mapped === "commit" || mapped === "escape") {
          const target = opener ?? trigger;
          queueMicrotask(() => {
            if (!destroyed && !open && target.isConnected) target.focus();
          });
        }
        // `close()` returns the pending exit: hide after it, unless reopened meanwhile.
        void floating.close().then(() => {
          if (!destroyed && !open) finishHide();
        });
      },
    }),
  );

  const closeWith = (why: PickerOpenChangeReason): void => {
    if (!open) return;
    pending = why;
    void floating.close();
  };
  const openWith = (why: PickerOpenChangeReason): void => {
    if (open) return;
    reason = why;
    floating.open();
  };

  const onTriggerClick = (): void => {
    if (open) closeWith("trigger");
    else openWith("trigger");
  };
  trigger.addEventListener("click", onTriggerClick);

  if (options.defaultOpen) openWith("trigger");

  const onFieldKey = (event: Event): void => {
    const key = event as KeyboardEvent;
    if (key.defaultPrevented) return;
    // E2: Escape during an IME composition is not an Escape.
    if (key.isComposing || key.keyCode === 229) return;
    if (key.altKey && key.key === "ArrowDown") {
      key.preventDefault();
      reason = "input-key";
      openWith("input-key");
    } else if (key.key === "Escape" && open) {
      key.preventDefault();
      closeWith("escape");
    }
  };
  const onContentKey = (event: Event): void => {
    // The panel consumes Escape while a range preview is active (P13).
    const key = event as KeyboardEvent;
    // E2: Escape during an IME composition is not an Escape.
    if (key.isComposing || key.keyCode === 229) return;
    if (key.key === "Escape" && !key.defaultPrevented) {
      key.preventDefault();
      closeWith("escape");
    }
  };
  const onCommit = (event: Event): void => {
    // Only a pick in the popup closes it; a typed value committed in the field does not.
    if (!content.contains(event.target as Node)) return;
    options.onValueCommit?.(event as CustomEvent<{ value: unknown }>);
    closeWith("commit");
  };
  field.addEventListener("keydown", onFieldKey);
  content.addEventListener("keydown", onContentKey);
  content.addEventListener("chrono:valuecommit", onCommit);

  return {
    get isOpen() {
      return open;
    },
    controller: {
      get isOpen() {
        return open;
      },
      open: () => openWith("trigger"),
      close: () => closeWith("trigger"),
    },
    open: () => openWith("trigger"),
    close: () => closeWith("trigger"),
    destroy() {
      destroyed = true;
      field.removeEventListener("keydown", onFieldKey);
      content.removeEventListener("keydown", onContentKey);
      content.removeEventListener("chrono:valuecommit", onCommit);
      trigger.removeEventListener("click", onTriggerClick);
      floating.destroy();
      stopChrono();
    },
  };
}

export const createDatePicker = (host: HTMLElement, options?: PickerOptions) =>
  createPicker("date", host, options);
export const createDateRangePicker = (host: HTMLElement, options?: PickerOptions) =>
  createPicker("date-range", host, options);
export const createTimePicker = (host: HTMLElement, options?: PickerOptions) =>
  createPicker("time", host, options);
export const createTimeRangePicker = (host: HTMLElement, options?: PickerOptions) =>
  createPicker("time-range", host, options);
export const createDateTimePicker = (host: HTMLElement, options?: PickerOptions) =>
  createPicker("datetime", host, options);
export const createDateTimeRangePicker = (host: HTMLElement, options?: PickerOptions) =>
  createPicker("datetime-range", host, options);

const KINDS = new Set<string>(Object.keys(LABELS));

/**
 * Declarative init (plan 14 P14): turns every `[data-chrono-picker="date|date-range|time|
 * time-range|datetime|datetime-range"]` host under `root` into a picker. Options come from
 * `data-placement`, `data-offset`, `data-align-offset` and `data-portal` (`inline` or a selector).
 * Returns a cleanup function.
 */
export function initPickers(root: ParentNode = document): () => void {
  const pickers: VanillaPicker[] = [];
  for (const host of root.querySelectorAll<HTMLElement>("[data-chrono-picker]")) {
    const kind = host.getAttribute("data-chrono-picker") ?? "";
    if (!KINDS.has(kind)) continue;
    const portal = host.getAttribute("data-portal");
    const number = (name: string): number | undefined => {
      const value = host.getAttribute(name);
      return value === null || value === "" ? undefined : Number(value);
    };
    let portalTarget: Element | null | undefined;
    if (portal !== null && portal !== "inline") {
      try {
        portalTarget = document.querySelector(portal);
      } catch {
        portalTarget = null;
      }
    }
    pickers.push(
      createPicker(
        kind as PickerKind,
        host,
        withoutUndefined({
          placement: (host.getAttribute("data-placement") ??
            undefined) as PickerOptions["placement"],
          offset: number("data-offset"),
          alignOffset: number("data-align-offset"),
          portal: portalTarget,
          defaultOpen: host.hasAttribute("data-default-open"),
        }),
      ),
    );
  }
  return () => {
    for (const picker of pickers.splice(0)) picker.destroy();
  };
}
