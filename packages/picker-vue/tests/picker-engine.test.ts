import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { mount, type VueWrapper } from "@vue/test-utils";
import { defineComponent, h, nextTick, onBeforeUnmount, ref, watch } from "vue";
import {
  createFocusScope,
  createLayer,
  type FocusScopeHandle,
  type LayerHandle,
} from "@zealakit/ui-engine";
import { DatePicker } from "../dist/index.js";
import { resetDom } from "./support/dom.ts";

/**
 * `[CH-PICK-n]` on the engine-based Overlay pilot (plan 08-3 Step 2).
 * Item 3 (inner time list/month menu layer): does not apply — one popover; the
 * panels are plain grid/listbox components. Item 5 (calendar drag): does not
 * apply — pickers host the read-only panels, not the Calendar.
 */

const NOW = Date.UTC(2026, 10, 17, 12);
const base = { locale: "en-US", timeZone: "UTC", now: NOW };
const wait = async (ms = 30) => {
  await new Promise((resolve) => setTimeout(resolve, ms));
  await nextTick();
};
const mounted: VueWrapper[] = [];
/** A modal Dialog host built from ui-engine primitives (X36: no overlay). */
const EngineDialog = defineComponent({
  name: "EngineDialog",
  setup(_props, { slots }) {
    const open = ref(false);
    const trigger = ref<HTMLElement | null>(null);
    const content = ref<HTMLElement | null>(null);
    let layer: LayerHandle | null = null;
    let scope: FocusScopeHandle | null = null;
    const clear = () => {
      scope?.deactivate({ returnFocus: false });
      scope = null;
      layer?.release();
      layer = null;
    };
    watch(
      open,
      (isOpen) => {
        clear();
        if (!isOpen || !content.value) return;
        layer = createLayer({
          element: content.value,
          modal: true,
          inside: trigger.value ? [trigger.value] : [],
          dismiss: { escapeKey: true, outsidePress: true },
          onDismiss: () => (open.value = false),
        });
        scope = createFocusScope({
          container: content.value,
          trap: true,
          initialFocus: "first",
          returnFocus: false,
          layer,
        });
        scope.activate();
      },
      { flush: "post" },
    );
    onBeforeUnmount(clear);
    return () =>
      h("div", null, [
        h(
          "button",
          {
            type: "button",
            "data-testid": "dialog-trigger",
            ref: trigger,
            onClick: () => (open.value = true),
          },
          "Open dialog",
        ),
        h(
          "div",
          {
            "data-testid": "dialog-content",
            hidden: !open.value,
            "data-state": open.value ? "open" : "closed",
            ref: content,
          },
          open.value ? [slots.default?.()] : [],
        ),
      ]);
  },
});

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
      setup: () => () => (wrapInDialog ? h(EngineDialog, null, { default: body }) : body()),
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
  el?.dispatchEvent(
    new window.PointerEvent("pointerdown", {
      bubbles: true,
      button: 0,
      isPrimary: true,
      pointerType: "mouse",
    }),
  );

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

test("[CH-PICK-1] two trigger clicks in one task and a controlled dismissal", async () => {
  const reasons: string[] = [];
  const wrapper = mount(
    defineComponent({
      setup() {
        return () =>
          h(
            DatePicker.Root,
            { ...base, open: true, onOpenChange: (_o: boolean, r: string) => reasons.push(r) },
            () => [
              h(DatePicker.Input, { "data-testid": "input" }),
              h(DatePicker.Trigger, { "data-testid": "trigger" }, () => "Open"),
              h(DatePicker.Content, { "data-testid": "content" }, () => h(DatePicker.Panel)),
            ],
          );
      },
    }),
    { attachTo: document.body },
  );
  mounted.push(wrapper);
  await wait();
  key(q("content"), { key: "Escape" });
  await wait();
  assert.deepEqual(reasons, ["escape"]);
  assert.equal(isOpen(), true, "the app kept open: the panel stays");
  wrapper.unmount();
  mounted.splice(mounted.indexOf(wrapper), 1);
  document.body.replaceChildren();

  const toggled = mount(
    defineComponent({
      setup: () => () =>
        h(DatePicker.Root, { ...base }, () => [
          h(DatePicker.Input, { "data-testid": "input" }),
          h(DatePicker.Trigger, { "data-testid": "trigger" }, () => "Open"),
          h(DatePicker.Content, { "data-testid": "content" }, () => h(DatePicker.Panel)),
        ]),
    }),
    { attachTo: document.body },
  );
  mounted.push(toggled);
  await wait();
  click(q("trigger"));
  click(q("trigger"));
  await wait();
  assert.equal(isOpen(), false, "two clicks in one task toggle twice");
});

for (const mode of ["uncontrolled", "controlled and kept open"] as const) {
  test(`[CH-PICK-1] each dismissal reports its own reason (${mode})`, async () => {
    const reports: string[] = [];
    const wrapper = mount(DatePicker.Root, {
      attachTo: document.body,
      props: {
        ...base,
        ...(mode === "uncontrolled" ? {} : { open: true }),
        onOpenChange: (open: boolean, reason: string) => reports.push(`${open}:${reason}`),
      },
      slots: {
        default: () => [
          h(DatePicker.Input),
          h(DatePicker.Trigger, { "data-testid": "reason-trigger" }, () => "Open"),
          h(DatePicker.Content, null, () => h(DatePicker.Panel)),
        ],
      },
    });
    mounted.push(wrapper);
    const open = async () => {
      if (mode !== "uncontrolled") return;
      document.querySelector<HTMLElement>('[data-testid="reason-trigger"]')?.click();
      await wait();
    };
    const escape = async () => {
      document.body.dispatchEvent(
        new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }),
      );
      await wait();
    };
    const outside = async () => {
      document.body.dispatchEvent(
        new window.PointerEvent("pointerdown", {
          bubbles: true,
          cancelable: true,
          pointerType: "mouse",
          button: 0,
          isPrimary: true,
        }),
      );
      await wait();
    };
    await wait();
    await open();
    await escape();
    await open();
    await outside();
    await open();
    await escape();
    assert.deepEqual(
      reports.filter((report) => report.startsWith("false:")),
      ["false:escape", "false:outside-press", "false:escape"],
    );
  });
}
