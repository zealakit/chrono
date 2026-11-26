import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import {
  createFocusScope,
  createLayer,
  type FocusScopeHandle,
  type LayerHandle,
} from "@zealakit/ui-engine";
import { type VanillaPicker, createDatePicker } from "../dist/index.js";
import { resetDom } from "./support/dom.ts";

/**
 * `[CH-PICK-n]` on the engine-based Overlay pilot (plan 08-3 Step 2).
 *
 * Item 3 (a time list or month menu inside the picker that registers its own
 * layer): **does not apply**. The picker creates exactly one popover
 * (`createPopover` in `src/create-picker.ts`); the date/time/datetime panels are
 * plain grid/listbox DOM components and create no layer, so one Escape closes
 * the picker itself (pinned by `[CH-PICK-1]`).
 *
 * Item 5 (calendar drag inside a picker): **does not apply**. Pickers compose
 * the read-only Date/Time/DateTime panels, not the Calendar component; there is
 * no `data-chrono-event-key`/`data-editable` drag surface inside a picker (the
 * assertion at the end checks that).
 */

const NOW = Date.UTC(2026, 10, 17, 12);
const wait = (ms = 40) => new Promise((resolve) => setTimeout(resolve, ms));
const live: VanillaPicker[] = [];
let dialog: { destroy(): void } | undefined;

/** A modal Dialog host built from ui-engine primitives (X36: no second component). */
function engineDialog(trigger: HTMLElement, content: HTMLElement): { destroy(): void } {
  let layer: LayerHandle | null = null;
  let scope: FocusScopeHandle | null = null;
  const close = (): void => {
    scope?.deactivate({ returnFocus: false });
    scope = null;
    layer?.release();
    layer = null;
    content.hidden = true;
    content.setAttribute("data-state", "closed");
    trigger.setAttribute("aria-expanded", "false");
  };
  const open = (): void => {
    content.hidden = false;
    content.setAttribute("data-state", "open");
    trigger.setAttribute("aria-expanded", "true");
    layer = createLayer({
      element: content,
      modal: true,
      inside: [trigger],
      dismiss: { escapeKey: true, outsidePress: true },
      onDismiss: () => close(),
    });
    scope = createFocusScope({
      container: content,
      trap: true,
      initialFocus: "first",
      returnFocus: true,
      layer,
    });
    scope.activate();
  };
  trigger.addEventListener("click", open);
  return {
    destroy() {
      trigger.removeEventListener("click", open);
      close();
    },
  };
}
beforeEach(resetDom);
afterEach(() => {
  for (const picker of live.splice(0)) picker.destroy();
  dialog?.destroy();
  dialog = undefined;
});

const markup = (host = "host") => `
<div data-chrono-picker="date" id="${host}">
  <div id="${host}-field" data-chrono-date-input data-locale="en-US" data-time-zone="UTC" data-now="${NOW}"></div>
  <button data-trigger type="button">Open</button>
  <div data-content hidden><div data-chrono-date-panel data-locale="en-US" data-time-zone="UTC" data-now="${NOW}"></div></div>
</div>`;
const mount = (html = markup()) => {
  document.body.innerHTML = html;
  const host = document.querySelector<HTMLElement>("[data-chrono-picker]");
  if (!host) throw new Error("fixture host missing");
  const picker = createDatePicker(host);
  live.push(picker);
  return { host, picker };
};
const q = (selector: string) => document.querySelector<HTMLElement>(selector);
const field = () => q("[data-chrono-date-input]") as HTMLElement;
const trigger = () => q("[data-trigger]") as HTMLElement;
const content = () => q("[data-content]") as HTMLElement;
const isOpen = () => content().getAttribute("data-state") === "open";
const click = (el: Element) => el.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
const press = (el: Element, type: string) =>
  el.dispatchEvent(
    new window.PointerEvent(type, {
      bubbles: true,
      button: 0,
      isPrimary: true,
      pointerType: "mouse",
    }),
  );
const key = (target: EventTarget, init: KeyboardEventInit) =>
  target.dispatchEvent(
    new window.KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init }),
  );

test("[CH-PICK-1] open, Escape closes and returns focus; an outside press closes; a field press does not close-reopen (E4)", async () => {
  mount();
  click(trigger());
  await wait();
  assert.equal(isOpen(), true, "the trigger opens the popover");
  assert.equal(trigger().getAttribute("aria-expanded"), "true");

  key(document.activeElement ?? document, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), false, "Escape closes the popover");
  assert.equal(trigger().getAttribute("aria-expanded"), "false");
  assert.equal(document.activeElement, trigger(), "focus returns to the picker's field control");

  click(trigger());
  await wait();
  press(document.body, "pointerdown");
  await wait();
  assert.equal(isOpen(), false, "an outside press closes it");

  click(trigger());
  await wait();
  const segment = field().querySelector<HTMLElement>("[data-chrono-part]");
  assert.ok(segment, "the field has a segment");
  press(segment, "pointerdown");
  await wait();
  assert.equal(isOpen(), true, "a press on the field keeps it open, no close-then-reopen (E4)");
});

test("[CH-PICK-1] Escape from outside the picker (focus on the page) closes the top picker", async () => {
  mount();
  click(trigger());
  await wait();
  (document.activeElement as HTMLElement | null)?.blur();
  key(document.body, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), false, "the engine layer closes the picker from a page-level Escape");
});

test("[CH-PICK-2] a text-mode date input handles Escape itself: it reverts the text and keeps the popover open (E3, pinned)", async () => {
  // `handleTextKeyDown` (packages/core/src/date/input/date-input-controller.ts:501)
  // consumes Escape, and the vanilla date input calls `preventDefault` and
  // `stopPropagation` for it, so the picker's Escape handler never runs and the
  // popover stays open. Segmented mode has no segment-level Escape handling;
  // there the picker's field handler closes it (pinned by [CH-PICK-1]).
  mount(markup().replace("data-chrono-date-input", 'data-chrono-date-input data-mode="text"'));
  click(trigger());
  await wait();
  const input = field().querySelector<HTMLInputElement>("[data-chrono-text]");
  assert.ok(input, "the text-mode input exists");
  input.focus();
  input.value = "2026-11-17";
  input.dispatchEvent(new window.Event("input", { bubbles: true }));
  key(input, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), true, "the text input consumed Escape; the popover stays open");
});

test("[CH-PICK-4] inside an Overlay Dialog: the first Escape closes the picker, the second the Dialog; a press inside the Dialog closes only the picker", async () => {
  document.body.innerHTML = `
    <button id="dialog-trigger" type="button">Dialog</button>
    <div id="dialog-content" hidden>${markup("inner")}</div>`;
  const triggerButton = q("#dialog-trigger") as HTMLElement;
  const dialogContent = q("#dialog-content") as HTMLElement;
  dialog = engineDialog(triggerButton, dialogContent);
  click(triggerButton);
  await wait(60);
  assert.equal(dialogContent.hasAttribute("hidden"), false, "the Dialog opens");

  const host = document.querySelector<HTMLElement>("[data-chrono-picker]");
  if (!host) throw new Error("picker host missing");
  live.push(createDatePicker(host));
  click(trigger());
  await wait();
  assert.equal(isOpen(), true, "the picker opens inside the Dialog");

  key(document.activeElement ?? document, { key: "Escape" });
  await wait(60);
  assert.equal(isOpen(), false, "the first Escape closes the picker");
  assert.equal(dialogContent.hasAttribute("hidden"), false, "the Dialog is still open");

  key(document.activeElement ?? document, { key: "Escape" });
  await wait(60);
  assert.equal(dialogContent.hasAttribute("hidden"), true, "the second Escape closes the Dialog");

  // Reopen both: a press inside the Dialog but outside the picker closes only the picker (E12).
  click(triggerButton);
  await wait(60);
  click(trigger());
  await wait();
  press(dialogContent, "pointerdown");
  await wait(60);
  assert.equal(isOpen(), false, "the press closes the picker");
  assert.equal(dialogContent.hasAttribute("hidden"), false, "the Dialog stays open");
});

test("[CH-PICK-6] Escape while an IME composition is active does not close the picker (E2, synthetic)", async () => {
  mount();
  click(trigger());
  await wait();
  const segment = field().querySelector<HTMLElement>("[data-chrono-part]");
  assert.ok(segment);
  segment.focus();
  segment.dispatchEvent(
    new window.KeyboardEvent("keydown", {
      bubbles: true,
      cancelable: true,
      key: "Escape",
      isComposing: true,
      keyCode: 229,
    }),
  );
  await wait();
  assert.equal(isOpen(), true, "Escape during composition is ignored");
  key(document.activeElement ?? document, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), false, "a normal Escape still closes it");
});

test("[CH-PICK-7] closed pickers add no document listeners (NP1): Overlay and the engine own them", async () => {
  const added: string[] = [];
  const originalAdd = document.addEventListener;
  document.addEventListener = function (type: string, ...rest: unknown[]) {
    added.push(type);
    return (originalAdd as (...args: unknown[]) => void).call(document, type, ...rest);
  } as typeof document.addEventListener;
  try {
    for (let index = 0; index < 20; index += 1) {
      const wrapper = document.createElement("div");
      wrapper.innerHTML = markup(`h${index}`);
      const pickerHost = wrapper.firstElementChild as HTMLElement;
      document.body.append(pickerHost);
      live.push(createDatePicker(pickerHost));
    }
    assert.deepEqual(added, [], "creating 20 closed pickers adds no document listener");
  } finally {
    document.addEventListener = originalAdd;
  }
});

test("[CH-PICK-5] a picker hosts no calendar drag surface (item 5 does not apply)", async () => {
  mount();
  click(trigger());
  await wait();
  assert.equal(
    document.querySelectorAll("[data-chrono-event-key][data-editable]").length,
    0,
    "the picker renders read-only panels, not the draggable Calendar",
  );
});

for (const [how, again] of [
  [
    "close() then open()",
    (picker: VanillaPicker): void => {
      picker.close();
      picker.open();
    },
  ],
  [
    "trigger, trigger",
    (): void => {
      click(trigger());
      click(trigger());
    },
  ],
] as const) {
  test(`[CH-PICK-1] reopening in the same task stays open (${how})`, async () => {
    const reasons: string[] = [];
    document.body.innerHTML = markup();
    const picker = createDatePicker(q("[data-chrono-picker]") as HTMLElement, {
      onOpenChange: (open, why) => reasons.push(`${open}:${why}`),
    });
    live.push(picker);
    picker.open();
    await wait();
    reasons.length = 0;
    again(picker);
    await wait();
    assert.equal(picker.isOpen, true);
    assert.equal(content().hasAttribute("hidden"), false);
    assert.equal(trigger().getAttribute("aria-expanded"), "true");
    assert.deepEqual(reasons, ["false:trigger", "true:trigger"]);
  });
}

test("[CH-PICK-1] open() from inside onOpenChange(false) stays open", async () => {
  let reopen = true;
  document.body.innerHTML = markup();
  const picker: VanillaPicker = createDatePicker(q("[data-chrono-picker]") as HTMLElement, {
    onOpenChange: (open) => {
      if (!open && reopen) {
        reopen = false;
        picker.open();
      }
    },
  });
  live.push(picker);
  picker.open();
  await wait();
  picker.close();
  await wait();
  assert.equal(picker.isOpen, true);
  assert.equal(content().hasAttribute("hidden"), false);
  assert.equal(trigger().getAttribute("data-state"), "open");
});
