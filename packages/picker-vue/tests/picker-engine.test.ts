import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { mount, type VueWrapper } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { Dialog, DialogContent, DialogTrigger } from "@zealakit/overlay-vue";
import { DatePicker } from "../dist/index.js";
import { resetDom } from "./support/dom.ts";

/**
 * `[CH-PICK-n]` on the engine-based Overlay pilot (plan 08-3 Step 2).
 * Item 3 (inner time list/month menu layer): does not apply — one popover; the
 * panels are plain grid/listbox components. Item 5 (calendar drag): does not
 * apply — pickers host the read-only panels, not the Calendar.
 */

const NOW = Date.UTC(2026, 10, 17, 12);
const base = { locale: "en-US", timeZone: "UTC", now: NOW, portal: false };
const wait = async (ms = 30) => {
  await new Promise((resolve) => setTimeout(resolve, ms));
  await nextTick();
};
const mounted: VueWrapper[] = [];
beforeEach(resetDom);
afterEach(() => {
  for (const wrapper of mounted.splice(0)) wrapper.unmount();
});

function picker(inputProps: Record<string, unknown> = {}, wrapInDialog = false) {
  const body = () =>
    h(DatePicker.Root, { ...base }, () => [
      h(DatePicker.Input, { "data-testid": "input", ...inputProps }),
      h(DatePicker.Trigger, { "data-testid": "trigger" }, () => "Open"),
      h(DatePicker.Content, { "data-testid": "content" }, () => h(DatePicker.Panel)),
    ]);
  const wrapper = mount(
    defineComponent({
      setup: () => () =>
        wrapInDialog
          ? h(Dialog, null, {
              default: () => [
                h(DialogTrigger, { "data-testid": "dialog-trigger" }, () => "Open dialog"),
                h(DialogContent, { "data-testid": "dialog-content" }, { default: body }),
              ],
            })
          : body(),
    }),
    { attachTo: document.body },
  );
  mounted.push(wrapper);
  return wrapper;
}
const q = (id: string) => document.body.querySelector<HTMLElement>(`[data-testid="${id}"]`);
const isOpen = () => q("content")?.getAttribute("data-state") === "open";
const click = (el: Element | null) =>
  el?.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
const key = (el: EventTarget | null, init: KeyboardEventInit) =>
  el?.dispatchEvent(
    new window.KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init }),
  );
const pointer = (el: Element | null) =>
  el?.dispatchEvent(new window.PointerEvent("pointerdown", { bubbles: true, button: 0 }));

test("[CH-PICK-1] open, Escape closes and returns focus; an outside press closes; a field press does not close-reopen (E4)", async () => {
  picker();
  await wait(20);
  click(q("trigger"));
  await wait();
  assert.equal(isOpen(), true);

  key(document.activeElement, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), false);
  assert.equal(document.activeElement, q("trigger"), "focus returns to the field control");

  click(q("trigger"));
  await wait();
  pointer(document.body);
  await wait();
  assert.equal(isOpen(), false, "an outside press closes it");

  click(q("trigger"));
  await wait();
  const segment = q("input")?.querySelector<HTMLElement>("[data-chrono-part]");
  assert.ok(segment);
  pointer(segment);
  await wait();
  assert.equal(isOpen(), true, "a press on the field keeps it open (E4)");
});

test("[CH-PICK-1] Escape from outside the picker (focus on the page) closes the top picker", async () => {
  picker();
  await wait(20);
  click(q("trigger"));
  await wait();
  (document.activeElement as HTMLElement | null)?.blur();
  key(document.body, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), false, "the engine layer closes the picker from a page-level Escape");
});

test("[CH-PICK-2] a text-mode input handles Escape itself and keeps the popover open (E3, pinned)", async () => {
  picker({ mode: "text" });
  await wait(20);
  click(q("trigger"));
  await wait();
  const input = q("input")?.querySelector<HTMLInputElement>("input");
  assert.ok(input, "the text-mode input exists");
  input.focus();
  input.value = "2026-11-17";
  input.dispatchEvent(new window.Event("input", { bubbles: true }));
  key(input, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), true, "the input consumed Escape; the popover stays open");
});

test("[CH-PICK-6] Escape while an IME composition is active does not close the picker (E2, synthetic)", async () => {
  picker();
  await wait(20);
  click(q("trigger"));
  await wait();
  const segment = q("input")?.querySelector<HTMLElement>("[data-chrono-part]");
  assert.ok(segment);
  segment.focus();
  key(segment, { key: "Escape", isComposing: true, keyCode: 229 });
  await wait();
  assert.equal(isOpen(), true, "Escape during composition is ignored");
  key(document.activeElement, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), false, "a normal Escape still closes it");
});

test("[CH-PICK-7] closed pickers add no document listeners (NP1): Overlay and the engine own them", async () => {
  const added: string[] = [];
  const original = document.addEventListener;
  document.addEventListener = function (type: string, ...rest: unknown[]) {
    added.push(type);
    return (original as (...args: unknown[]) => void).call(document, type, ...rest);
  } as typeof document.addEventListener;
  try {
    for (let index = 0; index < 20; index += 1) picker();
    await wait(20);
    assert.deepEqual(added, [], "20 closed pickers add no document listener");
  } finally {
    document.addEventListener = original;
  }
});

test("[CH-PICK-5] a picker hosts no calendar drag surface (item 5 does not apply)", async () => {
  picker();
  await wait(20);
  click(q("trigger"));
  await wait();
  assert.equal(
    document.querySelectorAll("[data-chrono-event-key][data-editable]").length,
    0,
    "the picker renders read-only panels, not the draggable Calendar",
  );
});

// Compare state, never the elements themselves: printing a failing element assertion
// walks the whole happy-dom tree and looks like a hang.
test("[CH-PICK-4] inside an Overlay Dialog: the first Escape closes the picker, the second the Dialog; a press inside the Dialog closes only the picker", async () => {
  const dialogOpen = () => q("dialog-content")?.getAttribute("data-state") === "open";
  picker({}, true);
  await wait(20);
  click(q("dialog-trigger"));
  await wait(60);
  assert.equal(dialogOpen(), true, "the Dialog opens");

  click(q("trigger"));
  await wait(60);
  assert.equal(isOpen(), true, "the picker opens inside the Dialog");

  key(document.activeElement, { key: "Escape" });
  await wait(60);
  assert.equal(isOpen(), false, "the first Escape closes the picker");
  assert.equal(dialogOpen(), true, "the Dialog is still open");

  key(document.activeElement, { key: "Escape" });
  await wait(60);
  assert.equal(dialogOpen(), false, "the second Escape closes the Dialog");

  click(q("dialog-trigger"));
  await wait(60);
  click(q("trigger"));
  await wait(60);
  assert.equal(isOpen(), true);
  pointer(q("dialog-content"));
  await wait(60);
  assert.equal(isOpen(), false, "a press inside the Dialog closes the picker");
  assert.equal(dialogOpen(), true, "and leaves the Dialog open");
});
