import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { createElement as h, type ComponentType } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@zealakit/overlay-react";
import { DatePicker } from "../dist/index.js";
import { resetDom } from "./support/dom.ts";

/**
 * `[CH-PICK-n]` on the engine-based Overlay pilot (plan 08-3 Step 2).
 *
 * Item 3 (an inner time list/month menu registering its own layer): does not
 * apply — the picker creates one popover; its panels are plain grid/listbox
 * components (one Escape closes the picker, pinned by [CH-PICK-1]).
 * Item 5 (calendar drag inside a picker): does not apply — pickers host the
 * read-only panels, not the Calendar (`[CH-PICK-5]` asserts no drag surface).
 */

const NOW = Date.UTC(2026, 10, 17, 12);
const wait = (ms = 30) => act(() => new Promise<void>((resolve) => setTimeout(resolve, ms)));
const base = { locale: "en-US", timeZone: "UTC", now: NOW };

type AnyPart = ComponentType<Record<string, unknown>>;
/** Parts take generated prop records; this is the test's one structural cast, no `never`/`any`. */
const part = (component: unknown) => component as AnyPart;
const need = <T>(value: T | null | undefined, label: string): T => {
  if (value === null || value === undefined) throw new Error(`${label} is missing`);
  return value;
};
const picker = (inputProps: Record<string, unknown> = {}) =>
  h(
    part(DatePicker.Root),
    { ...base },
    h(part(DatePicker.Input), { "data-testid": "input", ...inputProps }),
    h(part(DatePicker.Trigger), { "data-testid": "trigger" }, "Open"),
    h(
      part(DatePicker.Content),
      { portal: false, "data-testid": "content" },
      h(part(DatePicker.Panel)),
    ),
  );
const content = () => document.querySelector<HTMLElement>('[data-testid="content"]');
const trigger = () => document.querySelector<HTMLElement>('[data-testid="trigger"]');
const isOpen = () => content()?.getAttribute("data-state") === "open";

beforeEach(resetDom);
afterEach(cleanup);

test("[CH-PICK-1] open, Escape closes and returns focus; an outside press closes; a field press does not close-reopen (E4)", async () => {
  render(picker());
  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  assert.equal(isOpen(), true);

  fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), false);
  assert.equal(document.activeElement, trigger(), "focus returns to the field control");

  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  fireEvent.pointerDown(document.body);
  await wait();
  assert.equal(isOpen(), false, "an outside press closes it");

  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  const segment = document.querySelector<HTMLElement>('[data-testid="input"] [data-chrono-part]');
  assert.ok(segment);
  fireEvent.pointerDown(segment);
  await wait();
  assert.equal(isOpen(), true, "a press on the field keeps it open (E4)");
});

test("[CH-PICK-1] Escape from outside the picker (focus on the page) closes the top picker", async () => {
  render(picker());
  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  (document.activeElement as HTMLElement | null)?.blur();
  fireEvent.keyDown(document.body, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), false, "the engine layer closes the picker from a page-level Escape");
});

test("[CH-PICK-2] a text-mode input handles Escape itself and keeps the popover open (E3, pinned)", async () => {
  render(picker({ mode: "text" }));
  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  const input = document.querySelector<HTMLInputElement>('[data-testid="input"] input');
  assert.ok(input, "the text-mode input exists");
  input.focus();
  fireEvent.change(input, { target: { value: "2026-11-17" } });
  fireEvent.keyDown(input, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), true, "the input consumed Escape; the popover stays open");
});

test("[CH-PICK-4] inside an Overlay Dialog: the first Escape closes the picker, the second the Dialog; a press inside the Dialog closes only the picker", async () => {
  const result = render(
    h(
      Dialog,
      null,
      h(DialogTrigger, { "data-testid": "dialog-trigger" }, "Open dialog"),
      h(DialogContent, { "data-testid": "dialog-content" }, picker()),
    ),
  );
  fireEvent.click(result.getByTestId("dialog-trigger"));
  await wait(60);
  assert.ok(result.queryByTestId("dialog-content"), "the Dialog opens");

  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  assert.equal(isOpen(), true, "the picker opens inside the Dialog");

  fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
  await wait(60);
  assert.equal(isOpen(), false, "the first Escape closes the picker");
  assert.ok(result.queryByTestId("dialog-content"), "the Dialog is still open");

  fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
  await wait(60);
  assert.equal(result.queryByTestId("dialog-content"), null, "the second Escape closes the Dialog");

  fireEvent.click(result.getByTestId("dialog-trigger"));
  await wait(60);
  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  fireEvent.pointerDown(result.getByTestId("dialog-content"));
  await wait(60);
  assert.equal(isOpen(), false, "the press closes only the picker");
  assert.ok(result.queryByTestId("dialog-content"), "the Dialog stays open");
});

test("[CH-PICK-6] Escape while an IME composition is active does not close the picker (E2, synthetic)", async () => {
  render(picker());
  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  const segment = document.querySelector<HTMLElement>('[data-testid="input"] [data-chrono-part]');
  assert.ok(segment);
  segment.focus();
  fireEvent.keyDown(segment, { key: "Escape", isComposing: true, keyCode: 229 });
  await wait();
  assert.equal(isOpen(), true, "Escape during composition is ignored");
  fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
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
    render(h("div", null, ...Array.from({ length: 20 }, () => picker())));
    await wait(20);
    assert.deepEqual(added, [], "rendering 20 closed pickers adds no document listener");
  } finally {
    document.addEventListener = original;
  }
});

test("[CH-PICK-5] a picker hosts no calendar drag surface (item 5 does not apply)", async () => {
  render(picker());
  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  assert.equal(
    document.querySelectorAll("[data-chrono-event-key][data-editable]").length,
    0,
    "the picker renders read-only panels, not the draggable Calendar",
  );
});
