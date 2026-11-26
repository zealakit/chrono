import assert from "node:assert/strict";
import { after, afterEach, test } from "node:test";
import { resetDom } from "./support/dom.ts";
import { cleanupFixtures, entryUrl, mountSource, settle, type Mounted } from "./support/mount.ts";

/**
 * `[CH-PICK-n]` on the engine-based Overlay pilot (plan 08-3 Step 2).
 * Item 3 (inner time list/month menu layer): does not apply — one popover; the
 * panels are plain grid/listbox components. Item 4 (picker inside an Overlay
 * Dialog) is not covered here: mounting the Overlay Svelte Dialog in this
 * happy-dom rig has the same harness problem recorded for Vue; vanilla and
 * React cover the composition. Item 5 (calendar drag): does not apply — pickers
 * host the read-only panels, not the Calendar. Item 7 (NP1): a closed picker adds
 * `document` `keydown`/`keyup`/`focusout`, and the same three appear for a bare
 * Svelte element with those handlers: Svelte 5 event delegation, so the row is
 * reworded rather than treated as picker state (Q13, measured 2026-11-26).
 */

const NOW = Date.UTC(2026, 10, 17, 12);
const source = (inputAttributes = "") => `
<script>
  import { DatePickerRoot, DatePickerInput, DatePickerTrigger, DatePickerContent, DatePickerPanel } from "${entryUrl}";
</script>
<DatePickerRoot locale="en-US" timeZone="UTC" now={${NOW}} portal={false}>
  <DatePickerInput data-testid="input" ${inputAttributes} />
  <DatePickerTrigger data-testid="trigger">Open</DatePickerTrigger>
  <DatePickerContent data-testid="content"><DatePickerPanel /></DatePickerContent>
</DatePickerRoot>`;

const live: Mounted[] = [];
afterEach(() => {
  for (const mounted of live.splice(0)) mounted.destroy();
  resetDom();
});
after(cleanupFixtures);

async function open(inputAttributes = "") {
  const mounted = await mountSource(source(inputAttributes));
  live.push(mounted);
  await settle();
  return mounted.target;
}
const q = (id: string) => document.body.querySelector<HTMLElement>(`[data-testid="${id}"]`);
const isOpen = () => q("content")?.getAttribute("data-state") === "open";
const click = (el: Element | null) =>
  el?.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
const pointer = (el: Element | null) =>
  el?.dispatchEvent(new window.PointerEvent("pointerdown", { bubbles: true, button: 0 }));
const key = (el: EventTarget | null, init: KeyboardEventInit) =>
  el?.dispatchEvent(
    new window.KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init }),
  );

test("[CH-PICK-1] open, Escape closes and returns focus; an outside press closes; a field press does not close-reopen (E4)", async () => {
  await open();
  click(q("trigger"));
  await settle();
  assert.equal(isOpen(), true);

  key(document.activeElement, { key: "Escape" });
  await settle();
  assert.equal(isOpen(), false);
  assert.equal(document.activeElement, q("trigger"), "focus returns to the field control");

  click(q("trigger"));
  await settle();
  pointer(document.body);
  await settle();
  assert.equal(isOpen(), false, "an outside press closes it");

  click(q("trigger"));
  await settle();
  const segment = q("input")?.querySelector<HTMLElement>("[data-chrono-part]");
  assert.ok(segment);
  pointer(segment);
  await settle();
  assert.equal(isOpen(), true, "a press on the field keeps it open (E4)");
});

test("[CH-PICK-1] Escape from outside the picker (focus on the page) closes the top picker", async () => {
  await open();
  click(q("trigger"));
  await settle();
  (document.activeElement as HTMLElement | null)?.blur();
  key(document.body, { key: "Escape" });
  await settle();
  assert.equal(isOpen(), false, "the engine layer closes the picker from a page-level Escape");
});

test("[CH-PICK-4] inside an Overlay Dialog: the first Escape closes the picker, the second the Dialog; a press inside the Dialog closes only the picker", async () => {
  // Compare state, never the elements themselves: printing a failing element assertion
  // walks the whole happy-dom tree and looks like a hang.
  const dialogOpen = () => q("dialog-content")?.getAttribute("data-state") === "open";
  const mounted = await mountSource(`<script>
    import { Dialog, DialogTrigger, DialogContent } from "@zealakit/overlay-svelte";
    import { DatePickerRoot, DatePickerInput, DatePickerTrigger, DatePickerContent, DatePickerPanel } from "${entryUrl}";
  </script>
  <Dialog>
    <DialogTrigger data-testid="dialog-trigger">Open dialog</DialogTrigger>
    <DialogContent data-testid="dialog-content">
      <DatePickerRoot locale="en-US" timeZone="UTC" now={${Date.UTC(2026, 10, 17, 12)}} portal={false}>
        <DatePickerInput data-testid="input" />
        <DatePickerTrigger data-testid="trigger">Open</DatePickerTrigger>
        <DatePickerContent data-testid="content"><DatePickerPanel /></DatePickerContent>
      </DatePickerRoot>
    </DialogContent>
  </Dialog>`);
  live.push(mounted);
  await settle();

  click(q("dialog-trigger"));
  await settle(80);
  assert.equal(dialogOpen(), true, "the Dialog opens");

  click(q("trigger"));
  await settle(80);
  assert.equal(isOpen(), true, "the picker opens inside the Dialog");

  key(document.activeElement, { key: "Escape" });
  await settle(80);
  assert.equal(isOpen(), false, "the first Escape closes the picker");
  assert.equal(dialogOpen(), true, "the Dialog is still open");

  key(document.activeElement, { key: "Escape" });
  await settle(80);
  assert.equal(dialogOpen(), false, "the second Escape closes the Dialog");

  click(q("dialog-trigger"));
  await settle(80);
  click(q("trigger"));
  await settle(80);
  assert.equal(isOpen(), true);
  pointer(q("dialog-content"));
  await settle(80);
  assert.equal(isOpen(), false, "a press inside the Dialog closes the picker");
  assert.equal(dialogOpen(), true, "and leaves the Dialog open");
});

test("[CH-PICK-2] a text-mode input handles Escape itself and keeps the popover open (E3, pinned)", async () => {
  await open('mode="text"');
  click(q("trigger"));
  await settle();
  const input = q("input")?.querySelector<HTMLInputElement>("input");
  assert.ok(input, "the text-mode input exists");
  input.focus();
  input.value = "2026-11-17";
  input.dispatchEvent(new window.Event("input", { bubbles: true }));
  key(input, { key: "Escape" });
  await settle();
  assert.equal(isOpen(), true, "the input consumed Escape; the popover stays open");
});

test("[CH-PICK-6] Escape while an IME composition is active does not close the picker (E2, synthetic)", async () => {
  await open();
  click(q("trigger"));
  await settle();
  const segment = q("input")?.querySelector<HTMLElement>("[data-chrono-part]");
  assert.ok(segment);
  segment.focus();
  key(segment, { key: "Escape", isComposing: true, keyCode: 229 });
  await settle();
  assert.equal(isOpen(), true, "Escape during composition is ignored");
  key(document.activeElement, { key: "Escape" });
  await settle();
  assert.equal(isOpen(), false, "a normal Escape still closes it");
});

test("[CH-PICK-5] a picker hosts no calendar drag surface (item 5 does not apply)", async () => {
  await open();
  click(q("trigger"));
  await settle();
  assert.equal(
    document.querySelectorAll("[data-chrono-event-key][data-editable]").length,
    0,
    "the picker renders read-only panels, not the draggable Calendar",
  );
});
